(function () {
  "use strict";

  const storageKey = "check-it-b4-you-click-it-language";
  const supportedLanguages = ["en", "hi"];
  let currentLanguage = "en";
  let storageUnavailable = false;

  const translations = {
    en: {
      documentTitle: "CHECK IT B4 YOU CLICK IT — Think Before You Click",
      metaDescription: "A playful bilingual space to build everyday scam-spotting smarts. Pause, check, then click.",
      skipToContent: "Skip to content",
      tagline: "Think before you click",
      toggleNavigation: "Toggle navigation",
      brandHomeLabel: "CHECK IT B4 YOU CLICK IT — Home",
      primaryNavigation: "Primary navigation",
      chooseLanguage: "Choose language",
      navHome: "Home",
      navLearn: "Learn",
      navGame: "Play",
      navProgress: "My journey",
      heroActions: "Choose what to do next",
      homeEyebrow: "A LITTLE PAUSE GOES A LONG WAY",
      homeTitle: "Pause. Check. Then click with confidence!",
      homeLead: "Learn to spot online scams with bite-sized lessons and playful message challenges. Made for everyday internet users, in English and Hindi.",
      startLearning: "Start learning",
      playGame: "Play a game",
      heroNote: "No sign-up. No external links. Just useful practice.",
      previewSticker: "SPOT THE CLUE!",
      previewSender: "Nagrik Demo Bank",
      previewSenderNote: "Fictional sender",
      previewTime: "Just now",
      previewChannel: "SIMULATED SMS",
      previewFiction: "Made-up example",
      previewMessage: "Your account will pause today. Send us your OTP now to keep using it.",
      previewClueTitle: "That’s a red flag",
      previewClue: "A real bank will never ask you to share an OTP.",
      previewSafety: "This is only a learning example. Never share your codes.",
      roadmapKicker: "A FEW THINGS WE’RE MAKING",
      roadmapTitle: "Good scam-smarts, one step at a time.",
      roadmapLessons: "bite-sized lessons · ready to explore",
      roadmapScenarios: "fictional scenarios · ready to explore",
      roadmapLanguages: "two languages, side by side",
      roadmapNoAccount: "No sign-up",
      roadmapSelfPaced: "learn and play at your own pace",
      modesKicker: "TWO WAYS TO GET SHARPER",
      modesTitle: "Choose your kind of practice.",
      learnCardKicker: "LEARN MODE · STAGE 3",
      learnCardTitle: "Small lessons. Useful habits.",
      learnCardDescription: "Explore everyday scams, learn the warning signs, and try a few quick questions along the way.",
      lessonTopicsLabel: "Lesson topic examples",
      topicMessages: "Fake messages",
      topicBanking: "Banking & UPI",
      topicJobs: "Job offers",
      topicQr: "QR codes",
      learnCardLink: "Explore Learn Mode",
      gameCardKicker: "GAME MODE · SCENARIO LIBRARY",
      gameCardTitle: "Can you spot the scam?",
      gameCardDescription: "Try fictional messages, make your call, and learn from the clues behind each answer.",
      gameFeaturesLabel: "Game features",
      gameFeatureLevels: "Pick a difficulty",
      gameFeatureFeedback: "Instant feedback",
      gameFeatureStreak: "Build a streak",
      gameCardLink: "Play a game",
      learnEyebrow: "LEARN MODE · STAGE 3",
      learnTitle: "Get curious. Learn the clues.",
      learnLead: "Bite-sized lessons will show how scams work and what to do next—without the jargon.",
      gameEyebrow: "GAME MODE · SCENARIO LIBRARY",
      gameTitle: "Can you spot what's off?",
      gameLead: "Practice with 60 fictional messages from everyday situations. Decide, then learn from each clue.",
      progressEyebrow: "YOUR LEARNING JOURNEY",
      progressTitle: "Look how much you’ve learned!",
      progressLead: "Your saved lessons and game rounds show how your scam-spotting skills are growing.",
      footerNote: "Stay curious. Click carefully.",
      storageError: "Your language choice could not be saved in this browser. It will stick around until you close this page."
    },
    hi: {
      documentTitle: "CHECK IT B4 YOU CLICK IT — क्लिक करने से पहले सोचें",
      metaDescription: "रोज़मर्रा की ऑनलाइन धोखाधड़ी पहचानना सीखें—एक मज़ेदार द्विभाषी जगह में। रुकें, जाँचें, फिर क्लिक करें।",
      skipToContent: "मुख्य सामग्री पर जाएँ",
      tagline: "क्लिक करने से पहले सोचें",
      toggleNavigation: "नेविगेशन टॉगल करें",
      brandHomeLabel: "CHECK IT B4 YOU CLICK IT — होम",
      primaryNavigation: "मुख्य नेविगेशन",
      chooseLanguage: "भाषा चुनें",
      navHome: "होम",
      navLearn: "सीखें",
      navGame: "खेलें",
      navProgress: "मेरी यात्रा",
      heroActions: "आगे क्या करना चाहेंगे",
      homeEyebrow: "एक पल रुकना भी बहुत काम आता है",
      homeTitle: "रुकें। जाँचें। फिर भरोसे से क्लिक करें!",
      homeLead: "छोटे पाठों और मज़ेदार संदेश चुनौतियों के साथ ऑनलाइन धोखाधड़ी पहचानना सीखें। आम इंटरनेट उपयोगकर्ताओं के लिए—हिंदी और अंग्रेज़ी, दोनों में।",
      startLearning: "सीखना शुरू करें",
      playGame: "गेम खेलें",
      heroNote: "साइन-अप नहीं। कोई बाहरी लिंक नहीं। बस काम का अभ्यास।",
      previewSticker: "संकेत पहचानें!",
      previewSender: "Nagrik Demo Bank",
      previewSenderNote: "काल्पनिक भेजने वाला",
      previewTime: "अभी-अभी",
      previewChannel: "सिम्युलेटेड SMS",
      previewFiction: "काल्पनिक उदाहरण",
      previewMessage: "आज आपका खाता रोक दिया जाएगा। इसे चालू रखने के लिए अभी अपना OTP भेजें।",
      previewClueTitle: "यह खतरे का संकेत है",
      previewClue: "असली बैंक कभी आपसे OTP साझा करने को नहीं कहेगा।",
      previewSafety: "यह सिर्फ सीखने का उदाहरण है। अपने कोड किसी से साझा न करें।",
      roadmapKicker: "हम क्या-क्या बना रहे हैं",
      roadmapTitle: "एक-एक कदम से धोखाधड़ी पहचानना सीखें।",
      roadmapLessons: "छोटे पाठ · सीखने के लिए तैयार",
      roadmapScenarios: "काल्पनिक उदाहरण · खेलने के लिए तैयार",
      roadmapLanguages: "दो भाषाएँ, साथ-साथ",
      roadmapNoAccount: "साइन-अप नहीं",
      roadmapSelfPaced: "अपनी गति से सीखें और खेलें",
      modesKicker: "सीखने के दो मज़ेदार तरीके",
      modesTitle: "अपना अभ्यास चुनें।",
      learnCardKicker: "सीखने का मोड · चरण 3",
      learnCardTitle: "छोटे पाठ। काम की आदतें।",
      learnCardDescription: "रोज़मर्रा की धोखाधड़ी के बारे में जानें, चेतावनी के संकेत पहचानें और बीच-बीच में छोटे सवाल हल करें।",
      lessonTopicsLabel: "पाठों के कुछ विषय",
      topicMessages: "नकली संदेश",
      topicBanking: "बैंक और UPI",
      topicJobs: "नौकरी के ऑफ़र",
      topicQr: "QR कोड",
      learnCardLink: "सीखने का मोड देखें",
      gameCardKicker: "गेम मोड · उदाहरण लाइब्रेरी",
      gameCardTitle: "क्या आप धोखाधड़ी पहचान सकते हैं?",
      gameCardDescription: "काल्पनिक संदेशों को परखें, अपना जवाब चुनें और हर संकेत से कुछ सीखें।",
      gameFeaturesLabel: "गेम की सुविधाएँ",
      gameFeatureLevels: "कठिनाई चुनें",
      gameFeatureFeedback: "तुरंत प्रतिक्रिया",
      gameFeatureStreak: "सही जवाबों की लड़ी बनाएँ",
      gameCardLink: "गेम खेलें",
      learnEyebrow: "सीखने का मोड · चरण 3",
      learnTitle: "जिज्ञासु बनें। संकेत पहचानें।",
      learnLead: "छोटे-छोटे पाठ बताएँगे कि धोखाधड़ी कैसे होती है और आगे क्या करें—बिना मुश्किल शब्दों के।",
      gameEyebrow: "गेम मोड · उदाहरण लाइब्रेरी",
      gameTitle: "क्या आप गड़बड़ी पहचान सकते हैं?",
      gameLead: "रोज़मर्रा की स्थितियों के 60 काल्पनिक संदेशों से अभ्यास करें। जवाब चुनें और हर संकेत से सीखें।",
      progressEyebrow: "आपकी सीखने की यात्रा",
      progressTitle: "देखें, आपने कितना कुछ सीख लिया!",
      progressLead: "आपके सहेजे गए पाठ और गेम राउंड दिखाते हैं कि धोखाधड़ी पहचानने की आपकी समझ कैसे बढ़ रही है।",
      footerNote: "जिज्ञासु रहें, सोचकर क्लिक करें।",
      storageError: "इस ब्राउज़र में आपकी भाषा पसंद सहेजी नहीं जा सकी। पेज बंद करने तक यह भाषा बनी रहेगी।"
    }
  };

  function readSavedLanguage() {
    try {
      const savedLanguage = window.localStorage.getItem(storageKey);
      return supportedLanguages.indexOf(savedLanguage) !== -1 ? savedLanguage : "en";
    } catch (error) {
      storageUnavailable = true;
      return "en";
    }
  }

  function showStorageError() {
    const status = document.getElementById("app-status");
    if (!status) {
      return;
    }

    status.textContent = translations[currentLanguage].storageError;
    status.hidden = false;
  }

  function applyTranslations() {
    const messages = translations[currentLanguage];
    document.documentElement.lang = currentLanguage;
    document.title = messages.documentTitle;

    document.querySelectorAll("[data-i18n-content]").forEach(function (element) {
      const key = element.getAttribute("data-i18n-content");
      if (Object.prototype.hasOwnProperty.call(messages, key)) {
        element.setAttribute("content", messages[key]);
      }
    });

    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      const key = element.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(messages, key)) {
        element.textContent = messages[key];
      }
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (element) {
      const key = element.getAttribute("data-i18n-aria-label");
      if (Object.prototype.hasOwnProperty.call(messages, key)) {
        element.setAttribute("aria-label", messages[key]);
      }
    });

    document.querySelectorAll("[data-language]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-language") === currentLanguage));
    });

    if (storageUnavailable) {
      showStorageError();
    }
  }

  function setLanguage(language) {
    if (supportedLanguages.indexOf(language) === -1) {
      throw new RangeError("Unsupported language: " + language);
    }

    currentLanguage = language;
    storageUnavailable = false;

    try {
      window.localStorage.setItem(storageKey, language);
    } catch (error) {
      storageUnavailable = true;
    }

    applyTranslations();
    document.dispatchEvent(new CustomEvent("checkit:languagechange", {
      detail: { language: currentLanguage }
    }));
  }

  function init() {
    currentLanguage = readSavedLanguage();
    document.querySelectorAll("[data-language]").forEach(function (button) {
      button.addEventListener("click", function () {
        setLanguage(button.getAttribute("data-language"));
      });
    });
    applyTranslations();
  }

  window.CheckIt = window.CheckIt || {};
  window.CheckIt.language = {
    init: init,
    setLanguage: setLanguage,
    getCurrentLanguage: function () {
      return currentLanguage;
    }
  };
})();
