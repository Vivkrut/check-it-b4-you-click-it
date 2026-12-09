# PROJECT BRIEF
# CHECK IT B4 YOU CLICK IT
### Think Before You Click

**Product:** Bilingual Cybersecurity Awareness Web Application  
**Primary Audience:** Everyday internet and smartphone users  
**Primary Market:** India  
**Languages:** English and Hindi  
**Platform:** Responsive, offline-capable web application

---

# 1. PROJECT OVERVIEW

## 1.1 What are we building?

CHECK IT B4 YOU CLICK IT is an interactive cybersecurity awareness platform designed to teach ordinary people how to identify online scams, phishing attempts, fraudulent communications and suspicious digital activities.

The application should make cybersecurity education accessible to people who have little or no technical knowledge.

The central idea is simple:

**Before clicking, replying, sharing information or making a payment, learn to recognise whether something is legitimate or fraudulent.**

This should not feel like a conventional cybersecurity course. It should feel like an interactive learning experience combined with a realistic cybersecurity simulation game.

## 1.2 Core objectives

1. Educate people about common online scams.
2. Teach users how to identify suspicious messages and communications.
3. Develop practical decision-making skills.
4. Demonstrate how scammers manipulate people.
5. Teach safe responses to suspicious situations.
6. Make cybersecurity education accessible in both English and Hindi.
7. Measure learning progress through interactive challenges.

## 1.3 Target audience

Design for:
- Students.
- Working professionals.
- Parents and senior citizens.
- Small business owners.
- First-time internet users.
- People who regularly use smartphones, WhatsApp, UPI and online banking.

Do not assume users understand technical terminology.

Explain cybersecurity concepts in simple, everyday language.

---

# 2. PRODUCT STRUCTURE

The application has four primary sections:

1. Home
2. Learn Mode
3. Game Mode
4. Progress Dashboard

The experience should connect these sections naturally.

## 2.1 Home

The homepage introduces the platform and directs users towards learning or playing.

Required elements:

- Brand logo.
- Application name.
- Tagline.
- Navigation.
- English/Hindi language switch.
- Hero section.
- Short introduction.
- Start Learning CTA.
- Play Game CTA.
- Example of a suspicious communication.
- Overview of learning modules.
- Overview of game features.
- Footer.

Suggested hero content:

**CHECK IT B4 YOU CLICK IT**

Think Before You Click.

Learn to recognise phishing, scams and online fraud through realistic simulations and interactive lessons. No technical knowledge required.

Show useful highlights:
- 12 Learning Modules.
- 60+ Scenarios.
- 2 Languages.
- Interactive Challenges.

The homepage must have a professional visual hierarchy and must not look like a plain collection of headings and buttons.

---

# 3. LEARN MODE

## 3.1 Purpose

Learn Mode teaches users how online scams work, what warning signs to look for and how to protect themselves.

It should function as a structured educational experience.

## 3.2 Learning curriculum

Create at least 12 complete learning modules.

| No. | Module | Subject |
|---|---|---|
| 1 | Cybersecurity Awareness | Introduction to online safety |
| 2 | Understanding Phishing | How phishing works |
| 3 | Fake Emails | Identifying fraudulent emails |
| 4 | SMS and WhatsApp Scams | Recognising fraudulent messages |
| 5 | Banking and UPI Safety | OTP, UPI and banking fraud |
| 6 | Fake Job Offers | Employment and recruitment scams |
| 7 | Lottery and Rewards | Prize and reward fraud |
| 8 | Fake Customer Care | Impersonation and support scams |
| 9 | QR Code Scams | Payment and QR manipulation |
| 10 | Suspicious Websites | Fake links and websites |
| 11 | Dangerous Attachments | Unsafe downloads and files |
| 12 | Social Engineering | Psychological manipulation |

## 3.3 Lesson structure

Every lesson should contain:

1. Introduction.
2. Simple explanation.
3. How the scam works.
4. Realistic examples.
5. Common warning signs.
6. What the scammer wants the victim to do.
7. How to identify the threat.
8. What to do instead.
9. Interactive practice questions.
10. Correct answers and explanations.

