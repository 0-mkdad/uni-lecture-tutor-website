const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const release = require("./release-contract.json");
const BASE = "http://127.0.0.1:4173/uni-lecture-tutor-website/";
const ARTIFACTS = process.env.QA_ARTIFACTS || "qa-artifacts";
const langs = ["en", "de", "ar"];
const pages = ["", "getting-started.html", "learning-science.html", "privacy.html", "terms.html", "support.html", "legal.html"];
const profiles = [
  {name: "small-desktop-light", viewport: {width: 1152, height: 900}, colorScheme: "light", homeOnly: true},
  {name: "landscape-dark", viewport: {width: 1024, height: 768}, colorScheme: "dark", homeOnly: true},
  {name: "desktop-light", viewport: {width: 1440, height: 900}, colorScheme: "light"},
  {name: "mobile-dark", viewport: {width: 390, height: 844}, colorScheme: "dark"},
  {name: "small-mobile-light", viewport: {width: 320, height: 720}, colorScheme: "light", homeOnly: true},
  {name: "tablet-dark", viewport: {width: 768, height: 1024}, colorScheme: "dark", homeOnly: true}
];
const prefix = lang => lang === "en" ? "" : lang + "/";
(async () => {
  fs.mkdirSync(ARTIFACTS, {recursive: true});
  const browser = await chromium.launch({headless: true, ...(process.env.CHROMIUM_EXECUTABLE ? {executablePath: process.env.CHROMIUM_EXECUTABLE} : {})});
  const failures = [];
  let checked = 0;
  try {
    for (const profile of profiles) {
      const context = await browser.newContext({viewport: profile.viewport, colorScheme: profile.colorScheme, reducedMotion: "reduce", permissions: ["clipboard-read", "clipboard-write"]});
      const page = await context.newPage();
      const runtime = [];
      page.on("pageerror", e => runtime.push("JavaScript error: " + e.message));
      page.on("requestfailed", r => runtime.push("Request failed: " + r.url()));
      page.on("request", r => {
        if (!r.url().startsWith(BASE) && !r.url().startsWith("data:") && !r.url().startsWith("blob:")) runtime.push("Unexpected external request: " + r.url());
      });
      page.on("response", r => {
        if (r.status() >= 400) runtime.push("HTTP " + r.status() + ": " + r.url());
      });
      for (const lang of langs) {
        for (const item of profile.homeOnly ? ["", "learning-science.html", "support.html", "getting-started.html"] : pages) {
          const label = profile.name + "/" + lang + "/" + (item || "home");
          try {
            runtime.length = 0;
            const response = await page.goto(BASE + prefix(lang) + item, {waitUntil: "load"});
            assert.equal(response.status(), 200);
            assert.equal(await page.locator("html").getAttribute("lang"), lang);
            assert.equal(await page.locator("html").getAttribute("dir"), lang === "ar" ? "rtl" : "ltr");
            assert.equal(await page.locator("h1").count(), 1);
            const size = await page.evaluate(() => ({width: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth}));
            assert.ok(size.width <= size.viewport + 1, "horizontal overflow: " + JSON.stringify(size));
            assert.equal(await page.locator("[data-theme-toggle]").getAttribute("aria-pressed"), String(profile.colorScheme === "dark"));
            await page.addScriptTag({path: require.resolve("axe-core/axe.min.js")});
            const violations = await page.evaluate(async () => (await axe.run(document, {runOnly: {type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]}})).violations.map(v => ({id: v.id, impact: v.impact, targets: v.nodes.map(n => n.target)})));
            assert.equal(violations.length, 0, "axe: " + JSON.stringify(violations));
            if (item === "") {
              assert.equal(await page.locator(".discipline-icon").count(), 24);
              assert.equal(await page.locator("#workflow .flow-track").count(), 2);
              assert.equal(await page.locator("#workflow .flow-lecture .flow-rail > li").count(), 6);
              assert.equal(await page.locator("#workflow .flow-exam .flow-rail > li").count(), 6);
              assert.ok(await page.locator("#workflow .flow-status").isVisible());
              assert.ok((await page.locator(".upgrade-hero-copy .kicker").textContent()).includes(release.publicVersion), "current public release heading");
              assert.ok(await page.locator("#" + release.releaseAnchor).isVisible(), "current release section");
              assert.equal(await page.locator("#course-pack .course-pack-prompt").count(), release.releaseGuidePrompts);
              assert.ok((await page.locator("#release-230-title").textContent()).includes(release.publicVersion), "current learning capabilities version");
              const packLayout = await page.locator("#course-pack").evaluate(el => {
                const top = el.querySelector(".course-pack-top");
                const cover = el.querySelector(".course-pack-cover");
                const paper = el.querySelector(".course-pack-paper");
                const prompts = el.querySelector(".course-pack-prompts");
                const cards = [...prompts.children].map(c => c.getBoundingClientRect());
                const footer = el.querySelector(".course-pack-footer");
                const actions = footer.querySelector(".course-pack-actions");
                const note = footer.querySelector(".course-pack-disclosure");
                return {
                  topDisplay: getComputedStyle(top).display,
                  coverDisplay: getComputedStyle(cover).display,
                  paperColor: getComputedStyle(paper).backgroundColor,
                  stacked: Math.abs(cards[0].top - cards[1].top) > 1,
                  contained: cards.every(c => c.left >= prompts.getBoundingClientRect().left - 1 && c.right <= prompts.getBoundingClientRect().right + 1),
                  footerGap: actions.getBoundingClientRect().top - note.getBoundingClientRect().bottom
                };
              });
              assert.equal(packLayout.topDisplay, "grid", "Course Pack layout CSS loaded");
              assert.equal(packLayout.coverDisplay, "grid", "PDF cover styling loaded");
              assert.equal(packLayout.paperColor, "rgb(255, 254, 250)", "PDF preview paper color");
              assert.equal(packLayout.stacked, profile.viewport.width <= 768, "Course Pack prompt responsive grid");
              assert.ok(packLayout.contained, "Course Pack cards overflow");
              assert.ok(packLayout.footerGap >= 12, "Course Pack footer spacing");
              await page.locator("#course-pack").screenshot({path: path.join(ARTIFACTS, profile.name + "-" + lang + "-course-pack.png")});
              const flowLayout = await page.locator(".learning-flow").evaluate(el => {
                const r = el.getBoundingClientRect();
                const cards = [...el.children].map(c => c.getBoundingClientRect());
                return {contained: cards.every(c => c.left >= r.left - 1 && c.right <= r.right + 1), stacked: Math.abs(cards[0].top - cards[1].top) > 1, equalHeight: Math.abs(cards[0].height - cards[1].height) <= 1, equalWidth: Math.abs(cards[0].width - cards[1].width) <= 1};
              });
              assert.ok(flowLayout.contained, "learning flow overflow");
              assert.equal(flowLayout.stacked, profile.viewport.width <= 688, "learning flow responsive layout");
              assert.ok(flowLayout.equalWidth, "learning flow cards must have equal width");
              if (!flowLayout.stacked) assert.ok(flowLayout.equalHeight, "side-by-side learning flow cards must have equal height");
              assert.equal(await page.locator(".demo-extras li").count(), 4);
              assert.equal(await page.locator(".export-card").count(), release.exportTypes);
              assert.equal(await page.locator(".provenance-card").count(), 5);
              assert.equal(await page.locator(".discipline-text").count(), 24);
              assert.equal(await page.locator(".language-choices > div").count(), 3);
              const geometry = await page.evaluate(() => {
                const rect = el => el.getBoundingClientRect();
                const css = el => getComputedStyle(el);
                const sample = document.querySelector("#sample");
                const nav = document.querySelector(".sample-nav");
                const tabs = [...nav.querySelectorAll("a")];
                const panel = document.querySelector(".sample-panel:not([hidden])");
                const header = document.querySelector(".sample-head");
                const extras = document.querySelector(".demo-extras");
                const sections = [...document.querySelectorAll("main .section")];
                return {
                  orientation: nav.getAttribute("aria-orientation"),
                  tabRows: new Set(tabs.map(t => Math.round(rect(t).top))).size,
                  tabWidths: tabs.map(t => rect(t).width),
                  padding: [header, panel, extras].map(el => css(el).paddingInlineStart),
                  sectionPadding: sections.map(el => css(el).paddingBlockStart),
                  panelMinHeight: css(panel).minBlockSize,
                  contained: [header, nav, panel, extras].every(el => rect(el).left >= rect(sample).left - 1 && rect(el).right <= rect(sample).right + 1)
                };
              });
              assert.equal(geometry.orientation, "horizontal");
              assert.equal(geometry.tabRows, 1);
              assert.ok(Math.max(...geometry.tabWidths) - Math.min(...geometry.tabWidths) < 1, "uneven demo tab widths");
              assert.equal(new Set(geometry.padding).size, 1, "inconsistent demo inset");
              assert.equal(new Set(geometry.sectionPadding).size, 1, "inconsistent section spacing");
              assert.ok(geometry.contained, "demo content overflow");
              assert.ok(["0px","auto"].includes(geometry.panelMinHeight), "fixed minimum panel height");
              const theme = page.locator("[data-theme-toggle]");
              await theme.click();
              assert.equal(await theme.getAttribute("aria-pressed"), String(profile.colorScheme !== "dark"));
              await theme.click();
              if (profile.viewport.width <= 1120) {
                const menu = page.locator("[data-menu-toggle]");
                await menu.click();
                assert.equal(await menu.getAttribute("aria-expanded"), "true");
                await page.keyboard.press("Escape");
                assert.equal(await menu.getAttribute("aria-expanded"), "false");
                assert.ok(await menu.evaluate(el => el === document.activeElement));
              }
              await page.locator("#tab-plan").click();
              assert.equal(await page.locator("#tab-plan").getAttribute("aria-selected"), "true");
              await page.keyboard.press(lang === "ar" ? "ArrowLeft" : "ArrowRight");
              assert.equal(await page.locator("#tab-learn").getAttribute("aria-selected"), "true");
              await page.locator("#demo-learn [data-sample-next]").click();
              assert.equal(await page.locator("#tab-practice").getAttribute("aria-selected"), "true");
              for (const [value, attr] of [["2", "data-retry"], ["4", "data-correct"]]) {
                await page.locator("input[value='" + value + "']").check();
                await page.locator("[data-quiz] button[type='submit']").click();
                assert.equal(await page.locator(".quiz-feedback").textContent(), await page.locator("[data-quiz]").getAttribute(attr));
              }
              await page.locator("#demo-practice [data-sample-next]").click();
              assert.equal(await page.locator("#tab-review").getAttribute("aria-selected"), "true");
              await page.locator("#demo-review [data-sample-next]").click();
              assert.equal(await page.locator("#tab-plan").getAttribute("aria-selected"), "true");
              await page.locator("#tab-learn").click();
              await page.evaluate(() => window.scrollTo(0, 0));
              await page.screenshot({path: path.join(ARTIFACTS, lang + "-" + profile.name + ".png"), fullPage: true, animations: "disabled"});
            } else if (item === "getting-started.html") {
              const guideLayout = await page.evaluate(() => {
                const main = document.querySelector(".getting-started-page");
                const article = main.querySelector(":scope > article");
                const expected = Math.min(main.getBoundingClientRect().width, 64 * parseFloat(getComputedStyle(document.documentElement).fontSize));
                return {width: article.getBoundingClientRect().width, expected};
              });
              assert.ok(Math.abs(guideLayout.width - guideLayout.expected) <= 1, "getting-started page width differs from intended layout");
              await page.screenshot({path: path.join(ARTIFACTS, "guide-" + lang + "-" + profile.name + ".png"), fullPage: true, animations: "disabled"});
              assert.equal(await page.locator(".guide-steps > li").count(), 5);
              assert.equal(await page.locator(".prompt-list blockquote").count(), release.baseGuidePrompts + release.releaseGuidePrompts);
              const releaseGuide = page.locator("#" + release.releaseAnchor);
              assert.ok(await releaseGuide.isVisible(), "current release guide");
              assert.equal(await releaseGuide.locator(".prompt-list blockquote").count(), release.releaseGuidePrompts);
              if (await page.locator(".copy-prompt").count()) {
                await page.locator(".copy-prompt").first().click();
                const expected = (await page.locator(".prompt-list blockquote > p").first().textContent()).trim();
                assert.equal(await page.evaluate(() => navigator.clipboard.readText()), expected);
              }
            } else if (item === "support.html") {
              const supportLayout = await page.evaluate(() => {
                const main = document.querySelector(".support-page");
                const article = main.querySelector(":scope > article");
                const expected = Math.min(main.getBoundingClientRect().width, 64 * parseFloat(getComputedStyle(document.documentElement).fontSize));
                return {width: article.getBoundingClientRect().width, expected};
              });
              assert.ok(Math.abs(supportLayout.width - supportLayout.expected) <= 1, "support page width differs from intended layout");
              await page.screenshot({path: path.join(ARTIFACTS, "support-" + lang + "-" + profile.name + ".png"), fullPage: true, animations: "disabled"});
            } else if (item === "learning-science.html") {
              assert.equal(await page.locator(".upgrade-science > .upgrade-card").count(), 11);
              assert.equal(await page.locator(".upgrade-science .research-groups").count(), 0);
              assert.equal(await page.locator(".science-page > article > .research-foundations .research-group").count(), 6);
              const scienceLayout = await page.evaluate(() => {
                const main = document.querySelector(".science-page");
                const article = main.querySelector(":scope > article");
                const grid = article.querySelector(".upgrade-science");
                const foundations = article.querySelector(".research-foundations");
                const rect = el => el.getBoundingClientRect();
                return {widthDifference: Math.abs(rect(main).width - rect(article).width), gridDifference: Math.abs(rect(article).width - rect(grid).width), afterGrid: rect(foundations).top >= rect(grid).bottom, maxCardHeight: Math.max(...[...grid.children].map(el => rect(el).height))};
              });
              assert.ok(scienceLayout.widthDifference <= 1 && scienceLayout.gridDifference <= 1, "science grid must use shared shell width");
              assert.ok(scienceLayout.afterGrid && scienceLayout.maxCardHeight < 320, "oversized science card or misplaced research section");
              await page.screenshot({path: path.join(ARTIFACTS, "science-" + lang + "-" + profile.name + ".png"), fullPage: true, animations: "disabled"});
            }
            assert.deepEqual(runtime, []);
            checked++;
          } catch (e) {
            failures.push(label + ": " + e.message);
          }
        }
      }
      await context.close();
    }
    const noJS = await browser.newContext({javaScriptEnabled: false});
    const p = await noJS.newPage();
    for (const lang of langs) {
      await p.goto(BASE + prefix(lang));
      assert.ok(await p.locator("[data-quiz-fallback]").isVisible(), lang + ": no-JS quiz fallback");
      assert.ok(await p.locator("#demo-plan").isVisible(), lang + ": no-JS lesson fallback");
      assert.ok(await p.locator(".languages").isVisible(), lang + ": no-JS navigation");
    }
    const missing = await p.goto(BASE + "nested/does-not-exist");
    assert.equal(missing.status(), 404);
    assert.equal(await p.locator("h1").textContent(), "Page not found");
    await noJS.close();
  } finally { await browser.close(); }
  console.log(JSON.stringify({checked, failures}, null, 2));
  if (failures.length) process.exitCode = 1;
})().catch(err => { console.error(err); process.exitCode = 1; });
