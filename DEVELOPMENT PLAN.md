# Development Plan — CHECK IT B4 YOU CLICK IT

This plan breaks the project brief into implementation stages and smaller, verifiable phases. Complete only one stage at a time. At each stage gate, report the files changed, what works, test results, and remaining issues, then wait for explicit approval before continuing.

## Project-wide rules

- Use HTML5, CSS3, and vanilla JavaScript; no backend or mandatory runtime dependencies.
- Keep the application usable offline and retain user progress locally.
- Support English and Hindi throughout the experience.
- Keep all simulated communications fictional and all scenario links inert.
- Do not use placeholders or claim a feature is complete without testing it.
- Preserve working functionality from previously approved stages.

## Stage 1 — Foundation and architecture

### Phase 1.1: Workspace and structure
- Inspect the workspace and confirm the files and folders needed for the app.
- Establish a maintainable structure for markup, styles, scripts, and bilingual data.

### Phase 1.2: Design system and shared UI
- Define design tokens for color, typography, spacing, and responsive breakpoints.
- Build reusable foundations for navigation, buttons, cards, and page layout.

### Phase 1.3: Navigation and localization architecture
- Implement navigation between the primary sections.
- Add English/Hindi switching for shared interface content.
- Persist the selected language across refreshes.

### Phase 1.4: Stage verification
- Check responsive behavior, navigation, and language switching.
- Confirm the app can be opened as a local static application.

**Acceptance gate:** Responsive foundation with working navigation and language switching. Stop and wait for approval.

## Stage 2 — Homepage

### Phase 2.1: Main page content
- Build the hero, product introduction, and primary calls to action.
- Add highlights for learning modules, scenarios, languages, and challenges.

### Phase 2.2: Previews and supporting sections
- Add a safe, simulated communication preview.
- Add learning and game feature overviews and the footer.

### Phase 2.3: Stage verification
- Test navigation entry points and all homepage controls.
- Check layout and readability at desktop and mobile widths.

**Acceptance gate:** Complete, polished homepage with working navigation and responsive layout. Stop and wait for approval.

## Stage 3 — Learn Mode

### Phase 3.1: Learning experience
- Build the lesson listing, lesson view, and lesson-to-lesson navigation.
- Support resuming an incomplete lesson.

### Phase 3.2: Curriculum and bilingual content
- Create all 12 complete lessons in English and natural Hindi.
- Include explanations, realistic examples, warning signs, safe actions, and practice questions.

### Phase 3.3: Practice and progress
- Add answer evaluation and immediate explanatory feedback.
- Save lesson completion locally and show learning progress.

### Phase 3.4: Stage verification
- Test all lessons, questions, navigation, both languages, and saved completion state.

**Acceptance gate:** All 12 lessons and practice interactions work in both languages. Stop and wait for approval.

## Stage 4 — Game engine

### Phase 4.1: Game setup and flow
- Add difficulty, question-count, and timer options.
- Implement game start, question flow, and end-of-game handling.

### Phase 4.2: Selection and scoring
- Randomize scenarios and avoid repeats within a game until the available pool is exhausted.
- Balance scam and legitimate scenarios where the pool permits.
- Implement points, streak bonuses, difficulty multipliers, and response-time tracking.

### Phase 4.3: Feedback and results
- Show correctness, actual classification, explanation, warning signs, and safe action after each answer.
- Show score, accuracy, response time, best streak, category performance, and lesson recommendations.

### Phase 4.4: Stage verification
- Test the full game flow using clearly identified test scenarios, including timer and scoring edge cases.

**Acceptance gate:** Complete game flow works against test data. Stop and wait for approval.

## Stage 5 — Scenario database

### Phase 5.1: Data model
- Define and validate the required scenario fields, including ID, category, difficulty, channel, content, classification, clues, explanation, and safe action.
- Keep English and Hindi scenario content in separate data files.

### Phase 5.2: Scenario authoring
- Create at least 30 distinct scam scenarios and 30 distinct legitimate scenarios.
- Provide English and Hindi presentations for every scenario.
- Cover the Indian-context categories in the project brief and vary communication channels and difficulty.

### Phase 5.3: Content validation and integration
- Check completeness, unique IDs, meaningful differences, scam/legitimate balance, and duplicate content.
- Verify scenario links and actions are inert and safe.
- Connect the validated data to the game engine.

### Phase 5.4: Stage verification
- Confirm at least 60 unique scenarios and 120 language-specific presentations.
- Test scenario loading, classification, feedback, and both languages in the game.

**Acceptance gate:** Scenario database meets the quantity, quality, bilingual, safety, and integration requirements. Stop and wait for approval.

## Stage 6 — Progress Dashboard

### Phase 6.1: Progress storage
- Define locally persisted progress for lessons, games, answers, scores, and activity history.
- Ensure data survives refreshes and language changes.

### Phase 6.2: Dashboard and achievements
- Display lesson completion, games played, scores, accuracy, attempts, streaks, and category performance.
- Implement achievement unlocks based on actual user activity; do not unlock achievements by default.

### Phase 6.3: Reset and verification
- Add a reset-progress action with a confirmation dialog.
- Test persistence, achievement conditions, dashboard calculations, and reset behavior.

**Acceptance gate:** Dashboard, achievements, persistence, and confirmed reset work correctly. Stop and wait for approval.

## Stage 7 — Integration and quality assurance

### Phase 7.1: Functional integration
- Test navigation, every button, all lessons, both languages, game modes, scoring, results, and recommendations.
- Check that progress and achievements remain consistent across the app.

### Phase 7.2: Responsive and offline checks
- Test small-screen layouts, touch targets, and horizontal overflow.
- Verify the static app and its local assets work without a network connection.

### Phase 7.3: Defect fixing and final verification
- Fix functional, visual, and console errors found during testing.
- Remove unnecessary code and re-test affected features.
- Report completed acceptance criteria and any remaining limitations.

**Acceptance gate:** The project brief's functional acceptance criteria pass, with remaining limitations documented. Provide the final implementation report.

## Approval sequence

`Stage 1 → approval → Stage 2 → approval → Stage 3 → approval → Stage 4 → approval → Stage 5 → approval → Stage 6 → approval → Stage 7`

Do not begin the next stage until the user explicitly approves the current stage.
