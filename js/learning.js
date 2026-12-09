(function () {
  "use strict";

  const storageKey = "check-it-b4-you-click-it-learning-progress";
  const sectionIds = ["intro", "explained", "how", "example", "warningSigns", "scammerWants", "identify", "safeAction", "practice"];
  const contentSectionIds = sectionIds.slice(0, -1);
  const sectionLabels = {
    en: ["Introduction", "The simple version", "How it works", "A made-up example", "Warning signs", "What they want", "How to check", "A safer move", "Quick practice"],
    hi: ["परिचय", "आसान भाषा में", "यह कैसे होता है", "एक काल्पनिक उदाहरण", "चेतावनी के संकेत", "धोखेबाज़ क्या चाहता है", "कैसे जाँचें", "सुरक्षित कदम", "छोटा अभ्यास"]
  };
  const ui = {
    en: {
      listEyebrow: "YOUR LEARNING TRAIL",
      listTitle: "Pick a little lesson.",
      listDescription: "Twelve short stops, practical tips, and quick questions. Go at your own pace.",
      progress: "Your progress",
      completedCount: "lessons finished",
      lessonShelf: "THE WHOLE COLLECTION",
      resumeTitle: "Ready to pick up where you left off?",
      resume: "Continue lesson",
      lessonNumber: "Lesson",
      duration: "min",
      start: "Start lesson",
      review: "Review lesson",
      inProgress: "In progress",
      completed: "Done!",
      notStarted: "Ready when you are",
      backToLessons: "← All lessons",
      sectionNavigation: "Lesson sections",
      step: "Step",
      of: "of",
      previousSection: "← Previous section",
      nextSection: "Next section →",
      previousLesson: "← Previous lesson",
      nextLesson: "Next lesson →",
      question: "Question",
      checkAnswer: "Check my answer",
      chooseAnswer: "Pick an answer first, then check it.",
      correct: "You got it!",
      tryAgain: "Not quite—here's the clue.",
      correctAnswer: "A safer answer",
      completeLesson: "Mark lesson complete",
      answerAll: "Answer each question to finish this lesson.",
      completedLesson: "Lesson complete!",
      completedDescription: "Nice work. Those careful checks are a useful habit.",
      continueNext: "Keep going",
      backToTrail: "Back to all lessons",
      errorStorage: "Your lesson progress could not be saved in this browser. You can keep learning on this page, but it may not be here next time.",
      errorData: "Lesson progress could not be read, so this session is starting fresh. Your new progress can still be saved.",
      progressLabel: "Lesson completion",
      questionGroup: "Answer choices"
    },
    hi: {
      listEyebrow: "आपकी सीखने की राह",
      listTitle: "अपना छोटा-सा पाठ चुनें।",
      listDescription: "बारह छोटे पड़ाव, काम की सलाह और झटपट सवाल। अपनी गति से सीखें।",
      progress: "आपकी प्रगति",
      completedCount: "पाठ पूरे हुए",
      lessonShelf: "सभी बारह पाठ",
      resumeTitle: "जहाँ छोड़ा था, वहीं से आगे बढ़ें?",
      resume: "पाठ जारी रखें",
      lessonNumber: "पाठ",
      duration: "मिनट",
      start: "पाठ शुरू करें",
      review: "पाठ दोहराएँ",
      inProgress: "जारी है",
      completed: "पूरा!",
      notStarted: "जब चाहें शुरू करें",
      backToLessons: "← सभी पाठ",
      sectionNavigation: "पाठ के भाग",
      step: "भाग",
      of: "में से",
      previousSection: "← पिछला भाग",
      nextSection: "अगला भाग →",
      previousLesson: "← पिछला पाठ",
      nextLesson: "अगला पाठ →",
      question: "सवाल",
      checkAnswer: "अपना जवाब जाँचें",
      chooseAnswer: "पहले एक जवाब चुनें, फिर जाँचें।",
      correct: "बिल्कुल सही!",
      tryAgain: "इस बार नहीं—यह रहा एक संकेत।",
      correctAnswer: "सुरक्षित जवाब",
      completeLesson: "पाठ पूरा करें",
      answerAll: "पाठ पूरा करने के लिए हर सवाल का जवाब दें।",
      completedLesson: "पाठ पूरा हुआ!",
      completedDescription: "बहुत बढ़िया। सोच-समझकर जाँचना काम की आदत है।",
      continueNext: "आगे बढ़ें",
      backToTrail: "सभी पाठों पर लौटें",
      errorStorage: "इस ब्राउज़र में पाठ की प्रगति सहेजी नहीं जा सकी। इस पेज पर सीखना जारी रख सकते हैं, लेकिन अगली बार प्रगति शायद न मिले।",
      errorData: "पाठ की पुरानी प्रगति पढ़ी नहीं जा सकी, इसलिए इस बार शुरुआत से शुरू कर रहे हैं। नई प्रगति फिर भी सहेजी जा सकती है।",
      progressLabel: "पूरे हुए पाठ",
      questionGroup: "जवाब के विकल्प"
    }
  };
  let language;
  let root;
  let state;
  let storageError = null;
  let invalidQuestionId = null;

  function makeElement(tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) {
      element.className = className;
    }
    if (text !== undefined) {
      element.textContent = text;
    }
    return element;
  }

  function text(key) {
    return ui[language][key];
  }

  function getLessons(selectedLanguage) {
    return window.CheckItLessons[selectedLanguage];
  }

  function validateLessons() {
    const english = getLessons("en");
    const hindi = getLessons("hi");
    if (!Array.isArray(english) || !Array.isArray(hindi) || english.length !== 12 || hindi.length !== 12) {
      throw new Error("Learn Mode requires exactly 12 lessons in both languages.");
    }

    english.forEach(function (lesson, index) {
      const translated = hindi[index];
      if (!lesson.id || lesson.id !== translated.id || !lesson.title || !translated.title) {
        throw new Error("English and Hindi lesson IDs must match at position " + index + ".");
      }

      contentSectionIds.forEach(function (sectionId) {
        if (!lesson.content[sectionId] || !translated.content[sectionId]) {
          throw new Error("Lesson " + lesson.id + " is missing the " + sectionId + " section.");
        }
      });

      if (!Array.isArray(lesson.questions) || !Array.isArray(translated.questions) ||
          lesson.questions.length !== translated.questions.length) {
        throw new Error("English and Hindi question counts must match for " + lesson.id + ".");
      }
      [lesson, translated].forEach(function (localizedLesson) {
        if (!Array.isArray(localizedLesson.questions) || localizedLesson.questions.length < 2) {
          throw new Error("Lesson " + lesson.id + " needs at least two practice questions.");
        }
        localizedLesson.questions.forEach(function (question) {
          if (!question.id || !question.prompt || !Array.isArray(question.options) ||
              question.options.length < 2 || question.correctIndex < 0 ||
              question.correctIndex >= question.options.length || !question.explanation) {
            throw new Error("Lesson " + lesson.id + " contains an invalid practice question.");
          }
        });
      });
      lesson.questions.forEach(function (question, questionIndex) {
        const translatedQuestion = translated.questions[questionIndex];
        if (question.id !== translatedQuestion.id || question.options.length !== translatedQuestion.options.length ||
            question.correctIndex !== translatedQuestion.correctIndex) {
          throw new Error("English and Hindi question choices must align for " + lesson.id + ".");
        }
      });
    });
  }

  function knownLesson(id) {
    return getLessons("en").some(function (lesson) {
      return lesson.id === id;
    });
  }

  function defaultState() {
    return {
      completed: [],
      currentLessonId: null,
      sections: {},
      answers: {},
      view: "list"
    };
  }

  function readProgress() {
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

    if (!saved || typeof saved !== "object" || !Array.isArray(saved.completed)) {
      storageError = "data";
      return defaultState();
    }

    const nextState = defaultState();
    nextState.completed = Array.from(new Set(saved.completed.filter(function (id) {
      return typeof id === "string" && knownLesson(id);
    })));
    nextState.currentLessonId = knownLesson(saved.currentLessonId) ? saved.currentLessonId : null;

    if (saved.sections && typeof saved.sections === "object") {
      Object.keys(saved.sections).forEach(function (lessonId) {
        if (knownLesson(lessonId) && sectionIds.indexOf(saved.sections[lessonId]) !== -1) {
          nextState.sections[lessonId] = saved.sections[lessonId];
        }
      });
    }

    if (saved.answers && typeof saved.answers === "object") {
      Object.keys(saved.answers).forEach(function (lessonId) {
        if (!knownLesson(lessonId) || !saved.answers[lessonId] || typeof saved.answers[lessonId] !== "object") {
          return;
        }
        nextState.answers[lessonId] = {};
        Object.keys(saved.answers[lessonId]).forEach(function (questionId) {
          const answer = saved.answers[lessonId][questionId];
          const lesson = getLessons("en").find(function (item) {
            return item.id === lessonId;
          });
          const question = lesson.questions.find(function (item) {
            return item.id === questionId;
          });
          if (question && answer && Number.isInteger(answer.selectedIndex) &&
              answer.selectedIndex >= 0 && answer.selectedIndex < question.options.length &&
              typeof answer.checked === "boolean") {
            nextState.answers[lessonId][questionId] = {
              selectedIndex: answer.selectedIndex,
              checked: answer.checked
            };
          }
        });
      });
    }

    return nextState;
  }

  function saveProgress() {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({
        completed: state.completed,
        currentLessonId: state.currentLessonId,
        sections: state.sections,
        answers: state.answers
      }));
      storageError = null;
    } catch (error) {
      storageError = "storage";
    }
    showStorageError();
  }

  function showStorageError() {
    const status = document.getElementById("learning-status");
    if (!status) {
      return;
    }
    if (!storageError) {
      status.textContent = "";
      status.hidden = true;
      return;
    }
    status.textContent = text(storageError === "data" ? "errorData" : "errorStorage");
    status.hidden = false;
  }

  function currentLesson() {
    return getLessons(language).find(function (lesson) {
      return lesson.id === state.currentLessonId;
    });
  }

  function createButton(label, action, className, attributes) {
    const button = makeElement("button", className || "learning-button", label);
    button.type = "button";
    button.setAttribute("data-action", action);
    if (attributes) {
      Object.keys(attributes).forEach(function (name) {
        button.setAttribute(name, attributes[name]);
      });
    }
    return button;
  }

  function getLessonIndex(lessonId) {
    return getLessons(language).findIndex(function (lesson) {
      return lesson.id === lessonId;
    });
  }

  function getQuestionState(lesson, questionId) {
    const lessonAnswers = state.answers[lesson.id];
    return lessonAnswers && lessonAnswers[questionId] ? lessonAnswers[questionId] : null;
  }

  function countCheckedAnswers(lesson) {
    return lesson.questions.filter(function (question) {
      const answer = getQuestionState(lesson, question.id);
      return answer && answer.checked;
    }).length;
  }

  function renderProgressBar(completedCount) {
    const progress = makeElement("div", "learning-progress-bar");
    progress.setAttribute("role", "progressbar");
    progress.setAttribute("aria-label", text("progressLabel"));
    progress.setAttribute("aria-valuemin", "0");
    progress.setAttribute("aria-valuemax", "12");
    progress.setAttribute("aria-valuenow", String(completedCount));
    const fill = makeElement("span", "learning-progress-fill");
    fill.style.width = (completedCount / 12 * 100) + "%";
    progress.appendChild(fill);
    return progress;
  }

  function renderLessonList() {
    const lessons = getLessons(language);
    const completedCount = state.completed.length;
    const section = makeElement("section", "lesson-dashboard");
    const heading = makeElement("div", "learning-section-heading");
    heading.appendChild(makeElement("p", "card-kicker", text("listEyebrow")));
    heading.appendChild(makeElement("h2", "", text("listTitle")));
    heading.appendChild(makeElement("p", "learning-description", text("listDescription")));
    section.appendChild(heading);

    const progressCard = makeElement("div", "learning-progress-card");
    const progressCopy = makeElement("div", "learning-progress-copy");
    progressCopy.appendChild(makeElement("span", "learning-progress-label", text("progress")));
    progressCopy.appendChild(makeElement("strong", "learning-progress-count", completedCount + " / 12"));
    progressCopy.appendChild(makeElement("span", "learning-progress-detail", text("completedCount")));
    progressCard.appendChild(progressCopy);
    progressCard.appendChild(renderProgressBar(completedCount));
    section.appendChild(progressCard);

    const resumeLesson = lessons.find(function (lesson) {
      return lesson.id === state.currentLessonId && state.completed.indexOf(lesson.id) === -1;
    });
    if (resumeLesson) {
      const resume = makeElement("article", "learning-resume-card");
      const resumeCopy = makeElement("div", "learning-resume-copy");
      resumeCopy.appendChild(makeElement("p", "card-kicker", text("resumeTitle")));
      resumeCopy.appendChild(makeElement("h3", "", resumeLesson.title));
      const lastSection = state.sections[resumeLesson.id] || sectionIds[0];
      const stepLabel = sectionLabels[language][sectionIds.indexOf(lastSection)];
      resumeCopy.appendChild(makeElement("p", "", stepLabel));
      resume.appendChild(resumeCopy);
      resume.appendChild(createButton(text("resume"), "resume-lesson", "learning-button learning-button-dark", {
        "data-lesson-id": resumeLesson.id
      }));
      section.appendChild(resume);
    }

    const listHeading = makeElement("div", "lesson-list-heading");
    listHeading.appendChild(makeElement("h3", "", text("lessonShelf")));
    const lessonList = makeElement("div", "lesson-card-grid");
    lessons.forEach(function (lesson, index) {
      const isComplete = state.completed.indexOf(lesson.id) !== -1;
      const isInProgress = Object.prototype.hasOwnProperty.call(state.sections, lesson.id) && !isComplete;
      const card = makeElement("article", "lesson-card" + (isComplete ? " is-complete" : ""));
      const cardTop = makeElement("div", "lesson-card-top");
      cardTop.appendChild(makeElement("span", "lesson-number", String(index + 1).padStart(2, "0")));
      const status = isComplete ? text("completed") : (isInProgress ? text("inProgress") : text("notStarted"));
      cardTop.appendChild(makeElement("span", "lesson-status" + (isComplete ? " is-complete" : ""), status));
      card.appendChild(cardTop);
      card.appendChild(makeElement("h3", "", lesson.title));
      card.appendChild(makeElement("p", "lesson-summary", lesson.summary));
      const meta = makeElement("p", "lesson-meta", lesson.duration + " " + text("duration"));
      card.appendChild(meta);
      const actionLabel = isComplete ? text("review") : (isInProgress ? text("resume") : text("start"));
      card.appendChild(createButton(actionLabel, "open-lesson", "learning-button", {
        "data-lesson-id": lesson.id
      }));
      lessonList.appendChild(card);
    });
    section.appendChild(listHeading);
    section.appendChild(lessonList);
    root.replaceChildren(section);
  }

  function renderSectionContent(lesson, sectionId) {
    const content = makeElement("div", "lesson-content");
    if (sectionId === "practice") {
      renderQuestions(content, lesson);
      return content;
    }

    const body = lesson.content[sectionId];
    if (Array.isArray(body)) {
      const list = makeElement("ul", "lesson-bullet-list");
      body.forEach(function (item) {
        list.appendChild(makeElement("li", "", item));
      });
      content.appendChild(list);
    } else {
      const paragraph = makeElement(sectionId === "example" ? "blockquote" : "p",
        sectionId === "example" ? "lesson-example" : "lesson-paragraph", body);
      content.appendChild(paragraph);
    }
    return content;
  }

  function renderQuestions(container, lesson) {
    const intro = makeElement("p", "practice-intro",
      language === "en" ? "Choose an answer, check it, and read the explanation. A wrong answer is a chance to learn." :
        "जवाब चुनें, उसे जाँचें और वजह पढ़ें। गलत जवाब भी सीखने का एक मौका है।");
    container.appendChild(intro);

    lesson.questions.forEach(function (question, index) {
      const answer = getQuestionState(lesson, question.id);
      const questionCard = makeElement("fieldset", "practice-question");
      const legend = makeElement("legend", "", text("question") + " " + (index + 1) + ": " + question.prompt);
      questionCard.appendChild(legend);
      const options = makeElement("div", "answer-options");
      options.setAttribute("role", "group");
      options.setAttribute("aria-label", text("questionGroup"));
      question.options.forEach(function (option, optionIndex) {
        const label = makeElement("label", "answer-option");
        const input = document.createElement("input");
        input.type = "radio";
        input.name = "answer-" + lesson.id + "-" + question.id;
        input.value = String(optionIndex);
        input.checked = Boolean(answer && answer.selectedIndex === optionIndex);
        if (input.checked) {
          label.classList.add("is-selected");
        }
        input.setAttribute("data-question-id", question.id);
        input.setAttribute("data-option-index", String(optionIndex));
        label.appendChild(input);
        label.appendChild(makeElement("span", "", option));
        options.appendChild(label);
      });
      questionCard.appendChild(options);

      if (invalidQuestionId === question.id) {
        const validation = makeElement("p", "question-validation", text("chooseAnswer"));
        validation.setAttribute("role", "alert");
        questionCard.appendChild(validation);
      }

      if (answer && answer.checked) {
        const isCorrect = answer.selectedIndex === question.correctIndex;
        const feedback = makeElement("div", "question-feedback " + (isCorrect ? "is-correct" : "is-incorrect"));
        feedback.setAttribute("role", "status");
        feedback.setAttribute("tabindex", "-1");
        feedback.setAttribute("data-question-id", question.id);
        feedback.appendChild(makeElement("strong", "", text(isCorrect ? "correct" : "tryAgain")));
        if (!isCorrect) {
          feedback.appendChild(makeElement("p", "correct-answer",
            text("correctAnswer") + ": " + question.options[question.correctIndex]));
        }
        feedback.appendChild(makeElement("p", "", question.explanation));
        questionCard.appendChild(feedback);
      }

      questionCard.appendChild(createButton(text("checkAnswer"), "check-answer", "learning-button learning-button-small", {
        "data-lesson-id": lesson.id,
        "data-question-id": question.id
      }));
      container.appendChild(questionCard);
    });

    const isComplete = state.completed.indexOf(lesson.id) !== -1;
    if (isComplete) {
      const finish = makeElement("div", "lesson-finished-card");
      finish.appendChild(makeElement("h4", "", text("completedLesson")));
      finish.appendChild(makeElement("p", "", text("completedDescription")));
      const nextLesson = getLessons(language)[getLessonIndex(lesson.id) + 1];
      if (nextLesson) {
        finish.appendChild(createButton(text("continueNext"), "open-lesson", "learning-button learning-button-dark", {
          "data-lesson-id": nextLesson.id
        }));
      }
      finish.appendChild(createButton(text("backToTrail"), "back-to-list", "learning-button learning-button-quiet"));
      container.appendChild(finish);
    } else {
      const allAnswered = countCheckedAnswers(lesson) === lesson.questions.length;
      const finish = makeElement("div", "lesson-finish-controls");
      finish.appendChild(createButton(text("completeLesson"), "complete-lesson", "learning-button learning-button-dark",
        allAnswered ? null : { disabled: "disabled" }));
      if (!allAnswered) {
        finish.appendChild(makeElement("p", "lesson-finish-hint", text("answerAll")));
      }
      container.appendChild(finish);
    }
  }

  function renderLesson() {
    const lesson = currentLesson();
    if (!lesson) {
      state.view = "list";
      renderLessonList();
      return;
    }

    const sectionId = sectionIds.indexOf(state.sections[lesson.id]) === -1 ? "intro" : state.sections[lesson.id];
    const sectionIndex = sectionIds.indexOf(sectionId);
    const lessonIndex = getLessonIndex(lesson.id);
    const section = makeElement("section", "lesson-detail");
    const toolbar = makeElement("div", "lesson-toolbar");
    toolbar.appendChild(createButton(text("backToLessons"), "back-to-list", "learning-back-button"));
    if (state.completed.indexOf(lesson.id) !== -1) {
      toolbar.appendChild(makeElement("span", "lesson-status is-complete", text("completed")));
    }
    section.appendChild(toolbar);

    const titleBlock = makeElement("div", "lesson-detail-heading");
    titleBlock.appendChild(makeElement("p", "card-kicker",
      text("lessonNumber") + " " + String(lessonIndex + 1).padStart(2, "0") + " / 12"));
    titleBlock.appendChild(makeElement("h2", "", lesson.title));
    titleBlock.appendChild(makeElement("p", "lesson-summary", lesson.summary));
    titleBlock.appendChild(makeElement("p", "lesson-meta", lesson.duration + " " + text("duration")));
    section.appendChild(titleBlock);

    const sectionNavigation = makeElement("nav", "lesson-section-navigation");
    sectionNavigation.setAttribute("aria-label", text("sectionNavigation"));
    sectionIds.forEach(function (id, index) {
      const button = createButton(sectionLabels[language][index], "select-section", "lesson-section-tab", {
        "data-section-id": id
      });
      if (id === sectionId) {
        button.setAttribute("aria-current", "step");
      }
      sectionNavigation.appendChild(button);
    });
    section.appendChild(sectionNavigation);

    const panel = makeElement("article", "lesson-section-panel");
    const panelHeading = makeElement("div", "lesson-panel-heading");
    panelHeading.appendChild(makeElement("p", "card-kicker",
      text("step") + " " + (sectionIndex + 1) + " " + text("of") + " " + sectionIds.length));
    panelHeading.appendChild(makeElement("h3", "", sectionLabels[language][sectionIndex]));
    panel.appendChild(panelHeading);
    panel.appendChild(renderSectionContent(lesson, sectionId));

    const sectionControls = makeElement("div", "lesson-section-controls");
    const previousSectionAttributes = { "data-direction": "-1" };
    if (sectionIndex === 0) {
      previousSectionAttributes.disabled = "disabled";
    }
    const nextSectionAttributes = { "data-direction": "1" };
    if (sectionIndex === sectionIds.length - 1) {
      nextSectionAttributes.disabled = "disabled";
    }
    sectionControls.appendChild(createButton(text("previousSection"), "move-section", "learning-button learning-button-quiet", previousSectionAttributes));
    sectionControls.appendChild(createButton(text("nextSection"), "move-section", "learning-button learning-button-dark", nextSectionAttributes));
    panel.appendChild(sectionControls);
    section.appendChild(panel);

    const lessonControls = makeElement("nav", "lesson-to-lesson");
    lessonControls.setAttribute("aria-label", language === "en" ? "Move between lessons" : "पाठों के बीच जाएँ");
    const previousLessonAttributes = { "data-direction": "-1" };
    if (lessonIndex === 0) {
      previousLessonAttributes.disabled = "disabled";
    }
    const nextLessonAttributes = { "data-direction": "1" };
    if (lessonIndex === getLessons(language).length - 1) {
      nextLessonAttributes.disabled = "disabled";
    }
    lessonControls.appendChild(createButton(text("previousLesson"), "move-lesson", "learning-button learning-button-quiet", previousLessonAttributes));
    lessonControls.appendChild(createButton(text("nextLesson"), "move-lesson", "learning-button learning-button-quiet", nextLessonAttributes));
    section.appendChild(lessonControls);
    root.replaceChildren(section);
  }

  function render() {
    if (!root || !language) {
      return;
    }
    if (state.view === "lesson") {
      renderLesson();
    } else {
      renderLessonList();
    }
    showStorageError();
  }

  function setCurrentLesson(lessonId) {
    if (!knownLesson(lessonId)) {
      throw new RangeError("Unknown lesson: " + lessonId);
    }
    const isComplete = state.completed.indexOf(lessonId) !== -1;
    state.currentLessonId = lessonId;
    state.view = "lesson";
    if (!state.sections[lessonId] || isComplete) {
      state.sections[lessonId] = "intro";
    }
    invalidQuestionId = null;
    saveProgress();
    render();
    const heading = root.querySelector(".lesson-detail-heading h2");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus();
    }
  }

  function updateSection(sectionId) {
    const lesson = currentLesson();
    if (!lesson || sectionIds.indexOf(sectionId) === -1) {
      return;
    }
    state.sections[lesson.id] = sectionId;
    invalidQuestionId = null;
    saveProgress();
    window.CheckIt.progress.recordLearningActivity("lesson-section", { lessonId: lesson.id });
    render();
    const heading = root.querySelector(".lesson-panel-heading h3");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus();
    }
  }

  function handleAnswerChange(event) {
    const input = event.target;
    if (!input.matches("input[data-question-id][data-option-index]")) {
      return;
    }
    const lessonId = state.currentLessonId;
    const questionId = input.getAttribute("data-question-id");
    state.answers[lessonId] = state.answers[lessonId] || {};
    state.answers[lessonId][questionId] = {
      selectedIndex: Number(input.getAttribute("data-option-index")),
      checked: false
    };
    invalidQuestionId = null;
    saveProgress();
    render();
    const selectedInput = root.querySelector('input[data-question-id="' + questionId + '"][data-option-index="' +
      input.getAttribute("data-option-index") + '"]');
    if (selectedInput) {
      selectedInput.focus();
    }
  }

  function handleCheckAnswer(button) {
    const lesson = currentLesson();
    const questionId = button.getAttribute("data-question-id");
    const question = lesson.questions.find(function (item) {
      return item.id === questionId;
    });
    const answer = getQuestionState(lesson, questionId);
    if (!answer) {
      invalidQuestionId = questionId;
      render();
      const focusTarget = root.querySelector('[data-action="check-answer"][data-question-id="' + questionId + '"]');
      if (focusTarget) {
        focusTarget.focus();
      }
      return;
    }
    answer.checked = true;
    invalidQuestionId = null;
    saveProgress();
    window.CheckIt.progress.recordLearningActivity("lesson-answer", { lessonId: lesson.id });
    render();
    const feedback = root.querySelector('.question-feedback[role="status"][data-question-id="' + questionId + '"]');
    if (feedback) {
      feedback.focus();
    }
  }

  function completeLesson() {
    const lesson = currentLesson();
    if (!lesson || countCheckedAnswers(lesson) !== lesson.questions.length) {
      return;
    }
    const newlyCompleted = state.completed.indexOf(lesson.id) === -1;
    if (newlyCompleted) {
      state.completed.push(lesson.id);
    }
    const lessons = getLessons(language);
    const nextLesson = lessons.find(function (item) {
      return state.completed.indexOf(item.id) === -1 &&
        Object.prototype.hasOwnProperty.call(state.sections, item.id);
    });
    state.currentLessonId = nextLesson ? nextLesson.id : null;
    state.view = "list";
    saveProgress();
    if (newlyCompleted) {
      window.CheckIt.progress.recordLearningActivity("lesson-completed", { lessonId: lesson.id });
    }
    render();
    const heading = root.querySelector(".learning-section-heading h2");
    if (heading) {
      heading.focus();
    }
  }

  function handleClick(event) {
    const button = event.target.closest("[data-action]");
    if (!button || !root.contains(button)) {
      return;
    }

    const action = button.getAttribute("data-action");
    if (action === "open-lesson" || action === "resume-lesson") {
      setCurrentLesson(button.getAttribute("data-lesson-id"));
    } else if (action === "back-to-list") {
      state.view = "list";
      invalidQuestionId = null;
      render();
      const heading = root.querySelector(".learning-section-heading h2");
      if (heading) {
        heading.focus();
      }
    } else if (action === "select-section") {
      updateSection(button.getAttribute("data-section-id"));
    } else if (action === "move-section") {
      const lesson = currentLesson();
      const currentIndex = sectionIds.indexOf(state.sections[lesson.id] || "intro");
      const nextIndex = currentIndex + Number(button.getAttribute("data-direction"));
      if (nextIndex >= 0 && nextIndex < sectionIds.length) {
        updateSection(sectionIds[nextIndex]);
      }
    } else if (action === "move-lesson") {
      const currentIndex = getLessonIndex(state.currentLessonId);
      const nextIndex = currentIndex + Number(button.getAttribute("data-direction"));
      const nextLesson = getLessons(language)[nextIndex];
      if (nextLesson) {
        setCurrentLesson(nextLesson.id);
      }
    } else if (action === "check-answer") {
      handleCheckAnswer(button);
    }
  }

  function handleCompleteClick(event) {
    const button = event.target.closest('[data-action="complete-lesson"]');
    if (button && root.contains(button)) {
      completeLesson();
    }
  }

  function handleLanguageChange(event) {
    language = event.detail.language;
    render();
  }

  function handleRouteChange() {
    if (window.location.hash.slice(1).toLowerCase() !== "learn" && state.view !== "list") {
      state.view = "list";
      invalidQuestionId = null;
      render();
    }
  }

  function getProgress() {
    return {
      completed: state.completed.slice(),
      inProgress: Object.keys(state.sections).filter(function (lessonId) {
        return state.completed.indexOf(lessonId) === -1;
      }),
      storageError: storageError
    };
  }

  function resetProgress() {
    state = defaultState();
    invalidQuestionId = null;
    try {
      window.localStorage.removeItem(storageKey);
      storageError = null;
    } catch (error) {
      storageError = "storage";
    }
    render();
    return storageError === null;
  }

  function init() {
    root = document.getElementById("learning-app");
    if (!root) {
      throw new Error("Learn Mode needs the #learning-app element.");
    }
    validateLessons();
    language = window.CheckIt.language.getCurrentLanguage();
    state = readProgress();
    root.addEventListener("click", handleClick);
    root.addEventListener("click", handleCompleteClick);
    root.addEventListener("change", handleAnswerChange);
    document.addEventListener("checkit:languagechange", handleLanguageChange);
    window.addEventListener("hashchange", handleRouteChange);
    render();
  }

  window.CheckIt = window.CheckIt || {};
  window.CheckIt.learning = {
    init: init,
    openLesson: setCurrentLesson,
    getProgress: getProgress,
    resetProgress: resetProgress
  };
})();
