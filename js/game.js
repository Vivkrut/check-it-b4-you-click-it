(function () {
  "use strict";

  const timerDuration = 30000;
  const scenarioCategories = [
    "banking", "payments", "employment", "lottery", "delivery", "utilities", "government", "support",
    "impersonation", "social-media", "suspicious-links", "attachments", "screen-sharing", "qr-code",
    "payment-proof", "subscriptions", "loans", "investment", "refunds", "emergency", "shopping"
  ];
  const requiredScamCategories = scenarioCategories.filter(function (category) {
    return category !== "shopping";
  });
  const categoryLessons = {
    banking: "banking-upi",
    payments: "banking-upi",
    employment: "fake-jobs",
    lottery: "lottery-rewards",
    delivery: "sms-whatsapp",
    utilities: "fake-emails",
    government: "social-engineering",
    support: "fake-customer-care",
    impersonation: "social-engineering",
    "social-media": "social-engineering",
    "suspicious-links": "suspicious-websites",
    attachments: "dangerous-attachments",
    "screen-sharing": "social-engineering",
    "qr-code": "qr-code-scams",
    "payment-proof": "banking-upi",
    subscriptions: "fake-emails",
    loans: "banking-upi",
    investment: "banking-upi",
    refunds: "fake-customer-care",
    emergency: "social-engineering",
    shopping: "fake-emails"
  };
  const difficultyMultipliers = { easy: 1, medium: 1.25, hard: 1.5 };
  const categoryLabels = {
    en: {
      banking: "Banking",
      payments: "Payments",
      employment: "Jobs",
      lottery: "Prizes",
      delivery: "Delivery",
      utilities: "Utility bills",
      government: "Government",
      support: "Customer support",
      impersonation: "Impersonation",
      "social-media": "Social media",
      "suspicious-links": "Suspicious links",
      attachments: "Attachments",
      "screen-sharing": "Screen sharing",
      "qr-code": "QR codes",
      "payment-proof": "Payment proof",
      subscriptions: "Subscriptions",
      loans: "Loans",
      investment: "Investment",
      refunds: "Refunds",
      emergency: "Emergency requests",
      shopping: "Shopping"
    },
    hi: {
      banking: "बैंकिंग",
      payments: "भुगतान",
      employment: "नौकरी",
      lottery: "इनाम",
      delivery: "डिलीवरी",
      utilities: "बिजली के बिल",
      government: "सरकारी संदेश",
      support: "ग्राहक सहायता",
      impersonation: "पहचान की नकल",
      "social-media": "सोशल मीडिया",
      "suspicious-links": "संदिग्ध लिंक",
      attachments: "अटैचमेंट",
      "screen-sharing": "स्क्रीन शेयरिंग",
      "qr-code": "QR कोड",
      "payment-proof": "भुगतान का प्रमाण",
      subscriptions: "सदस्यता",
      loans: "लोन",
      investment: "निवेश",
      refunds: "रिफ़ंड",
      emergency: "आपातकालीन अनुरोध",
      shopping: "खरीदारी"
    }
  };
  const ui = {
    en: {
      practiceBadge: "SCAM-SPOTTING PRACTICE",
      setupTitle: "Set up your round.",
      setupLead: "Choose a level, how many messages to check, and whether you want a timer.",
      libraryNotice: "Explore 60 fictional messages from everyday situations. No link or contact in a scenario is real.",
      difficulty: "Difficulty",
      easy: "Easy",
      medium: "Medium",
      hard: "Hard",
      questionCount: "Round length",
      fiveQuestions: "5 questions",
      tenQuestions: "10 questions",
      twentyQuestions: "20 questions",
      endless: "Endless",
      timer: "Timer",
      noTimer: "No timer",
      thirtySeconds: "30 seconds per question",
      scoringTitle: "How points work",
      scoringRule: "Correct answer: 100 base points × difficulty multiplier. Add 25 points for each correct answer after the first in a streak. An incorrect answer earns 0.",
      easyMultiplier: "Easy ×1",
      mediumMultiplier: "Medium ×1.25",
      hardMultiplier: "Hard ×1.5",
      startGame: "Start the game",
      round: "Round",
      question: "Question",
      questions: "questions",
      of: "of",
      currentScore: "Score",
      currentStreak: "Streak",
      scenarioLabel: "FICTIONAL MESSAGE",
      channel: "Channel",
      sms: "SMS",
      email: "Email",
      whatsapp: "WhatsApp",
      notice: "Notification",
      sender: "From",
      subject: "Subject",
      timeLeft: "Time left",
      seconds: "sec",
      decide: "What do you think?",
      scamChoice: "Scam / phishing",
      legitimateChoice: "Legitimate",
      finishEarly: "End this round",
      correct: "Good catch!",
      incorrect: "Not this time.",
      timeUp: "Time is up.",
      chosen: "Your choice",
      actual: "Actually",
      scam: "Scam / phishing",
      legitimate: "Legitimate",
      noAnswer: "No answer",
      pointsEarned: "Points this round",
      streakBonus: "Streak bonus",
      warningSigns: "Warning signs",
      trustClues: "Clues it may be legitimate",
      explanation: "Why this answer",
      safeAction: "A safer real-world move",
      nextQuestion: "Next message",
      showResults: "See my results",
      resultsTitle: "Round complete!",
      resultsLead: "Every round gives you another clue to carry with you.",
      resultsSettings: "Settings this round",
      finalScore: "Final score",
      correctAnswers: "Correct",
      incorrectAnswers: "Incorrect",
      accuracy: "Accuracy",
      averageTime: "Average response time",
      bestStreak: "Best streak",
      categoryResults: "How you did by topic",
      attempts: "attempts",
      categoryCorrect: "correct",
      recommendations: "Lessons to revisit",
      noRecommendations: "No missed answers this time. Keep your checking habits sharp with any lesson.",
      playAgain: "Play again",
      returnToSetup: "Change round settings",
      savedResult: "This round has been saved to your journey on this device.",
      saveFailedResult: "This round could not be saved. Check browser storage on the Progress page.",
      noAttemptResult: "No answers were recorded, so this round was not added to your journey.",
      answerWas: "Your answer",
      points: "points",
      notAvailable: "—",
      recommendationButton: "Open lesson",
      resultSummary: "You got",
      ofQuestions: "out of",
      settingsError: "The scenario library is incomplete for this difficulty, so the game cannot start."
    },
    hi: {
      practiceBadge: "धोखाधड़ी पहचानने का अभ्यास",
      setupTitle: "अपना गेम चुनें।",
      setupLead: "कठिनाई, संदेशों की संख्या और टाइमर चुनें।",
      libraryNotice: "रोज़मर्रा की स्थितियों के 60 काल्पनिक संदेशों से अभ्यास करें। किसी उदाहरण का लिंक या संपर्क असली नहीं है।",
      difficulty: "कठिनाई",
      easy: "आसान",
      medium: "मध्यम",
      hard: "कठिन",
      questionCount: "राउंड की लंबाई",
      fiveQuestions: "5 सवाल",
      tenQuestions: "10 सवाल",
      twentyQuestions: "20 सवाल",
      endless: "बिना सीमा",
      timer: "टाइमर",
      noTimer: "टाइमर नहीं",
      thirtySeconds: "हर सवाल के लिए 30 सेकंड",
      scoringTitle: "अंक कैसे मिलेंगे",
      scoringRule: "सही जवाब: कठिनाई के गुणक से 100 आधार अंक। लगातार सही जवाबों में पहले के बाद हर सही जवाब पर 25 अतिरिक्त अंक। गलत जवाब पर 0 अंक।",
      easyMultiplier: "आसान ×1",
      mediumMultiplier: "मध्यम ×1.25",
      hardMultiplier: "कठिन ×1.5",
      startGame: "गेम शुरू करें",
      round: "राउंड",
      question: "सवाल",
      questions: "सवाल",
      of: "में से",
      currentScore: "अंक",
      currentStreak: "लगातार सही",
      scenarioLabel: "काल्पनिक संदेश",
      channel: "माध्यम",
      sms: "SMS",
      email: "ईमेल",
      whatsapp: "WhatsApp",
      notice: "सूचना",
      sender: "भेजने वाला",
      subject: "विषय",
      timeLeft: "बाकी समय",
      seconds: "सेकंड",
      decide: "आपको क्या लगता है?",
      scamChoice: "धोखाधड़ी / फ़िशिंग",
      legitimateChoice: "असली संदेश",
      finishEarly: "राउंड खत्म करें",
      correct: "अच्छी पहचान!",
      incorrect: "इस बार नहीं।",
      timeUp: "समय पूरा हुआ।",
      chosen: "आपका जवाब",
      actual: "असल में",
      scam: "धोखाधड़ी / फ़िशिंग",
      legitimate: "असली संदेश",
      noAnswer: "कोई जवाब नहीं",
      pointsEarned: "इस जवाब के अंक",
      streakBonus: "लगातार सही के अतिरिक्त अंक",
      warningSigns: "चेतावनी के संकेत",
      trustClues: "असली होने के संकेत",
      explanation: "यह जवाब क्यों",
      safeAction: "असली ज़िंदगी में सुरक्षित कदम",
      nextQuestion: "अगला संदेश",
      showResults: "नतीजे देखें",
      resultsTitle: "राउंड पूरा!",
      resultsLead: "हर राउंड से एक नया संकेत सीखने को मिलता है।",
      resultsSettings: "इस राउंड की सेटिंग",
      finalScore: "कुल अंक",
      correctAnswers: "सही",
      incorrectAnswers: "गलत",
      accuracy: "सटीकता",
      averageTime: "औसत जवाब का समय",
      bestStreak: "सबसे लंबी सही लड़ी",
      categoryResults: "अलग-अलग विषयों में प्रदर्शन",
      attempts: "सवाल",
      categoryCorrect: "सही",
      recommendations: "दोबारा देखने लायक पाठ",
      noRecommendations: "इस बार कोई जवाब नहीं छूटा। किसी भी पाठ से जाँचने की आदत और मज़बूत करें।",
      playAgain: "फिर खेलें",
      returnToSetup: "गेम सेटिंग बदलें",
      savedResult: "यह राउंड इस डिवाइस पर आपकी यात्रा में सहेजा गया है।",
      saveFailedResult: "यह राउंड सहेजा नहीं जा सका। प्रगति पेज पर ब्राउज़र स्टोरेज जाँचें।",
      noAttemptResult: "कोई जवाब दर्ज नहीं हुआ, इसलिए यह राउंड आपकी यात्रा में नहीं जोड़ा गया।",
      answerWas: "आपका जवाब",
      points: "अंक",
      notAvailable: "—",
      recommendationButton: "पाठ खोलें",
      resultSummary: "आपने",
      ofQuestions: "में से",
      settingsError: "इस कठिनाई के लिए उदाहरण लाइब्रेरी अधूरी है, इसलिए गेम शुरू नहीं हो सकता।"
    }
  };
  let language;
  let root;
  let state;
  let timerInterval = null;

  function makeElement(tagName, className, value) {
    const element = document.createElement(tagName);
    if (className) {
      element.className = className;
    }
    if (value !== undefined) {
      element.textContent = value;
    }
    return element;
  }

  function text(key) {
    return ui[language][key];
  }

  function hasText(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  function hasAtLeastTwoTexts(values) {
    return Array.isArray(values) && values.length >= 2 && values.every(hasText);
  }

  function getScenarios(selectedLanguage) {
    return window.CheckItScenarios ? window.CheckItScenarios[selectedLanguage] : null;
  }

  function validateScenarios() {
    const english = getScenarios("en");
    const hindi = getScenarios("hi");
    if (!Array.isArray(english) || !Array.isArray(hindi) || english.length < 60 || hindi.length !== english.length) {
      throw new Error("Game Mode requires at least 60 aligned English and Hindi scenarios.");
    }

    const ids = new Set();
    const englishBodies = new Set();
    const hindiBodies = new Set();
    const scamCategories = new Set();
    const classificationCounts = { scam: 0, legitimate: 0 };
    const channelCounts = { sms: 0, email: 0, whatsapp: 0, notice: 0 };
    const levelCounts = {
      easy: { scam: 0, legitimate: 0 },
      medium: { scam: 0, legitimate: 0 },
      hard: { scam: 0, legitimate: 0 }
    };
    english.forEach(function (scenario, index) {
      const translated = hindi[index];
      if (!scenario.id || scenario.id !== translated.id || ids.has(scenario.id)) {
        throw new Error("Scenario IDs must be unique and aligned between languages.");
      }
      ids.add(scenario.id);
      if (!hasText(scenario.subject) || !hasText(translated.subject) ||
          !hasText(scenario.timestamp) || !hasText(translated.timestamp) ||
          !hasText(scenario.explanation) || !hasText(translated.explanation) ||
          !hasText(scenario.safeAction) || !hasText(translated.safeAction)) {
        throw new Error("Every scenario needs a subject, timestamp, explanation, and safe action.");
      }
      if (["easy", "medium", "hard"].indexOf(scenario.difficulty) === -1 ||
          scenario.difficulty !== translated.difficulty ||
          ["sms", "email", "whatsapp", "notice"].indexOf(scenario.channel) === -1 ||
          scenario.channel !== translated.channel ||
          scenario.category !== translated.category ||
          ["scam", "legitimate"].indexOf(scenario.classification) === -1 ||
          scenario.classification !== translated.classification ||
          !scenarioCategories.includes(scenario.category) ||
          !Object.prototype.hasOwnProperty.call(categoryLessons, scenario.category) ||
          !hasText(categoryLabels.en[scenario.category]) ||
          !hasText(categoryLabels.hi[scenario.category]) ||
          !hasText(scenario.sender) || !hasText(translated.sender) ||
          !hasText(scenario.body) || !hasText(translated.body) ||
          englishBodies.has(scenario.body) || hindiBodies.has(translated.body) ||
          !Array.isArray(scenario.warningSigns) || !Array.isArray(translated.warningSigns) ||
          !Array.isArray(scenario.trustClues) || !Array.isArray(translated.trustClues)) {
        throw new Error("Scenario " + scenario.id + " has incomplete, duplicate, or misaligned data.");
      }
      englishBodies.add(scenario.body);
      hindiBodies.add(translated.body);
      if (scenario.classification === "scam" &&
          (!hasAtLeastTwoTexts(scenario.warningSigns) || !hasAtLeastTwoTexts(translated.warningSigns) ||
           scenario.trustClues.length !== 0 || translated.trustClues.length !== 0)) {
        throw new Error("Scam scenario " + scenario.id + " needs warning signs and no trust clues.");
      }
      if (scenario.classification === "legitimate" &&
          (!hasAtLeastTwoTexts(scenario.trustClues) || !hasAtLeastTwoTexts(translated.trustClues) ||
           scenario.warningSigns.length !== 0 || translated.warningSigns.length !== 0)) {
        throw new Error("Legitimate scenario " + scenario.id + " needs trust clues and no warning signs.");
      }
      if (scenario.classification === "scam") {
        scamCategories.add(scenario.category);
      }
      classificationCounts[scenario.classification] += 1;
      channelCounts[scenario.channel] += 1;
      levelCounts[scenario.difficulty][scenario.classification] += 1;
    });

    if (classificationCounts.scam < 30 || classificationCounts.legitimate < 30) {
      throw new Error("The scenario library needs at least 30 scams and 30 legitimate messages.");
    }

    requiredScamCategories.forEach(function (category) {
      if (!scamCategories.has(category)) {
        throw new Error("The scenario library is missing scam category " + category + ".");
      }
    });

    Object.keys(channelCounts).forEach(function (channel) {
      if (channelCounts[channel] < 5) {
        throw new Error("The scenario library needs at least five examples for the " + channel + " channel.");
      }
    });

    Object.keys(levelCounts).forEach(function (difficulty) {
      const counts = levelCounts[difficulty];
      if (counts.scam !== counts.legitimate || counts.scam < 5) {
        throw new Error("Scenarios must balance at least five scams and legitimate messages at " + difficulty + " difficulty.");
      }
    });
  }

  function shuffle(items) {
    const shuffled = items.slice();
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const otherIndex = Math.floor(Math.random() * (index + 1));
      const value = shuffled[index];
      shuffled[index] = shuffled[otherIndex];
      shuffled[otherIndex] = value;
    }
    return shuffled;
  }

  function buildBalancedCycle(scenarios, previousScenarioId, previousClassification) {
    const scams = shuffle(scenarios.filter(function (scenario) {
      return scenario.classification === "scam";
    }));
    const legitimate = shuffle(scenarios.filter(function (scenario) {
      return scenario.classification === "legitimate";
    }));
    const cycle = [];
    const startWithScam = Math.random() < 0.5;

    while (scams.length > 0 && legitimate.length > 0) {
      const firstGroup = startWithScam ? scams : legitimate;
      const secondGroup = startWithScam ? legitimate : scams;
      cycle.push(firstGroup.shift(), secondGroup.shift());
    }
    cycle.push.apply(cycle, scams);
    cycle.push.apply(cycle, legitimate);

    if (cycle.length > 1 && cycle[0].id === previousScenarioId) {
      cycle.push(cycle.shift());
    }
    if (cycle.length > 1 && cycle[0].classification === previousClassification) {
      const alternateIndex = cycle.findIndex(function (scenario, index) {
        return index > 0 && scenario.classification !== previousClassification;
      });
      if (alternateIndex > 0) {
        const first = cycle[0];
        cycle[0] = cycle[alternateIndex];
        cycle[alternateIndex] = first;
      }
    }
    return cycle.map(function (scenario) {
      return scenario.id;
    });
  }

  function buildGameDeck(scenarios, length) {
    const deck = [];
    while (deck.length < length) {
      const previousScenarioId = deck.length ? deck[deck.length - 1] : null;
      const previousScenario = previousScenarioId && scenarios.find(function (scenario) {
        return scenario.id === previousScenarioId;
      });
      const cycle = buildBalancedCycle(
        scenarios,
        previousScenarioId,
        previousScenario ? previousScenario.classification : null
      );
      deck.push.apply(deck, cycle);
    }
    return deck.slice(0, length);
  }

  function scenarioById(id) {
    return getScenarios(language).find(function (scenario) {
      return scenario.id === id;
    });
  }

  function currentScenario() {
    return state.game ? scenarioById(state.game.deck[state.game.index]) : null;
  }

  function createButton(label, action, className, attributes) {
    const button = makeElement("button", className || "game-button", label);
    button.type = "button";
    button.setAttribute("data-action", action);
    if (attributes) {
      Object.keys(attributes).forEach(function (name) {
        button.setAttribute(name, attributes[name]);
      });
    }
    return button;
  }

  function makeSelect(id, labelText, options, selectedValue) {
    const label = makeElement("label", "game-setting");
    label.setAttribute("for", id);
    label.appendChild(makeElement("span", "game-setting-label", labelText));
    const select = document.createElement("select");
    select.id = id;
    select.setAttribute("data-game-setting", id);
    options.forEach(function (option) {
      const element = document.createElement("option");
      element.value = option.value;
      element.textContent = option.label;
      element.selected = option.value === selectedValue;
      select.appendChild(element);
    });
    label.appendChild(select);
    return label;
  }

  function renderSetup() {
    const section = makeElement("section", "game-setup");
    const heading = makeElement("div", "game-section-heading");
    heading.appendChild(makeElement("p", "card-kicker", text("practiceBadge")));
    heading.appendChild(makeElement("h2", "", text("setupTitle")));
    heading.appendChild(makeElement("p", "game-description", text("setupLead")));
    section.appendChild(heading);

    const notice = makeElement("p", "game-test-notice", text("libraryNotice"));
    section.appendChild(notice);

    const settings = makeElement("div", "game-settings");
    settings.appendChild(makeSelect("game-difficulty", text("difficulty"), [
      { value: "easy", label: text("easy") },
      { value: "medium", label: text("medium") },
      { value: "hard", label: text("hard") }
    ], state.settings.difficulty));
    settings.appendChild(makeSelect("game-length", text("questionCount"), [
      { value: "5", label: text("fiveQuestions") },
      { value: "10", label: text("tenQuestions") },
      { value: "20", label: text("twentyQuestions") },
      { value: "endless", label: text("endless") }
    ], state.settings.length));
    settings.appendChild(makeSelect("game-timer", text("timer"), [
      { value: "off", label: text("noTimer") },
      { value: "30", label: text("thirtySeconds") }
    ], state.settings.timer));
    section.appendChild(settings);

    const scoreCard = makeElement("aside", "game-scoring-card");
    scoreCard.appendChild(makeElement("h3", "", text("scoringTitle")));
    scoreCard.appendChild(makeElement("p", "", text("scoringRule")));
    const multipliers = makeElement("ul", "game-multipliers");
    ["easyMultiplier", "mediumMultiplier", "hardMultiplier"].forEach(function (key) {
      multipliers.appendChild(makeElement("li", "", text(key)));
    });
    scoreCard.appendChild(multipliers);
    section.appendChild(scoreCard);
    section.appendChild(createButton(text("startGame"), "start-game", "game-button game-button-primary"));
    root.replaceChildren(section);
  }

  function renderCommunication(scenario) {
    const card = makeElement("article", "simulated-message simulated-message-" + scenario.channel);
    card.setAttribute("aria-label", text(scenario.channel) + " · " + scenario.sender);
    const top = makeElement("div", "simulated-message-top");
    if (scenario.channel === "whatsapp") {
      top.appendChild(makeElement("span", "simulated-avatar", scenario.sender.charAt(0)));
    }
    const sender = makeElement("div", "simulated-sender");
    sender.appendChild(makeElement("span", "simulated-channel-label", text(scenario.channel)));
    sender.appendChild(makeElement("strong", "", scenario.sender));
    top.appendChild(sender);
    top.appendChild(makeElement("span", "simulated-time", scenario.timestamp));
    card.appendChild(top);

    if (scenario.subject) {
      card.appendChild(makeElement("h3", "simulated-subject", scenario.subject));
    }
    const body = makeElement("p", "simulated-message-body", scenario.body);
    card.appendChild(body);
    return card;
  }

  function getTimerRemaining() {
    const game = state.game;
    if (!game || !game.timed || !game.deadline) {
      return null;
    }
    const now = game.pausedAt || Date.now();
    return Math.max(0, Math.ceil((game.deadline - now) / 1000));
  }

  function renderPlaying() {
    const game = state.game;
    const scenario = currentScenario();
    const section = makeElement("section", "game-playing");
    const topbar = makeElement("div", "game-play-topbar");
    const total = game.endless ? text("endless") : game.targetLength;
    const roundLabel = game.endless ? text("round") + " " + (game.index + 1) :
      text("question") + " " + (game.index + 1) + " " + text("of") + " " + total;
    topbar.appendChild(makeElement("span", "game-round-label", roundLabel));
    const scoreStrip = makeElement("div", "game-score-strip");
    scoreStrip.appendChild(makeElement("span", "", text("currentScore") + ": " + game.score));
    scoreStrip.appendChild(makeElement("span", "", text("currentStreak") + ": " + game.streak));
    topbar.appendChild(scoreStrip);
    section.appendChild(topbar);

    const scenarioHeading = makeElement("div", "game-scenario-heading");
    scenarioHeading.appendChild(makeElement("span", "game-test-label", text("scenarioLabel")));
    scenarioHeading.appendChild(makeElement("span", "game-category-label", categoryLabels[language][scenario.category]));
    section.appendChild(scenarioHeading);

    if (game.timed) {
      const remaining = getTimerRemaining();
      const timer = makeElement("p", "game-countdown", text("timeLeft") + ": 00:" + String(remaining).padStart(2, "0"));
      if (remaining <= 5) {
        timer.classList.add("is-urgent");
      }
      timer.setAttribute("role", "timer");
      timer.setAttribute("aria-live", "off");
      timer.setAttribute("data-game-timer", "");
      section.appendChild(timer);
    }

    section.appendChild(renderCommunication(scenario));
    section.appendChild(makeElement("h2", "game-decision-heading", text("decide")));
    const answerButtons = makeElement("div", "game-answer-buttons");
    answerButtons.appendChild(createButton(text("scamChoice"), "answer-scam", "game-button game-button-scam"));
    answerButtons.appendChild(createButton(text("legitimateChoice"), "answer-legitimate", "game-button game-button-legitimate"));
    section.appendChild(answerButtons);
    section.appendChild(createButton(text("finishEarly"), "finish-game", "game-end-button"));
    root.replaceChildren(section);
  }

  function renderFeedback() {
    const game = state.game;
    const record = game.records[game.records.length - 1];
    const scenario = scenarioById(record.scenarioId);
    const section = makeElement("section", "game-feedback-view");
    const topbar = makeElement("div", "game-play-topbar");
    topbar.appendChild(makeElement("span", "game-round-label",
      text("question") + " " + (game.index + 1) + (game.endless ? "" : " " + text("of") + " " + game.targetLength)));
    topbar.appendChild(makeElement("span", "game-score-summary", text("currentScore") + ": " + game.score));
    section.appendChild(topbar);

    const feedback = makeElement("article", "game-feedback-card " + (record.correct ? "is-correct" : "is-incorrect"));
    feedback.setAttribute("role", "status");
    feedback.setAttribute("tabindex", "-1");
    feedback.appendChild(makeElement("p", "card-kicker", text("practiceBadge")));
    feedback.appendChild(makeElement("h2", "", record.timedOut ? text("timeUp") : text(record.correct ? "correct" : "incorrect")));
    const classification = makeElement("div", "game-classification");
    classification.appendChild(makeElement("span", "", text("chosen") + ": " + text(record.chosen ? record.chosen : "noAnswer")));
    classification.appendChild(makeElement("span", "", text("actual") + ": " + text(scenario.classification)));
    feedback.appendChild(classification);
    const points = makeElement("p", "game-points-earned",
      text("pointsEarned") + ": +" + record.points + " " + text("points"));
    if (record.streakBonus > 0) {
      points.appendChild(makeElement("span", "game-streak-bonus",
        " · " + text("streakBonus") + ": +" + record.streakBonus));
    }
    feedback.appendChild(points);

    const clueHeading = makeElement("h3", "", text(scenario.classification === "scam" ? "warningSigns" : "trustClues"));
    feedback.appendChild(clueHeading);
    const clues = scenario.classification === "scam" ? scenario.warningSigns : scenario.trustClues;
    const clueList = makeElement("ul", "game-clue-list");
    clues.forEach(function (clue) {
      clueList.appendChild(makeElement("li", "", clue));
    });
    feedback.appendChild(clueList);
    feedback.appendChild(makeElement("h3", "", text("explanation")));
    feedback.appendChild(makeElement("p", "game-feedback-copy", scenario.explanation));
    feedback.appendChild(makeElement("h3", "", text("safeAction")));
    feedback.appendChild(makeElement("p", "game-feedback-copy", scenario.safeAction));
    section.appendChild(feedback);

    const nextAction = game.endless || game.index + 1 < game.targetLength ? "next-question" : "show-results";
    const nextLabel = nextAction === "next-question" ? text("nextQuestion") : text("showResults");
    section.appendChild(createButton(nextLabel, nextAction, "game-button game-button-primary"));
    root.replaceChildren(section);
    const feedbackHeading = root.querySelector(".game-feedback-card h2");
    if (feedbackHeading) {
      feedbackHeading.setAttribute("tabindex", "-1");
      feedbackHeading.focus();
    }
  }

  function calculateResults() {
    const game = state.game;
    const correct = game.records.filter(function (record) {
      return record.correct;
    }).length;
    const attempted = game.records.length;
    const elapsedTotal = game.records.reduce(function (total, record) {
      return total + record.elapsedMs;
    }, 0);
    const categories = {};
    game.records.forEach(function (record) {
      categories[record.category] = categories[record.category] || { attempts: 0, correct: 0 };
      categories[record.category].attempts += 1;
      if (record.correct) {
        categories[record.category].correct += 1;
      }
    });
    const recommendedLessons = Array.from(new Set(game.records.filter(function (record) {
      return !record.correct;
    }).map(function (record) {
      return categoryLessons[record.category];
    }).filter(Boolean)));
    return {
      correct: correct,
      attempted: attempted,
      incorrect: attempted - correct,
      accuracy: attempted ? Math.round(correct / attempted * 100) : 0,
      averageSeconds: attempted ? elapsedTotal / attempted / 1000 : null,
      categories: categories,
      recommendedLessons: recommendedLessons
    };
  }

  function formatAverageTime(seconds) {
    return seconds === null ? text("notAvailable") : seconds.toFixed(1) + " " + text("seconds");
  }

  function renderResults() {
    const game = state.game;
    const results = calculateResults();
    const section = makeElement("section", "game-results");
    const hero = makeElement("div", "game-result-hero");
    hero.appendChild(makeElement("p", "card-kicker", text("practiceBadge")));
    hero.appendChild(makeElement("h2", "", text("resultsTitle")));
    hero.appendChild(makeElement("p", "game-result-lead", text("resultsLead")));
    const roundLength = game.endless ? text("endless") :
      game.targetLength + " " + text(game.targetLength === 1 ? "question" : "questions");
    const timerChoice = game.timed ? text("thirtySeconds") : text("noTimer");
    hero.appendChild(makeElement("p", "game-result-settings",
      text("resultsSettings") + ": " + text(game.difficulty) + " ×" + game.multiplier + " · " + roundLength + " · " + timerChoice));
    hero.appendChild(makeElement("div", "game-final-score"));
    hero.querySelector(".game-final-score").appendChild(makeElement("span", "", text("finalScore")));
    hero.querySelector(".game-final-score").appendChild(makeElement("strong", "", String(game.score)));
    hero.querySelector(".game-final-score").appendChild(makeElement("span", "", text("points")));
    section.appendChild(hero);

    const stats = makeElement("div", "game-result-stats");
    [
      [text("correctAnswers"), results.correct],
      [text("incorrectAnswers"), results.incorrect],
      [text("accuracy"), results.accuracy + "%"],
      [text("averageTime"), formatAverageTime(results.averageSeconds)],
      [text("bestStreak"), game.bestStreak]
    ].forEach(function (stat) {
      const card = makeElement("article", "game-result-stat");
      card.appendChild(makeElement("span", "", stat[0]));
      card.appendChild(makeElement("strong", "", String(stat[1])));
      stats.appendChild(card);
    });
    section.appendChild(stats);

    const categories = makeElement("section", "game-category-results");
    categories.appendChild(makeElement("h3", "", text("categoryResults")));
    const categoryList = makeElement("ul", "game-category-list");
    Object.keys(results.categories).forEach(function (category) {
      const result = results.categories[category];
      const item = makeElement("li", "");
      item.appendChild(makeElement("strong", "", categoryLabels[language][category]));
      item.appendChild(makeElement("span", "",
        result.correct + " " + text("categoryCorrect") + " / " + result.attempts + " " + text("attempts")));
      categoryList.appendChild(item);
    });
    categories.appendChild(categoryList);
    section.appendChild(categories);

    const recommendationSection = makeElement("section", "game-recommendations");
    recommendationSection.appendChild(makeElement("h3", "", text("recommendations")));
    if (results.recommendedLessons.length === 0) {
      recommendationSection.appendChild(makeElement("p", "", text("noRecommendations")));
    } else {
      const lessons = window.CheckItLessons[language];
      const recommendations = makeElement("div", "game-recommendation-list");
      results.recommendedLessons.forEach(function (lessonId) {
        const lesson = lessons.find(function (item) {
          return item.id === lessonId;
        });
        if (lesson) {
          const item = makeElement("article", "game-recommendation");
          item.appendChild(makeElement("strong", "", lesson.title));
          item.appendChild(createButton(text("recommendationButton"), "recommended-lesson", "game-button game-button-small", {
            "data-lesson-id": lesson.id
          }));
          recommendations.appendChild(item);
        }
      });
      recommendationSection.appendChild(recommendations);
    }
    section.appendChild(recommendationSection);
    const resultNote = game.records.length === 0 ? text("noAttemptResult") :
      (game.resultSaved ? text("savedResult") : text("saveFailedResult"));
    section.appendChild(makeElement("p", "game-test-footnote", resultNote));

    const actions = makeElement("div", "game-result-actions");
    actions.appendChild(createButton(text("playAgain"), "play-again", "game-button game-button-primary"));
    actions.appendChild(createButton(text("returnToSetup"), "return-to-setup", "game-button game-button-quiet"));
    section.appendChild(actions);
    root.replaceChildren(section);
    const heading = root.querySelector(".game-result-hero h2");
    heading.setAttribute("tabindex", "-1");
    heading.focus();
  }

  function render() {
    if (!root || !language) {
      return;
    }
    if (state.phase === "playing") {
      renderPlaying();
    } else if (state.phase === "feedback") {
      renderFeedback();
    } else if (state.phase === "results") {
      renderResults();
    } else {
      renderSetup();
    }
  }

  function stopTimer() {
    if (timerInterval !== null) {
      window.clearInterval(timerInterval);
      timerInterval = null;
    }
    if (state.game) {
      state.game.pausedAt = null;
      state.game.deadline = null;
    }
  }

  function updateTimer() {
    if (!state.game || state.phase !== "playing" || !state.game.timed) {
      return;
    }
    const remaining = getTimerRemaining();
    const display = root.querySelector("[data-game-timer]");
    if (display) {
      display.textContent = text("timeLeft") + ": 00:" + String(remaining).padStart(2, "0");
      display.classList.toggle("is-urgent", remaining <= 5);
    }
    if (remaining === 0) {
      recordAnswer(null, true);
    }
  }

  function startTimer() {
    if (!state.game || !state.game.timed || state.phase !== "playing" || state.game.pausedAt) {
      return;
    }
    updateTimer();
    if (state.phase === "playing") {
      timerInterval = window.setInterval(updateTimer, 250);
    }
  }

  function startQuestion() {
    const game = state.game;
    game.startedAt = Date.now();
    game.deadline = game.timed ? game.startedAt + timerDuration : null;
    game.pausedAt = null;
    state.phase = "playing";
    render();
    startTimer();
  }

  function startGame() {
    const availableScenarios = getScenarios(language).filter(function (scenario) {
      return scenario.difficulty === state.settings.difficulty;
    });
    if (availableScenarios.length === 0) {
      const status = document.getElementById("game-status");
      status.textContent = text("settingsError");
      status.hidden = false;
      return;
    }
    const endless = state.settings.length === "endless";
    const targetLength = endless ? null : Number(state.settings.length);
    const deck = endless ? buildBalancedCycle(availableScenarios, null, null) :
      buildGameDeck(availableScenarios, targetLength);
    state.game = {
      difficulty: state.settings.difficulty,
      multiplier: difficultyMultipliers[state.settings.difficulty],
      timed: state.settings.timer === "30",
      endless: endless,
      targetLength: targetLength,
      pool: availableScenarios.map(function (scenario) {
        return scenario.id;
      }),
      deck: deck,
      index: 0,
      startedAt: null,
      deadline: null,
      pausedAt: null,
      score: 0,
      streak: 0,
      bestStreak: 0,
      records: [],
      resultRecorded: false,
      resultSaved: false
    };
    startQuestion();
  }

  function recordAnswer(chosen, timedOut) {
    const game = state.game;
    if (!game || state.phase !== "playing") {
      return;
    }
    if (game.timed && !timedOut && Date.now() >= game.deadline) {
      recordAnswer(null, true);
      return;
    }
    stopTimer();
    const scenario = currentScenario();
    const correct = !timedOut && chosen === scenario.classification;
    const elapsedMs = game.timed ? Math.min(timerDuration, Math.max(0, Date.now() - game.startedAt)) :
      Math.max(0, Date.now() - game.startedAt);
    let points = 0;
    let streakBonus = 0;
    if (correct) {
      game.streak += 1;
      game.bestStreak = Math.max(game.bestStreak, game.streak);
      streakBonus = game.streak > 1 ? (game.streak - 1) * 25 : 0;
      points = Math.round(100 * game.multiplier) + streakBonus;
      game.score += points;
    } else {
      game.streak = 0;
    }
    game.records.push({
      scenarioId: scenario.id,
      category: scenario.category,
      classification: scenario.classification,
      chosen: chosen,
      correct: correct,
      timedOut: timedOut,
      points: points,
      streakBonus: streakBonus,
      elapsedMs: elapsedMs
    });
    state.phase = "feedback";
    render();
  }

  function appendNextEndlessCycle() {
    const game = state.game;
    const lastRecord = game.records[game.records.length - 1];
    const lastScenario = lastRecord && scenarioById(lastRecord.scenarioId);
    const nextCycle = buildBalancedCycle(
      game.pool.map(function (id) {
        return scenarioById(id);
      }),
      lastRecord ? lastRecord.scenarioId : null,
      lastScenario ? lastScenario.classification : null
    );
    game.deck.push.apply(game.deck, nextCycle);
  }

  function nextQuestion() {
    const game = state.game;
    if (game.endless && game.index + 1 >= game.deck.length) {
      appendNextEndlessCycle();
    }
    if (!game.endless && game.index + 1 >= game.targetLength) {
      state.phase = "results";
      persistGameResult();
      render();
      return;
    }
    game.index += 1;
    startQuestion();
  }

  function finishGame() {
    if (!state.game || state.phase === "results") {
      return;
    }
    stopTimer();
    state.phase = "results";
    persistGameResult();
    render();
  }

  function persistGameResult() {
    const game = state.game;
    if (!game || game.resultRecorded || game.records.length === 0) {
      return;
    }
    game.resultRecorded = true;
    game.resultSaved = window.CheckIt.progress.recordGameResult({
      difficulty: game.difficulty,
      score: game.score,
      bestStreak: game.bestStreak,
      answers: game.records
    });
  }

  function handleChange(event) {
    const select = event.target;
    if (!select.matches("[data-game-setting]")) {
      return;
    }
    if (select.id === "game-difficulty") {
      state.settings.difficulty = select.value;
    } else if (select.id === "game-length") {
      state.settings.length = select.value;
    } else if (select.id === "game-timer") {
      state.settings.timer = select.value;
    }
  }

  function handleClick(event) {
    const button = event.target.closest("[data-action]");
    if (!button || !root.contains(button)) {
      return;
    }
    const action = button.getAttribute("data-action");
    if (action === "start-game") {
      startGame();
    } else if (action === "answer-scam") {
      recordAnswer("scam", false);
    } else if (action === "answer-legitimate") {
      recordAnswer("legitimate", false);
    } else if (action === "next-question") {
      nextQuestion();
    } else if (action === "show-results") {
      state.phase = "results";
      persistGameResult();
      render();
    } else if (action === "finish-game") {
      finishGame();
    } else if (action === "play-again" || action === "return-to-setup") {
      stopTimer();
      state.game = null;
      state.phase = "setup";
      render();
    } else if (action === "recommended-lesson") {
      const lessonId = button.getAttribute("data-lesson-id");
      window.location.hash = "learn";
      window.CheckIt.learning.openLesson(lessonId);
    }
  }

  function pauseTimer() {
    const game = state.game;
    if (!game || state.phase !== "playing" || !game.timed || game.pausedAt) {
      return;
    }
    game.pausedAt = Date.now();
    if (timerInterval !== null) {
      window.clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function resumeTimer() {
    const game = state.game;
    if (!game || state.phase !== "playing" || !game.timed || !game.pausedAt) {
      return;
    }
    const pausedDuration = Date.now() - game.pausedAt;
    game.deadline += pausedDuration;
    game.startedAt += pausedDuration;
    game.pausedAt = null;
    startTimer();
  }

  function handleRouteChange() {
    if (window.location.hash.slice(1).toLowerCase() !== "game") {
      pauseTimer();
      return;
    }
    if (!document.hidden) {
      resumeTimer();
    }
  }

  function handleVisibilityChange() {
    if (document.hidden) {
      pauseTimer();
    } else if (window.location.hash.slice(1).toLowerCase() === "game") {
      resumeTimer();
    }
  }

  function handleLanguageChange(event) {
    language = event.detail.language;
    render();
  }

  function init() {
    root = document.getElementById("game-app");
    if (!root) {
      throw new Error("Game Mode needs the #game-app element.");
    }
    validateScenarios();
    language = window.CheckIt.language.getCurrentLanguage();
    state = {
      phase: "setup",
      settings: {
        difficulty: "easy",
        length: "5",
        timer: "off"
      },
      game: null
    };
    root.addEventListener("click", handleClick);
    root.addEventListener("change", handleChange);
    document.addEventListener("checkit:languagechange", handleLanguageChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("hashchange", handleRouteChange);
    render();
  }

  window.CheckIt = window.CheckIt || {};
  window.CheckIt.game = {
    init: init,
    getCategoryLabel: function (category) {
      return categoryLabels[language][category];
    }
  };
})();