Lessons should be informative but easy to understand.

Use practical examples instead of lengthy theoretical explanations.

## 3.4 Lesson interaction

Users should be able to:

- Open a lesson.
- Navigate between lesson sections.
- View examples.
- Answer practice questions.
- Receive immediate feedback.
- Mark lessons as completed.
- Resume incomplete lessons.
- See their learning progress.

Store lesson completion locally.

---

# 4. GAME MODE

## 4.1 Purpose

Game Mode is the main interactive feature.

Users receive simulated digital communications and must decide whether they are legitimate or fraudulent.

The game should test practical awareness rather than technical knowledge.

The primary decision is:

- SCAM / PHISHING
- LEGITIMATE

## 4.2 Communication formats

Scenarios should look like realistic digital communications.

Include:

### Email simulations
- Sender address.
- Subject line.
- Timestamp.
- Email body.
- Links displayed as simulated text.
- Attachments represented visually where appropriate.

### SMS simulations
- Sender ID or phone number.
- Message timestamp.
- Message content.
- Simulated link.

### WhatsApp simulations
- Contact name.
- Profile image placeholder.
- Message bubbles.
- Timestamps.
- Conversation history.
- Read indicators where appropriate.

### Other simulations
- Banking notifications.
- Delivery notifications.
- Job offers.
- Payment receipts.
- Customer support conversations.
- Website warnings.
- Social media messages.

Do not display every scenario as plain paragraphs.

The interface should resemble the communication channel being simulated.

## 4.3 Scenario database

Create at least 60 unique base scenarios:

- 30 scam/phishing scenarios.
- 30 legitimate scenarios.

Every scenario must have a separate English and Hindi version.

Total: At least 120 language-specific scenario presentations.

Maintain separate content files:

- `scenarios-en.js`
- `scenarios-hi.js`

Scenarios must be genuinely different, not repeated messages with minor wording changes.

## 4.4 Scam categories

Include realistic Indian-context examples:

1. Bank KYC update fraud.
2. UPI and OTP fraud.
3. Fake job offers.
4. Lottery and prize scams.
5. Courier delivery fraud.
6. Electricity bill disconnection threats.
7. Government impersonation.
8. Fake customer care.
9. WhatsApp impersonation.
10. Social media fraud.
11. Suspicious links.
12. Dangerous attachments.
13. Screen-sharing scams.
14. QR code payment scams.
15. Fake payment screenshots.
16. Subscription renewal fraud.
17. Fake loan approvals.
18. Investment fraud.
19. Refund scams.
20. Emergency requests from impersonated friends or relatives.

## 4.5 Legitimate scenarios

Do not make every scenario a scam.

Include realistic legitimate communications such as:

- Genuine bank transaction notifications.
- Normal delivery updates.
- Legitimate employment communication.
- Genuine payment receipts.
- Authentic subscription reminders.
- Normal customer service conversations.
- Genuine account security alerts.
- Valid order confirmations.

Some legitimate scenarios should look unusual but be safe.

Some scam scenarios should look convincing.

The user must evaluate the evidence rather than guess based on superficial appearance.

## 4.6 Scenario data structure

Every scenario must contain:

- Unique ID.
- Category.
- Difficulty.
- Communication channel.
- Sender information.
- Subject or message title.
- Message body.
- Classification.
- Warning signs.
- Correct answer.
- Explanation.
- Recommended safe action.

Keep English and Hindi content separately.

## 4.7 Difficulty

Provide three difficulty levels.

**Easy**
- Obvious scam indicators.
- Straightforward legitimate communications.
- Suitable for beginners.

**Medium**
- More realistic messages.
- Multiple contextual clues.
- Requires careful reading.

**Hard**
- Subtle warning signs.
- Sophisticated manipulation.
- Ambiguous-looking situations.
- Requires evaluating context and evidence.

## 4.8 Game length

Allow users to choose:

- 5 questions.
- 10 questions.
- 20 questions.
- Endless mode.

Avoid repeating scenarios within the same game until the available scenario pool has been exhausted.

Randomise scenario order.

Balance scam and legitimate scenarios.

## 4.9 Scoring

Implement:

