(function () {
  "use strict";

  const storageKey = "check-it-b4-you-click-it-progress";
  const gameHistoryLimit = 20;
  const activityHistoryLimit = 30;
  const activityDateLimit = 366;
  const totalKeys = [
    "gamesPlayed",
    "scenariosAttempted",
    "correctAnswers",
    "incorrectAnswers",
    "highestScore",
    "bestStreak",
    "longestActivityStreak",
    "scamsSpotted",
    "perfectRounds",
    "expertRounds"
  ];
  const lessonActivityTypes = ["lesson-section", "lesson-answer", "lesson-completed"];
  const ui = {
    en: {
      lessonsCompleted: "Lessons completed",
      gamesPlayed: "Games played",
      highestScore: "Highest score",
      overallAccuracy: "Overall accuracy",
      scenariosAttempted: "Scenarios attempted",
      correctAnswers: "Correct answers",
      incorrectAnswers: "Incorrect answers",
      bestStreak: "Best streak",
      dailyStreak: "Learning streak",
      day: "day",
      days: "days",
      lessonHeading: "Your lessons",
      completed: "Complete",
      inProgress: "In progress",
      notStarted: "Not started",
      achievements: "Achievements",
      unlocked: "Unlocked",
      locked: "Still to earn",
      progress: "Progress",
      categories: "Your results by topic",
      categoryAttempts: "attempts",
      categoryCorrect: "correct",
      noCategories: "Play a round to see which topics are feeling familiar.",
      recentActivity: "Recent activity",
      noActivity: "Your game rounds and lesson progress will show here as you go.",
      gameActivity: "Finished a game round",
      lessonSectionActivity: "Worked through a lesson",
      lessonAnswerActivity: "Checked a lesson answer",
      lessonCompletedActivity: "Completed a lesson",
      score: "Score",
      reset: "Reset my progress",
      confirmReset: "Clear all saved lessons, games, answers, and achievements from this browser? This cannot be undone.",
      resetDone: "Your saved progress has been cleared.",
      resetFailed: "Progress was cleared for this session, but browser storage could not be fully reset.",
      storageFailure: "Browser storage is unavailable. Your recent progress may not be saved.",
      dataFailure: "Saved progress could not be read. You can reset it to start fresh.",
      lessonFirstTitle: "First Lesson",
      lessonFirstDescription: "Complete any learning lesson.",
      gameFirstTitle: "First Game",
      gameFirstDescription: "Finish a game round with at least one answer.",
      scamSpotterTitle: "Scam Spotter",
      scamSpotterDescription: "Correctly identify 10 scam messages.",
      perfectRoundTitle: "Perfect Round",
      perfectRoundDescription: "Get every answer right in a round of at least five messages.",
      fiveDayTitle: "Five-Day Learning Streak",
      fiveDayDescription: "Make progress on five days in a row.",
      hundredScenariosTitle: "100 Scenarios",
      hundredScenariosDescription: "Answer 100 game scenarios.",
      expertTitle: "Expert Detective",
      expertDescription: "Score at least 80% in a Hard round of 10 or more questions.",
      easy: "Easy",
      medium: "Medium",
      hard: "Hard"
    },
    hi: {
      lessonsCompleted: "पूरे हुए पाठ",
      gamesPlayed: "खेले गए गेम",
      highestScore: "सबसे बड़ा स्कोर",
      overallAccuracy: "कुल सटीकता",
      scenariosAttempted: "हल किए सवाल",
      correctAnswers: "सही जवाब",
      incorrectAnswers: "गलत जवाब",
      bestStreak: "सबसे लंबी सही लड़ी",
      dailyStreak: "सीखने की लगातार लड़ी",
      day: "दिन",
      days: "दिन",
      lessonHeading: "आपके पाठ",
      completed: "पूरा",
      inProgress: "जारी है",
      notStarted: "शुरू नहीं",
      achievements: "उपलब्धियाँ",
      unlocked: "मिल गई",
      locked: "अभी बाकी",
      progress: "प्रगति",
      categories: "विषय के अनुसार नतीजे",
      categoryAttempts: "सवाल",
      categoryCorrect: "सही",
      noCategories: "कौन-से विषय समझ में आ रहे हैं, यह देखने के लिए एक राउंड खेलें।",
      recentActivity: "हाल की गतिविधि",
      noActivity: "आपके गेम और पाठों की प्रगति यहाँ दिखेगी।",
      gameActivity: "गेम राउंड पूरा किया",
      lessonSectionActivity: "पाठ पढ़ा",
      lessonAnswerActivity: "पाठ का जवाब जाँचा",
      lessonCompletedActivity: "पाठ पूरा किया",
      score: "स्कोर",
      reset: "मेरी प्रगति मिटाएँ",
      confirmReset: "क्या इस ब्राउज़र से सहेजे गए पाठ, गेम, जवाब और उपलब्धियाँ मिटाएँ? इसे वापस नहीं किया जा सकता।",
      resetDone: "आपकी सहेजी हुई प्रगति मिटा दी गई है।",
      resetFailed: "इस सेशन की प्रगति मिट गई, लेकिन ब्राउज़र स्टोरेज पूरी तरह साफ़ नहीं हो सका।",
      storageFailure: "ब्राउज़र स्टोरेज उपलब्ध नहीं है। आपकी हाल की प्रगति सहेजी नहीं जा सकती।",
      dataFailure: "पुरानी प्रगति पढ़ी नहीं जा सकी। नई शुरुआत के लिए इसे मिटा सकते हैं।",
      lessonFirstTitle: "पहला पाठ",
      lessonFirstDescription: "कोई भी सीखने वाला पाठ पूरा करें।",
      gameFirstTitle: "पहला गेम",
      gameFirstDescription: "कम-से-कम एक जवाब देकर गेम राउंड पूरा करें।",
      scamSpotterTitle: "धोखाधड़ी पहचानने वाले",
      scamSpotterDescription: "धोखाधड़ी वाले 10 संदेश सही पहचानें।",
      perfectRoundTitle: "परफ़ेक्ट राउंड",
      perfectRoundDescription: "कम-से-कम पाँच संदेशों के राउंड में हर जवाब सही दें।",
      fiveDayTitle: "पाँच दिन की सीखने की लड़ी",
      fiveDayDescription: "लगातार पाँच दिनों तक कुछ सीखें या अभ्यास करें।",
      hundredScenariosTitle: "100 उदाहरण",
      hundredScenariosDescription: "गेम में 100 सवालों के जवाब दें।",
      expertTitle: "एक्सपर्ट जासूस",
      expertDescription: "कठिनाई के कठिन स्तर पर 10 या अधिक सवालों में कम-से-कम 80% सही पाएँ।",
      easy: "आसान",
      medium: "मध्यम",
      hard: "कठिन"
    }
  };

  let language;
  let root;
  let statusElement;
  let state;
  let storageError = null;
  let statusMessage = null;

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

  function defaultState() {
    return {
      version: 1,
      totals: {
        gamesPlayed: 0,
        scenariosAttempted: 0,
        correctAnswers: 0,
        incorrectAnswers: 0,
        highestScore: 0,
        bestStreak: 0,
        longestActivityStreak: 0,
        scamsSpotted: 0,
        perfectRounds: 0,
        expertRounds: 0
      },
      categories: {},
      games: [],
      activityDates: [],
      activities: []
    };
  }

  function isPlainObject(value) {
    return Boolean(value) && typeof value === "object" && !Array.isArray(value);
  }

  function isCount(value) {
    return Number.isInteger(value) && value >= 0;
  }

  function isTimestamp(value) {
    return Number.isFinite(value) && Number.isFinite(new Date(value).getTime());
  }

  function isDateKey(value) {
    return typeof value === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(value) &&
      Number.isFinite(Date.parse(value)) &&
      new Date(value).toISOString().slice(0, 10) === value;
  }

  function isKnownCategory(category) {
    return window.CheckItScenarios.en.some(function (scenario) {
      return scenario.category === category;
    });
  }

  function isKnownLesson(lessonId) {
    return window.CheckItLessons.en.some(function (lesson) {
      return lesson.id === lessonId;
    });
  }

  function isValidAnswer(answer) {
    if (!isPlainObject(answer) ||
        typeof answer.scenarioId !== "string" ||
        !isKnownCategory(answer.category) ||
        ["scam", "legitimate"].indexOf(answer.classification) === -1 ||
        (answer.chosen !== null && ["scam", "legitimate"].indexOf(answer.chosen) === -1) ||
        typeof answer.correct !== "boolean" ||
        typeof answer.timedOut !== "boolean" ||
        !isCount(answer.points) ||
        !isCount(answer.elapsedMs)) {
      return false;
    }
    const scenario = window.CheckItScenarios.en.find(function (item) {
      return item.id === answer.scenarioId;
    });
    return Boolean(scenario && scenario.category === answer.category &&
      scenario.classification === answer.classification);
  }

  function isValidGame(game) {
    return isPlainObject(game) &&
      isTimestamp(game.playedAt) &&
      ["easy", "medium", "hard"].indexOf(game.difficulty) !== -1 &&
      isCount(game.score) &&
      isCount(game.bestStreak) &&
      isCount(game.attempts) &&
      isCount(game.correct) &&
      isCount(game.incorrect) &&
      isCount(game.accuracy) &&
      game.correct + game.incorrect === game.attempts &&
      game.accuracy === (game.attempts ? Math.round(game.correct / game.attempts * 100) : 0) &&
      Array.isArray(game.answers) &&
      game.answers.length === game.attempts &&
      game.answers.every(isValidAnswer);
  }

  function isValidActivity(activity) {
    if (!isPlainObject(activity) || !isTimestamp(activity.timestamp)) {
      return false;
    }
    if (activity.type === "game") {
      return ["easy", "medium", "hard"].indexOf(activity.difficulty) !== -1 &&
        isCount(activity.score) && isCount(activity.attempts) && isCount(activity.correct);
    }
    return lessonActivityTypes.indexOf(activity.type) !== -1 && isKnownLesson(activity.lessonId);
  }

  function isValidSavedState(saved) {
    if (!isPlainObject(saved) || saved.version !== 1 || !isPlainObject(saved.totals) ||
        !isPlainObject(saved.categories) || !Array.isArray(saved.games) ||
        !Array.isArray(saved.activityDates) || !Array.isArray(saved.activities)) {
      return false;
    }
    if (!totalKeys.every(function (key) {
      return isCount(saved.totals[key]);
    })) {
      return false;
    }
    const categoriesValid = Object.keys(saved.categories).every(function (category) {
      const stats = saved.categories[category];
      return isKnownCategory(category) && isPlainObject(stats) &&
        isCount(stats.attempts) && isCount(stats.correct) && stats.correct <= stats.attempts;
    });
    const datesValid = saved.activityDates.every(function (date) {
      return isDateKey(date);
    });
    return categoriesValid &&
      datesValid &&
      saved.games.every(isValidGame) &&
      saved.activities.every(isValidActivity);
  }

  function readState() {
    let raw;
    try {
      raw = window.localStorage.getItem(storageKey);
    } catch (error) {
      storageError = "storage";
      return defaultState();
    }
    if (!raw) {
      return defaultState();
    }

    let saved;
    try {
      saved = JSON.parse(raw);
    } catch (error) {
      storageError = "data";
      return defaultState();
    }
    if (!isValidSavedState(saved)) {
      storageError = "data";
      return defaultState();
    }

    return saved;
  }

  function saveState() {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(state));
      storageError = null;
      return true;
    } catch (error) {
      storageError = "storage";
      return false;
    }
  }

  function localDateKey(timestamp) {
    const date = new Date(timestamp);
    return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" +
      String(date.getDate()).padStart(2, "0");
  }

  function longestActivityStreak() {
    let longest = 0;
    let current = 0;
    let previousDay = null;
    state.activityDates.forEach(function (date) {
      const parts = date.split("-").map(Number);
      const day = Date.UTC(parts[0], parts[1] - 1, parts[2]) / 86400000;
      current = day === previousDay + 1 ? current + 1 : 1;
      longest = Math.max(longest, current);
      previousDay = day;
    });
    return longest;
  }

  function addActivityDate(timestamp) {
    const date = localDateKey(timestamp);
    if (state.activityDates.indexOf(date) === -1) {
      state.activityDates.push(date);
      state.activityDates.sort();
      state.activityDates = state.activityDates.slice(-activityDateLimit);
    }
    state.totals.longestActivityStreak = Math.max(
      state.totals.longestActivityStreak,
      longestActivityStreak()
    );
  }

  function addActivity(activity) {
    state.activities.unshift(activity);
    state.activities = state.activities.slice(0, activityHistoryLimit);
  }

  function emitProgressChange() {
    document.dispatchEvent(new CustomEvent("checkit:progresschange"));
  }

  function recordLearningActivity(type, details) {
    if (lessonActivityTypes.indexOf(type) === -1 ||
        !details || !isKnownLesson(details.lessonId)) {
      throw new TypeError("Invalid lesson activity.");
    }
    const timestamp = Date.now();
    addActivityDate(timestamp);
    addActivity({
      type: type,
      timestamp: timestamp,
      lessonId: details.lessonId
    });
    const saved = saveState();
    statusMessage = null;
    emitProgressChange();
    return saved;
  }

  function recordGameResult(result) {
    if (!isPlainObject(result) || ["easy", "medium", "hard"].indexOf(result.difficulty) === -1 ||
        !isCount(result.score) || !isCount(result.bestStreak) ||
        !Array.isArray(result.answers) || result.answers.length === 0 ||
        !result.answers.every(isValidAnswer)) {
      throw new TypeError("Invalid game result.");
    }

    const attempts = result.answers.length;
    const correct = result.answers.filter(function (answer) {
      return answer.correct;
    }).length;
    const incorrect = attempts - correct;
    const accuracy = Math.round(correct / attempts * 100);
    const timestamp = Date.now();
    const game = {
      playedAt: timestamp,
      difficulty: result.difficulty,
      score: result.score,
      bestStreak: result.bestStreak,
      attempts: attempts,
      correct: correct,
      incorrect: incorrect,
      accuracy: accuracy,
      answers: result.answers.map(function (answer) {
        return {
          scenarioId: answer.scenarioId,
          category: answer.category,
          classification: answer.classification,
          chosen: answer.chosen,
          correct: answer.correct,
          timedOut: answer.timedOut,
          points: answer.points,
          elapsedMs: answer.elapsedMs
        };
      })
    };

    state.totals.gamesPlayed += 1;
    state.totals.scenariosAttempted += attempts;
    state.totals.correctAnswers += correct;
    state.totals.incorrectAnswers += incorrect;
    state.totals.highestScore = Math.max(state.totals.highestScore, result.score);
    state.totals.bestStreak = Math.max(state.totals.bestStreak, result.bestStreak);
    state.totals.scamsSpotted += result.answers.filter(function (answer) {
      return answer.classification === "scam" && answer.correct;
    }).length;
    if (attempts >= 5 && correct === attempts) {
      state.totals.perfectRounds += 1;
    }
    if (result.difficulty === "hard" && attempts >= 10 && accuracy >= 80) {
      state.totals.expertRounds += 1;
    }
    result.answers.forEach(function (answer) {
      state.categories[answer.category] = state.categories[answer.category] || { attempts: 0, correct: 0 };
      state.categories[answer.category].attempts += 1;
      if (answer.correct) {
        state.categories[answer.category].correct += 1;
      }
    });

    state.games.unshift(game);
    state.games = state.games.slice(0, gameHistoryLimit);
    addActivityDate(timestamp);
    addActivity({
      type: "game",
      timestamp: timestamp,
      difficulty: result.difficulty,
      score: result.score,
      attempts: attempts,
      correct: correct
    });
    statusMessage = null;
    const saved = saveState();
    emitProgressChange();
    return saved;
  }

  function formatNumber(value) {
    return new Intl.NumberFormat(language === "hi" ? "hi-IN" : "en-IN").format(value);
  }

  function formatDate(timestamp) {
    return new Intl.DateTimeFormat(language === "hi" ? "hi-IN" : "en-IN", {
      day: "numeric",
      month: "short"
    }).format(new Date(timestamp));
  }

  function dailyStreak() {
    const dates = new Set(state.activityDates);
    const today = new Date();
    const todayKey = localDateKey(today.getTime());
    const yesterday = new Date(today.getTime());
    yesterday.setDate(yesterday.getDate() - 1);
    let offset = dates.has(todayKey) ? 0 : (dates.has(localDateKey(yesterday.getTime())) ? 1 : -1);
    if (offset === -1) {
      return 0;
    }

    let streak = 0;
    const date = new Date(today.getTime());
    date.setDate(date.getDate() - offset);
    while (dates.has(localDateKey(date.getTime()))) {
      streak += 1;
      date.setDate(date.getDate() - 1);
    }
    return streak;
  }

  function createStatCard(label, value, className) {
    const card = makeElement("article", "progress-stat-card " + (className || ""));
    card.appendChild(makeElement("span", "progress-stat-label", label));
    card.appendChild(makeElement("strong", "progress-stat-value", value));
    return card;
  }

  function renderLessonProgress(learning, lessons) {
    const completed = new Set(learning.completed);
    const inProgress = new Set(learning.inProgress);
    const section = makeElement("section", "progress-panel");
    section.appendChild(makeElement("h2", "", text("lessonHeading")));
    const list = makeElement("ul", "progress-lesson-list");
    lessons.forEach(function (lesson) {
      const isComplete = completed.has(lesson.id);
      const isInProgress = inProgress.has(lesson.id);
      const item = makeElement("li", "progress-lesson-item" + (isComplete ? " is-complete" : ""));
      item.appendChild(makeElement("span", "progress-lesson-title", lesson.title));
      item.appendChild(makeElement("span", "progress-lesson-status",
        text(isComplete ? "completed" : (isInProgress ? "inProgress" : "notStarted"))));
      list.appendChild(item);
    });
    section.appendChild(list);
    return section;
  }

  function addMeter(parent, value, max, label) {
    const meter = makeElement("div", "progress-meter");
    meter.setAttribute("role", "progressbar");
    meter.setAttribute("aria-label", label);
    meter.setAttribute("aria-valuemin", "0");
    meter.setAttribute("aria-valuemax", String(max));
    meter.setAttribute("aria-valuenow", String(value));
    const fill = makeElement("span", "progress-meter-fill");
    fill.style.width = (max ? Math.min(value / max * 100, 100) : 0) + "%";
    meter.appendChild(fill);
    parent.appendChild(meter);
  }

  function renderLessonSummary(learning, lessons) {
    const completed = learning.completed.length;
    const summary = makeElement("section", "progress-lesson-summary");
    const copy = makeElement("div", "progress-lesson-summary-copy");
    copy.appendChild(makeElement("span", "progress-summary-kicker", text("lessonsCompleted")));
    copy.appendChild(makeElement("strong", "progress-summary-count", completed + " / " + lessons.length));
    summary.appendChild(copy);
    addMeter(summary, completed, lessons.length, text("lessonsCompleted"));
    return summary;
  }

  function renderAchievements(learning, streak) {
    const totals = state.totals;
    const items = [
      { title: "lessonFirstTitle", description: "lessonFirstDescription", current: learning.completed.length, target: 1 },
      { title: "gameFirstTitle", description: "gameFirstDescription", current: totals.gamesPlayed, target: 1 },
      { title: "scamSpotterTitle", description: "scamSpotterDescription", current: totals.scamsSpotted, target: 10 },
      { title: "perfectRoundTitle", description: "perfectRoundDescription", current: totals.perfectRounds, target: 1 },
      { title: "fiveDayTitle", description: "fiveDayDescription", current: totals.longestActivityStreak, target: 5 },
      { title: "hundredScenariosTitle", description: "hundredScenariosDescription", current: totals.scenariosAttempted, target: 100 },
      { title: "expertTitle", description: "expertDescription", current: totals.expertRounds, target: 1 }
    ];
    const section = makeElement("section", "progress-panel");
    section.appendChild(makeElement("h2", "", text("achievements")));
    const grid = makeElement("div", "progress-achievement-grid");
    items.forEach(function (item) {
      const unlocked = item.current >= item.target;
      const card = makeElement("article", "progress-achievement" + (unlocked ? " is-unlocked" : " is-locked"));
      const top = makeElement("div", "progress-achievement-top");
      top.appendChild(makeElement("span", "progress-achievement-mark", unlocked ? "★" : "☆"));
      top.appendChild(makeElement("span", "progress-achievement-status", text(unlocked ? "unlocked" : "locked")));
      card.appendChild(top);
      card.appendChild(makeElement("h3", "", text(item.title)));
      card.appendChild(makeElement("p", "", text(item.description)));
      card.appendChild(makeElement("span", "progress-achievement-progress",
        text("progress") + ": " + formatNumber(Math.min(item.current, item.target)) + " / " + formatNumber(item.target)));
      addMeter(card, Math.min(item.current, item.target), item.target, text(item.title));
      grid.appendChild(card);
    });
    section.appendChild(grid);
    return section;
  }

  function renderCategories() {
    const section = makeElement("section", "progress-panel");
    section.appendChild(makeElement("h2", "", text("categories")));
    const categories = Object.keys(state.categories).sort(function (left, right) {
      return state.categories[right].attempts - state.categories[left].attempts;
    });
    if (categories.length === 0) {
      section.appendChild(makeElement("p", "progress-empty", text("noCategories")));
      return section;
    }

    const list = makeElement("ul", "progress-category-list");
    categories.forEach(function (category) {
      const result = state.categories[category];
      const item = makeElement("li", "progress-category-item");
      const heading = makeElement("div", "progress-category-heading");
      heading.appendChild(makeElement("strong", "", window.CheckIt.game.getCategoryLabel(category)));
      heading.appendChild(makeElement("span", "",
        formatNumber(result.correct) + " " + text("categoryCorrect") + " / " +
        formatNumber(result.attempts) + " " + text("categoryAttempts")));
      item.appendChild(heading);
      addMeter(item, result.correct, result.attempts, window.CheckIt.game.getCategoryLabel(category));
      list.appendChild(item);
    });
    section.appendChild(list);
    return section;
  }

  function lessonTitle(lessonId) {
    const lesson = window.CheckItLessons[language].find(function (item) {
      return item.id === lessonId;
    });
    return lesson ? lesson.title : lessonId;
  }

  function renderActivity() {
    const section = makeElement("section", "progress-panel");
    section.appendChild(makeElement("h2", "", text("recentActivity")));
    if (state.activities.length === 0) {
      section.appendChild(makeElement("p", "progress-empty", text("noActivity")));
      return section;
    }
    const list = makeElement("ol", "progress-activity-list");
    state.activities.slice(0, 12).forEach(function (activity) {
      const item = makeElement("li", "progress-activity-item");
      const title = makeElement("strong", "", "");
      let detail = "";
      if (activity.type === "game") {
        title.textContent = text("gameActivity") + " · " + text(activity.difficulty) + " · " +
          text("score") + " " + formatNumber(activity.score);
        detail = formatNumber(activity.correct) + " / " + formatNumber(activity.attempts) + " " + text("categoryAttempts");
      } else {
        const activityKey = activity.type === "lesson-section" ? "lessonSectionActivity" :
          (activity.type === "lesson-answer" ? "lessonAnswerActivity" : "lessonCompletedActivity");
        title.textContent = text(activityKey) + " · " + lessonTitle(activity.lessonId);
      }
      item.appendChild(title);
      if (detail) {
        item.appendChild(makeElement("span", "progress-activity-detail", detail));
      }
      const time = makeElement("time", "progress-activity-date", formatDate(activity.timestamp));
      time.dateTime = new Date(activity.timestamp).toISOString();
      item.appendChild(time);
      list.appendChild(item);
    });
    section.appendChild(list);
    return section;
  }

  function setStatus(learning) {
    if (!statusElement) {
      return;
    }
    if (storageError || learning.storageError) {
      const hasDataError = storageError === "data" || learning.storageError === "data";
      statusElement.textContent = text(hasDataError ? "dataFailure" : "storageFailure");
      statusElement.hidden = false;
    } else if (statusMessage) {
      statusElement.textContent = text(statusMessage);
      statusElement.hidden = false;
    } else {
      statusElement.textContent = "";
      statusElement.hidden = true;
    }
  }

  function render() {
    if (!root || !state || !language) {
      return;
    }
    const learning = window.CheckIt.learning.getProgress();
    const lessons = window.CheckItLessons[language];
    const attempts = state.totals.scenariosAttempted;
    const accuracy = attempts ? Math.round(state.totals.correctAnswers / attempts * 100) + "%" : "—";
    const streak = dailyStreak();
    const dashboard = makeElement("div", "progress-dashboard");
    dashboard.appendChild(renderLessonSummary(learning, lessons));

    const stats = makeElement("div", "progress-stat-grid");
    [
      [text("lessonsCompleted"), learning.completed.length + " / " + lessons.length],
      [text("gamesPlayed"), formatNumber(state.totals.gamesPlayed)],
      [text("highestScore"), formatNumber(state.totals.highestScore)],
      [text("overallAccuracy"), accuracy],
      [text("scenariosAttempted"), formatNumber(attempts)],
      [text("correctAnswers"), formatNumber(state.totals.correctAnswers)],
      [text("incorrectAnswers"), formatNumber(state.totals.incorrectAnswers)],
      [text("bestStreak"), formatNumber(state.totals.bestStreak)],
      [text("dailyStreak"), formatNumber(streak) + " " + text(streak === 1 ? "day" : "days")]
    ].forEach(function (stat, index) {
      stats.appendChild(createStatCard(stat[0], stat[1], "progress-stat-" + (index % 4)));
    });
    dashboard.appendChild(stats);
    dashboard.appendChild(renderLessonProgress(learning, lessons));
    dashboard.appendChild(renderAchievements(learning, streak));
    dashboard.appendChild(renderCategories());
    dashboard.appendChild(renderActivity());
    const actions = makeElement("div", "progress-actions");
    const resetButton = makeElement("button", "progress-reset-button", text("reset"));
    resetButton.type = "button";
    resetButton.setAttribute("data-action", "reset-progress");
    actions.appendChild(resetButton);
    dashboard.appendChild(actions);
    root.replaceChildren(dashboard);
    setStatus(learning);
  }

  function resetProgress() {
    if (!window.confirm(text("confirmReset"))) {
      return;
    }
    state = defaultState();
    let progressRemoved = true;
    try {
      window.localStorage.removeItem(storageKey);
      storageError = null;
    } catch (error) {
      progressRemoved = false;
      storageError = "storage";
    }
    const learningRemoved = window.CheckIt.learning.resetProgress();
    statusMessage = progressRemoved && learningRemoved ? "resetDone" : "resetFailed";
    render();
    emitProgressChange();
  }

  function handleClick(event) {
    const button = event.target.closest('[data-action="reset-progress"]');
    if (button && root.contains(button)) {
      resetProgress();
    }
  }

  function handleLanguageChange(event) {
    language = event.detail.language;
    render();
  }

  function handleProgressChange() {
    if (window.location.hash.slice(1).toLowerCase() === "progress") {
      render();
    }
  }

  function handleRouteChange() {
    if (window.location.hash.slice(1).toLowerCase() === "progress") {
      render();
    }
  }

  function init() {
    root = document.getElementById("progress-app");
    statusElement = document.getElementById("progress-status");
    if (!root || !statusElement) {
      throw new Error("Progress Dashboard needs #progress-app and #progress-status elements.");
    }
    language = window.CheckIt.language.getCurrentLanguage();
    state = readState();
    root.addEventListener("click", handleClick);
    document.addEventListener("checkit:languagechange", handleLanguageChange);
    document.addEventListener("checkit:progresschange", handleProgressChange);
    window.addEventListener("hashchange", handleRouteChange);
    render();
  }

  window.CheckIt = window.CheckIt || {};
  window.CheckIt.progress = {
    init: init,
    recordLearningActivity: recordLearningActivity,
    recordGameResult: recordGameResult
  };
})();
