# Uni Lecture Tutor

**Your university. Your language. Your personal AI tutor.**

Uni Lecture Tutor (product version **2.4.0**) is an independent, multilingual university learning assistant designed for ChatGPT. Turn readable lectures into adaptive study sessions, identify and repair knowledge gaps, retest independently and return to the original learning path.

## PDF Course Pack (2.4.0)

Turn your lectures, exercise sheets and past exam papers into a structured, printable study companion. More than a summary: detailed explanations, worked examples, practice space and exam-oriented guidance in one coherent PDF.

PDF creation depends on available ChatGPT file tools and accessible source materials. Large courses may require multiple volumes. Report unreadable or uninspected content; never invent coverage or reveal protected questions. Review generated content against your sources. If PDF creation is unavailable, request copyable text instead.

Example prompt: Create a comprehensive PDF Course Pack from all my uploaded lectures, exercise sheets and past exams. Explain all verified topics in detail, connect relevant exercises and exam questions to sources, include worked examples and leave enough blank space to solve exercises. Add a professional cover with the original course title, table of contents, page numbers and a separate solutions section where permitted. Report any unreadable or uncovered sources.

[Explore the PDF Course Pack feature and copy prompts](https://0-mkdad.github.io/uni-lecture-tutor-website/#course-pack).

## Public release 2.3.0 (retained learning capabilities)

Version 2.3.0 is now available in the public ChatGPT directory. [Open Uni Lecture Tutor in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6b0985a24dd08191a51a3572ee9d3614). Access depends on the plan, region, workspace and supported interface.

Version 2.3.0 connects course materials, unifies learning recommendations and supports independent reasoning, while preserving the presentation and recovery improvements of 2.2.0.

- **Connected course materials:** Link inspected lectures, exercises and past-paper questions in both directions during ordinary study. Unverified links remain open; reserved exam questions stay protected.
- **Reasoning-aware feedback:** Examine the explanation behind an answer and distinguish conceptual, procedural and language difficulties. Change the teaching strategy when needed.
- **Coherent learning decisions:** Align the next action with learner intent, evidence, time and review needs. Diagnostic questions should inform the next teaching step.
- **Independent learning:** Gradually reduce assistance; distinguish familiar practice, delayed recall and genuine transfer. Support learner-selected verification and review of solution conditions.
- **Exam and semester intelligence:** Identify the reasoning demanded by inspected exam questions and use explicit cross-course links to suggest prerequisite review without transferring scores.
- **Scientific review:** Expanded bounded checks can flag more discrepancies, but do not replace model-led source comparison. No independent product efficacy advantage has been established.

- **Direction-aware academic content:** Arabic and other right-to-left explanations remain separate from left-to-right academic notes, formulas and terminology. Direction-safe text is available when rich presentation is unavailable.
- **More resilient academic cards:** The tutor is designed to select supported presentation routes and recover from missing, blank or unusable cards. A readable text alternative lets you continue without relying on a particular device or interface.
- **Clearer continuation and recovery:** More focused instructions distinguish teaching, practice and continuation. If a control is unavailable, state your next action in text; a display failure should not be treated as an answer or completed assessment.
- **Version-aware startup:** When troubleshooting, distinguish the version listed in the directory from the version actually available in a conversation. If the tutor cannot verify its version or load its instructions, it should say so rather than guess.

### Retained capabilities from 2.2.0 and earlier

- **Adaptive learning decisions:** Select a suitable next objective from the current concept, skill evidence, prerequisites, review needs and your preferences. Recommendations are advisory; you remain in control of pace and learning mode.
- **Diagnose, repair and resume:** In guided practice, the tutor identifies the first consequential error, checks a plausible cause with a diagnostic question, explains the confirmed gap and offers a distinct independent retry. It preserves the original study anchor and unresolved review needs.
- **Focus on the actual knowledge gap:** Distinguish a missing prerequisite from an unspecified relationship or an execution slip. Existing qualified skill evidence helps avoid unnecessary repetition; ambiguous causes require clarification rather than a confident diagnosis.
- **Evidence-aware skill profile:** Distinguish recall, explanation, procedure, strategy, near and far transfer, and academic language. Separate historical achievement from current review needs; no arbitrary competence score, official grade or psychological diagnosis.
- **Adaptive retention and review:** Qualified dated retrieval can guide proposed review intervals. Later errors trigger review, while skipping is neither failure nor independent success. Future review obligations remain separate from planned study.
- **Exam intelligence:** Link genuinely inspected past-paper questions to course concepts with precise locators, distinguish duplicate sittings and unknown mappings, and practise distinct questions. Historical patterns are not exam predictions.
- **Transfer and independent practice:** Move from familiar examples to new applications, examine assumptions and distinguish surface variations from genuine transfer. Helped or imported answers do not automatically count as independent evidence.
- **Multi-course study planning:** Plan across modules using exam dates, varying daily time budgets, prerequisites and review obligations. See what cannot fit; scheduling is not completion or mastery.
- **Refined semantic review:** Model-led comparison of meaning, conditions, quantities and scientific relations is supported by bounded checks. Known local regression cases were improved; open-ended semantic equivalence is not guaranteed.

The capabilities introduced in 2.0.0 remain included:

- **Stronger learning continuity:** Resume from the last supported learning step with clearer coverage, pending exercises and evidence of independent performance. Skipping an exercise without assessment keeps it open for later review rather than marking it wrong.
- **Discipline-aware semantic checks:** The tutor is designed to check reasoning, terminology, assumptions and context across academic disciplines. It distinguishes bounded executable checks from manual review and flags uncertainty rather than claiming universal verification.
- **Scientific reasoning across languages:** Work through derivations, units, conditions and subject-specific meaning while keeping explanation and exam languages separate. Translations and paraphrases are checked for meaning where evidence permits; equivalence is not guaranteed.
- **More robust recovery and validation:** Structured checkpoints, recovery rules and validation help identify inconsistent progress and separate independent mastery from imported or assisted results. Host capabilities and accessible source files still determine what can be verified.

- **Learning Intelligence:** Advisory skill profiles, knowledge graphs, study dashboards, prerequisite diagnostics, transfer, teach-back, counterexamples and recovery probes. Plans and imported history are not verified learning evidence.
- **Model-led semantic review:** Source reconstruction, bidirectional meaning comparison, bounded formal verification and explicit conflict resolution; AI remains fallible and uncertain claims stay qualified.
- **Canonical evidence and assessment protection:** Shared eligibility, review continuity and scope guards protect independent assessments, including paused ones. Guided error feedback adapts to the first consequential error and supports a distinct retry without forcing repetition.
- **Optional native learning features:** Supplementary flashcards, quizzes and voice practice when supported, with direction-safe RTL/LTR presentation and typed alternatives. No replacement of protected assessments.
- **Consolidated architecture:** Shared validation contracts, simplified dependencies and reduced repeated context processing. Existing checkpoint and exam compatibility and the numeric-only MCP service are preserved.

Earlier capabilities remain included:

- **Notation literacy:** Explain the name, reading, meaning and operation of letters, Greek symbols, accents, indices, operators and formula conditions, with context-specific alternative meanings.
- **Adaptive pedagogy:** Choose teaching strategies, diagnostic questions, worked examples and gradually reduced hints based on available learning evidence. A final answer alone does not establish a learner's reasoning.
- **Knowledge maps and exam intelligence:** Connect prerequisites and skills, identify gaps, distinguish independent performance from assisted practice and protect feedback in independent assessments until review.
- **Memory and semester planning:** Prioritise due reviews, unresolved mistakes and study tasks across multiple courses; review intervals remain heuristics rather than calibrated predictions.
- **Eight academic labs:** Bounded computational examples cover quadratic functions, binary search, lost updates, Ohm's law, dilution, probability, market equilibrium and spring mechanics. Interactive display depends on the host.
- **Academic language bridge:** Learn languages without lecture files or practise answering in the exam language independently of subject knowledge. Language assessment is formative, not certification.
- **Continuous portable progress:** The tutor is instructed to offer JSON after substantive learning turns when supported; learners save and reattach files themselves. Protected assessments use restricted recovery data. No automatic durable storage or cross-chat synchronisation is promised.
- **Local validation:** The bundled schema validator uses Python's standard library when supported host execution is available, without installing third-party Python packages. The optional numerical MCP calculator remains available, with local or manual fallback.

The public website does not host student accounts or the tutor's learning engine. The optional numeric MCP service remains subject to infrastructure availability. No empirical learning-outcome improvement is claimed.

## Key features

- **Lecture intelligence:** Invoke the tutor and submit accessible lecture files; no written launch prompt is required. The workflow is designed to map lectures and begin the first supported objective in the same response. Identify prerequisites, sequence topics and follow source references. Track pages and elements, distinguishing inspected, explained and unreadable content.
- **Adaptive learning:** Build difficulty progressively, request graduated hints, correct misconceptions and repair specific weaknesses. Keep independent performance separate from skipped or revealed answers.
- **Multilingual education:** Choose explanation, source-note and exam languages separately, with contextual academic vocabulary and preserved original terminology, notation and units. Distinguish subject knowledge from language proficiency.
- **Academic verification:** Follow derivations and proofs step by step. Separate source material, generated examples and externally verified information. Where host execution is available, bounded helpers can check question structure, state consistency and exact rational or polynomial calculations. They do not independently verify every answer.
- **Interactive practice:** Use study cards, mathematical visualisations, concept maps, diagrams, guided navigation, flashcard-style practice, quizzes and exercises where supported. Text alternatives remain available.
- **Exam preparation:** Practise lecture-specific and cumulative assessments with corrective feedback, progressive hints and targeted review. Distinguish recall, application, reasoning and transfer; answer independently before revealing a solution.
- **Multiple lectures and courses:** Organise a single lecture or a complete course, connect related concepts across lectures and keep track of cumulative progress.
- **Portable continuity:** Save the offered JSON checkpoint after substantive learning turns when supported, and reattach relevant lecture files in a new conversation. Imported history must be reconciled with accessible evidence; it does not prove mastery. No automatic durable storage or cross-chat file access is promised.

## Study modes, source integrity and exports

- Guided and continuous teaching, adjustable depth, direct answers, notes, independent practice, review, practice exams, academic labs, language bridging and gap repair are supported learner requests; not separate guaranteed UI modes.
- Five labelled categories distinguish essential knowledge, authentic examples, source-grounded notes, generated learning content and independently verified external information.
- Page and element coverage are distinct from assessment and mastery. Revealed, supported and skipped answers do not automatically prove independent mastery; review suggestions do not create automatic reminders.
- Request a study script (PDF, Markdown or DOCX), formula sheet, academic glossary, practice exam, separate solutions, Anki-compatible UTF-8 CSV, error notebook or portable JSON checkpoint. Files depend on host support; copyable formats are the fallback. No direct Anki integration or external automatic storage.

[Explore learning modes](https://0-mkdad.github.io/uni-lecture-tutor-website/#study-modes) · [Study exports](https://0-mkdad.github.io/uni-lecture-tutor-website/#exports)

## Academic disciplines

23 subject-specific profiles and a general fallback: Mathematics and formal mathematics; Computing and information systems; Engineering and applied technology; Physics and astronomy; Chemistry and materials; Biology and life sciences; Medicine, dentistry, nursing and allied health; Pharmacy and pharmacology; Law and legal studies; Economics; Business and management; Accounting and finance; Psychology and behavioral sciences; Social sciences and political studies; History and archaeology; Philosophy and logic; Languages, linguistics and translation; Literature and cultural studies; Architecture and design; Arts, music and performance studies; Earth, environmental and agricultural sciences; Statistics and research methodology; Education and pedagogy; General / emerging / interdisciplinary subject. Automatic routing follows inspected content; these are teaching approaches, not accredited programmes.

## Learning science

Retrieval practice, active recall, spaced repetition, successive relearning, worked examples, scaffolding and fading, self-explanation, interleaving, cognitive load management, knowledge transfer and discipline-specific pedagogy inform the design. [Explore the learning science and selected research](https://0-mkdad.github.io/uni-lecture-tutor-website/learning-science.html). Research on teaching methods is not direct validation of this product; academic outcomes are not guaranteed.

## Free use and privacy

The publisher charges no separate tutor fee and requires no additional account. Access remains subject to ChatGPT availability, plan requirements, platform terms, region, workspace settings and usage limits. OpenAI may charge for its services. Uni Lecture Tutor is now published in the ChatGPT app directory. [Open Uni Lecture Tutor in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6b0985a24dd08191a51a3572ee9d3614).

Lecture files and conversations are processed in ChatGPT under applicable OpenAI policies and your settings. The publisher operates no separate student-progress database. The optional coverage calculator is designed to receive only numerical page information (total_pages and covered_pages), not lecture text, filenames, account identifiers, assessment answers or checkpoints. GitHub and Cloudflare may process technical connection data needed to deliver and secure their services. Coverage is not mastery. Public research may be used when necessary or requested, with generic non-identifying queries and verified public citations. The instructions prohibit disclosure of private passages, identifiers and checkpoint contents; they are not a technical data-loss-prevention guarantee. The publisher’s policy is not to sell student data; the website code has no advertising trackers. Verify important material and follow institutional rules. This is an independent project, not an official OpenAI or university product.

## Official website and support

- [Official website and interactive example](https://0-mkdad.github.io/uni-lecture-tutor-website/)
- [Getting started](https://0-mkdad.github.io/uni-lecture-tutor-website/getting-started.html) · [Learning science](https://0-mkdad.github.io/uni-lecture-tutor-website/learning-science.html)
- [Deutsch](https://0-mkdad.github.io/uni-lecture-tutor-website/de/) · [العربية](https://0-mkdad.github.io/uni-lecture-tutor-website/ar/)
- [Support](https://0-mkdad.github.io/uni-lecture-tutor-website/support.html) · [Email](mailto:info@mkdad.de)
- [Privacy](https://0-mkdad.github.io/uni-lecture-tutor-website/privacy.html) · [Terms](https://0-mkdad.github.io/uni-lecture-tutor-website/terms.html) · [Impressum](https://0-mkdad.github.io/uni-lecture-tutor-website/legal.html)

Independent project by [Mohammad Almekdad](https://mkdad.de/).