- Correct answer: 100 points.
- Incorrect answer: 0 points.
- Consecutive correct-answer bonuses.
- Difficulty multipliers.
- Total score.
- Accuracy percentage.
- Average response time.
- Best streak.

The scoring system should be transparent.

## 4.10 Feedback after every answer

After every decision, display:

1. Correct or incorrect.
2. Actual classification.
3. Explanation.
4. Warning signs.
5. Why the communication is suspicious or legitimate.
6. What the user should do in a real situation.

The educational feedback is as important as the score.

## 4.11 Game results

At the end, show:

- Final score.
- Correct answers.
- Incorrect answers.
- Accuracy.
- Average response time.
- Best streak.
- Category-wise performance.
- Recommended lessons based on mistakes.

Make results visually engaging.

---

# 5. BILINGUAL EXPERIENCE

English and Hindi are equally important.

This must be a genuinely bilingual application, not an English application with a translated navigation bar.

## 5.1 Language requirements

Every part of the application must support both languages:

- Homepage.
- Navigation.
- Buttons.
- Lessons.
- Explanations.
- Questions.
- Answer options.
- Emails.
- SMS messages.
- WhatsApp conversations.
- Scenarios.
- Feedback.
- Results.
- Achievements.
- Progress dashboard.
- Error messages.

## 5.2 Hindi quality

Hindi must use natural, understandable Devanagari.

Examples:

English:
"Your bank account will be suspended today. Complete your KYC immediately."

Hindi:
"आपका बैंक खाता आज बंद किया जा सकता है। अपना KYC तुरंत पूरा करें।"

English:
"Congratulations! You have won a lottery worth ₹10 lakh. Pay a processing fee to claim your prize."

Hindi:
"बधाई हो! आपने ₹10 लाख की लॉटरी जीती है। अपना इनाम पाने के लिए प्रोसेसिंग फीस जमा करें।"

Hindi should sound like actual communications received by Indian users.

Avoid awkward literal translations.

## 5.3 Language switching

- Provide a clearly visible language switch.
- Switch the entire interface and content.
- Preserve learning progress.
- Preserve game history.
- Do not restart an active game unnecessarily.
- Remember the selected language after refresh.

---

# 6. PROGRESS DASHBOARD

Create a meaningful dashboard showing the user's learning journey.

Track:

- Completed lessons.
- Incomplete lessons.
- Total games played.
- Highest score.
- Overall accuracy.
- Total scenarios attempted.
- Correct answers.
- Incorrect answers.
- Best streak.
- Category-wise performance.
- Achievements.
- Daily learning streak.

## 6.1 Achievements

Create achievements such as:

- First Lesson Completed.
- First Game Played.
- Scam Spotter.
- Perfect Round.
- Five-Day Learning Streak.
- 100 Scenarios Completed.
- Expert Detective.

Achievements must be unlocked based on actual activity.

Do not display achievements as unlocked by default.

## 6.2 Persistence

Use LocalStorage.

Progress should survive:
- Browser refresh.
- Closing and reopening the browser.
- Switching languages.
- Navigating between sections.

Provide a reset-progress option with a confirmation dialog.

No account registration is required.

---

# 7. UI/UX DESIGN SYSTEM

## 7.1 Visual direction

The platform should look like a premium cybersecurity SaaS product.

Use:

- Deep navy background.
- Cyan and blue accent colours.
- Subtle gradients.
- Clean typography.
- Professional cards.
- Consistent spacing.
- Rounded corners.
- Restrained shadows and glow effects.
- Smooth transitions.
- High-quality icons.

Avoid:
- Plain unstyled HTML.
- Excessively large headings.
- Random spacing.
- Stacked navigation links.
- Inconsistent buttons.
- Unreadable dropdowns.
- Empty content sections.
- Excessive animations.
- Generic template-like appearance.

## 7.2 Layout

### Desktop
- Horizontal navigation.
- Properly centered content.
- Consistent maximum width.
- Balanced columns.
- Proper card grids.
- Clear page sections.

### Mobile
- Responsive navigation.
- Single-column layouts where appropriate.
- Touch-friendly buttons.
- Readable text.
- Properly scaled simulations.
- No horizontal overflow.

## 7.3 Reusable components

Create reusable components for:

- Navigation.
- Buttons.
- Cards.
- Lesson cards.
- Progress bars.
- Statistics cards.
- Modal dialogs.
- Email simulations.
- SMS simulations.
- WhatsApp simulations.
- Question panels.
- Feedback panels.
- Achievement badges.

Maintain consistent design throughout the application.

---

# 8. TECHNICAL REQUIREMENTS

## 8.1 Technology

Use:

- HTML5.
- CSS3.
- Vanilla JavaScript.

No backend is required.

No account system is required.

No API keys are required.

No external runtime dependency should be mandatory.

The application should run by opening `index.html`.

## 8.2 Suggested project structure

```text
check-it-b4-you-click-it/
│
├── index.html
│
├── assets/
│   ├── images/
│   └── icons/
│
├── css/
│   ├── styles.css
│   ├── components.css
│   └── responsive.css
│
├── js/
│   ├── app.js
│   ├── navigation.js
│   ├── language.js
│   ├── learn.js
│   ├── game.js
│   ├── scoring.js
│   ├── progress.js
│   └── storage.js
│
├── data/
│   ├── scenarios-en.js
│   ├── scenarios-hi.js
│   ├── lessons-en.js
│   └── lessons-hi.js
│
└── README.md
```

You may improve the architecture if necessary.

Keep code modular and maintainable.

## 8.3 Offline support

The application should function without a backend or API connection.

Use local assets and local data.

Consider implementing a service worker for offline caching, provided it does not make local development unnecessarily complicated.

---

# 9. SECURITY AND EDUCATIONAL SAFETY

This application is a simulation and educational tool.

Strict requirements:

- Never send real phishing emails.
- Never send actual fraudulent SMS or WhatsApp messages.
- Never create functional malicious links.
- Never collect real passwords.
- Never collect OTPs or banking credentials.
- Never perform financial transactions.
- Never include executable malicious attachments.
- Use fictional organisations and simulated communications.
- Clearly identify the application as an educational simulation.

All links shown inside scenarios must be inert.

The purpose is to teach recognition and prevention, not to demonstrate how to commit fraud.

---

# 10. FUNCTIONAL ACCEPTANCE CRITERIA

The application is not complete merely because the homepage renders.

Test all of the following:

| Feature | Required result |
|---|---|
| Navigation | Every section opens correctly |
| Language switch | Entire application changes language |
| Learn Mode | All lessons contain complete content |
| Lesson navigation | Users can move between lessons |
| Practice questions | Answers and feedback work |
| Completion tracking | Lessons save their status |
| Game configuration | All options work |
| Game start | Scenarios load correctly |
| Randomisation | Scenario order changes |
| Classification | Answers are evaluated correctly |
| Scoring | Scores and bonuses calculate correctly |
| Timer | Countdown works when enabled |
| Feedback | Explanations appear after answers |
| Game results | Statistics are accurate |
| Progress | Data persists after refresh |
| Achievements | Unlock conditions work |
| Reset | Progress resets after confirmation |
| Mobile | Layout works on small screens |
| Offline | Application works without network access |

No dead buttons.

No empty lesson pages.

No placeholder scenarios.

No broken language switching.

No fake statistics.

No major console errors.

---

# 11. MANDATORY DEVELOPMENT WORKFLOW

**This is a strict requirement. Do not attempt to build the entire application in one enormous response or coding operation.**

Development must happen in stages.

Complete one stage, test it, report the result and WAIT for my approval before proceeding.

Do not automatically move to the next stage.

## Stage 1: Project foundation and architecture

- Create the project folder.
- Establish the file structure.
- Define the design system.
- Set typography and colour tokens.
- Build reusable UI components.
- Create navigation.
- Implement language-switching architecture.

**Acceptance:** A polished, responsive foundation with working navigation and language switching.

Stop and request approval.

## Stage 2: Homepage

- Build the complete homepage.
- Implement the hero section.
- Add learning and game entry points.
- Add the simulated communication preview.
- Build the footer.
- Test responsive layouts.

**Acceptance:** A visually polished homepage with working navigation.

Stop and request approval.

## Stage 3: Learn Mode

- Build the lesson listing.
- Create all 12 lessons.
- Add English content.
- Add Hindi content.
- Implement lesson navigation.
- Add practice questions.
- Add feedback.
- Save lesson progress.

**Acceptance:** All lessons work in both languages.

Stop and request approval.

## Stage 4: Game engine

- Build game configuration.
- Implement difficulty selection.
- Implement question count.
- Implement timer.
- Implement randomisation.
- Implement answer evaluation.
- Implement scoring.
- Implement feedback.
- Implement results.

**Acceptance:** A complete working game using test scenarios.

Stop and request approval.

## Stage 5: Scenario database

- Create 30 unique scam scenarios.
- Create 30 unique legitimate scenarios.
- Add English versions.
- Add Hindi versions.
- Assign categories and difficulty.
- Validate all scenario data.
- Check for duplicates.

**Acceptance:** At least 60 unique scenarios and 120 language-specific presentations.

Stop and request approval.

## Stage 6: Progress dashboard

- Implement LocalStorage.
- Add statistics.
- Add achievements.
- Add learning history.
- Add category performance.
- Add reset functionality.

**Acceptance:** Progress and achievements work correctly and persist.

Stop and request approval.

## Stage 7: Final integration and quality assurance

- Test all navigation.
- Test every button.
- Test every lesson.
- Test both languages.
- Test all game modes.
- Test scoring.
- Test LocalStorage.
- Test mobile responsiveness.
- Test offline behaviour.
- Fix visual defects.
- Fix functional defects.
- Remove unnecessary code.

**Acceptance:** All requirements work and the application is ready to use.

Stop and provide a final implementation report.

## 11.1 Rules for every development stage

For each stage:

1. Understand the requirements before coding.
2. Inspect only relevant project files.
3. Implement the stage completely.
4. Test the implementation.
5. Fix issues before reporting.
6. List files created or modified.
7. Explain what works.
8. Identify remaining issues.
9. Wait for my explicit approval.

If a stage is too large, divide it into smaller subtasks and complete them sequentially.

Never silently skip requirements.

Never claim a feature is complete without testing it.

Never replace existing working functionality with placeholders.

Do not create duplicate files, CSS rules or JavaScript functions unnecessarily.

Preserve compatibility with all previously completed stages.

**My approval is required before starting each next stage.**

---

# 12. WORKING WITH GITHUB COPILOT

You are acting as the development agent for this project.

Do not simply explain what needs to be coded. Implement the requested stage in the actual workspace.

Before making changes:

- Understand the current stage.
- Identify relevant files.
- Avoid unnecessary modifications.
- Preserve existing working features.

When implementation is complete:

- Run appropriate checks.
- Inspect the rendered application where possible.
- Fix errors.
- Report what changed.

If you encounter an unclear requirement, ask one focused question rather than inventing a solution.

If you encounter a technical limitation, explain it clearly.

Do not generate excessive code without validating it.

**Code quality, functionality, user experience and educational accuracy are more important than development speed.**

---

# 13. FINAL PRODUCT VISION

The finished product should be a polished, practical cybersecurity awareness platform that ordinary people can genuinely learn from.

A user should be able to:

1. Open the application.
2. Select English or Hindi.
3. Learn about a particular type of online scam.
4. See realistic examples.
5. Practise identifying suspicious communications.
6. Play interactive cybersecurity challenges.
7. Understand why their answers were correct or incorrect.
8. Track their progress.
9. Improve their ability to recognise scams in everyday life.

The experience should make users more cautious, informed and confident when interacting with digital communications.

**The ultimate message of the product:**

# CHECK IT B4 YOU CLICK IT.
### Think Before You Click.

---

# FIRST TASK — START HERE

Begin with **Stage 1: Project foundation and architecture only.**

Do not start building the homepage, lessons, scenarios or game engine yet.

Create the foundation, design system, reusable components, navigation and language-switching architecture.

Test Stage 1, report the files created and wait for my approval.

Do not proceed to Stage 2 until I explicitly approve.