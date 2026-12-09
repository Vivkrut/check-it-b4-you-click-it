(function () {
  "use strict";

  window.CheckItLessons = window.CheckItLessons || {};
  window.CheckItLessons.en = [
    {
      id: "online-safety",
      title: "Cybersecurity Awareness",
      summary: "Build a few calm, useful habits for everyday life online.",
      duration: 4,
      content: {
        intro: "Being safe online is not about being scared of every message. It is about taking a moment to check before sharing information, sending money, or installing something.",
        explained: "Your accounts, devices, and personal details are valuable. Scammers try to get access to them by pretending to be people or services you trust.",
        how: "A scam may arrive as a message, call, website, app, or even a conversation with someone you know. The format changes, but pressure and requests for secrets are common clues.",
        example: "A made-up message says: “Your parcel is waiting. Pay a small fee today.” You were not expecting a parcel, and the sender is unfamiliar.",
        warningSigns: [
          "A surprise request asks for money, a password, or a one-time code.",
          "Someone pressures you to act before you can check.",
          "A message asks you to install an app or open an unexpected file."
        ],
        scammerWants: "They may want your money, account access, identity details, or a chance to take over your device.",
        identify: [
          "Pause and ask whether you expected this contact.",
          "Check the request through an official app or contact you already trust.",
          "Ask a trusted person to look with you if anything feels confusing."
        ],
        safeAction: "Do not reply or share details while unsure. Close the message, open the official service yourself, and ask for help if you need it."
      },
      questions: [
        {
          id: "q1",
          prompt: "An unexpected message says your parcel needs a fee right now. What is the safest first move?",
          options: ["Pay quickly so the parcel is not lost", "Pause and check using the delivery service's official app", "Reply with your address and card details"],
          correctIndex: 1,
          explanation: "Checking independently gives you time to confirm whether the delivery and fee are real."
        },
        {
          id: "q2",
          prompt: "Which detail deserves extra caution?",
          options: ["A request for a one-time code", "A public opening time", "A greeting from a friend you expected to hear from"],
          correctIndex: 0,
          explanation: "A one-time code can let someone access your account. Never share it with a caller or message sender."
        }
      ]
    },
    {
      id: "phishing",
      title: "Understanding Phishing",
      summary: "Learn how impersonation tricks people into giving up information.",
      duration: 5,
      content: {
        intro: "Phishing is a trick that uses a fake message or page to make you reveal private information or take an unsafe action.",
        explained: "A phisher pretends to be a trusted company, service, or person. The message may look familiar, but its request or source may not be genuine.",
        how: "The message creates a reason to act, such as a locked account or a refund. It may direct you to a fake sign-in page or ask for a code in a reply.",
        example: "A fictional streaming service says your membership will end today unless you “confirm your account” through an unexpected link.",
        warningSigns: [
          "Unexpected urgency or a threat of losing access.",
          "A request to sign in through a message link.",
          "A sender name that looks right while the actual address or context does not."
        ],
        scammerWants: "They want you to hand over sign-in details, payment information, or a code that can help them enter an account.",
        identify: [
          "Look at the whole request, not just a familiar logo or name.",
          "Do not use a message link to sign in; open the service yourself.",
          "If you did not expect the message, verify it through a known channel."
        ],
        safeAction: "Delete or report suspicious messages. If you already entered a password, change it through the real service and secure any account that reused it."
      },
      questions: [
        {
          id: "q1",
          prompt: "A message says your account will close unless you sign in through its link. What should you do?",
          options: ["Use the link because the logo looks familiar", "Open the service yourself and check your account there", "Send your password in a reply"],
          correctIndex: 1,
          explanation: "Opening the service independently avoids relying on a link supplied by an unverified message."
        },
        {
          id: "q2",
          prompt: "What makes a message phishing even if its design looks professional?",
          options: ["It asks you to share a secret or take a risky action unexpectedly", "It uses a company colour", "It arrives during the day"],
          correctIndex: 0,
          explanation: "A polished appearance does not prove a sender is genuine. Focus on the request and verify it."
        }
      ]
    },
    {
      id: "fake-emails",
      title: "Fake Emails",
      summary: "Check unexpected email requests before replying or opening anything.",
      duration: 5,
      content: {
        intro: "Email scams can imitate banks, delivery services, schools, employers, or people you know. A familiar-looking email is still worth checking.",
        explained: "Scammers send emails that try to steal passwords or payment details, or persuade you to open an unsafe attachment.",
        how: "They may copy a brand's style, use a confusing sender address, and add a deadline. Sometimes the email is designed to make a reply feel easier than checking.",
        example: "A fictional “Campus Office” email says a document is attached and asks you to sign in to view it, although you were not expecting a document.",
        warningSigns: [
          "A sender address or reply address does not fit the organisation.",
          "An unexpected attachment or sign-in request appears.",
          "The greeting is unusually vague or the message has an unexplained deadline."
        ],
        scammerWants: "They may want a password, payment, personal information, or for you to open a harmful file.",
        identify: [
          "Read the full sender address, not only the display name.",
          "Check whether you expected the email and attachment.",
          "Contact the organisation using a number or site you already know."
        ],
        safeAction: "Do not open unexpected attachments or enter details from an email link. Report the message through your email service and verify separately."
      },
      questions: [
        {
          id: "q1",
          prompt: "An unexpected email attachment claims to be an important notice. What is a safe response?",
          options: ["Open it immediately to see what it is", "Verify with the sender through a known contact method first", "Forward it to everyone for advice"],
          correctIndex: 1,
          explanation: "Confirming through a known channel helps you avoid opening a harmful or misleading attachment."
        },
        {
          id: "q2",
          prompt: "Which sender detail is more useful to check?",
          options: ["The full email address", "The number of exclamation marks", "The colour of the logo"],
          correctIndex: 0,
          explanation: "The full address can reveal a mismatch hidden by a familiar display name."
        }
      ]
    },
    {
      id: "sms-whatsapp",
      title: "SMS and WhatsApp Scams",
      summary: "Spot pressure tactics and odd requests in everyday chats.",
      duration: 5,
      content: {
        intro: "Text and chat apps make it easy to reach people quickly. Scammers use that speed to make a surprising request feel normal.",
        explained: "A message may pretend to be from a bank, delivery service, government office, or even a family member using a new number.",
        how: "The sender may create panic, offer an unexpected reward, or ask you to move the conversation to another app. A copied profile picture is not proof of identity.",
        example: "A made-up WhatsApp message from a “cousin” with a new number says they are stuck and need you to send money immediately.",
        warningSigns: [
          "A new number asks for money or a code while claiming to be someone you know.",
          "A message threatens a penalty or promises an unexpected prize.",
          "The sender discourages you from calling or checking with anyone."
        ],
        scammerWants: "They want you to send money, reveal a code, share personal details, or follow an unsafe instruction.",
        identify: [
          "Call the person on a number you already have saved.",
          "Ask a question only the real person would know, without sharing secrets.",
          "Check official service messages in the service's own app."
        ],
        safeAction: "Do not send money or codes to an unverified number. Report and block suspicious accounts, and warn friends if an account is impersonating you."
      },
      questions: [
        {
          id: "q1",
          prompt: "A “relative” with a new number urgently asks for money. What should you do first?",
          options: ["Send a small amount to test it", "Call the relative using the number you already know", "Ask them to send their account password"],
          correctIndex: 1,
          explanation: "Use a trusted contact method to confirm who is asking before considering any payment."
        },
        {
          id: "q2",
          prompt: "Does a familiar profile photo prove the account is genuine?",
          options: ["Yes, a photo cannot be copied", "No, verify the person through another known channel", "Yes, if the message uses your name"],
          correctIndex: 1,
          explanation: "Photos and names can be copied. Confirm unusual requests independently."
        }
      ]
    },
    {
      id: "banking-upi",
      title: "Banking and UPI Safety",
      summary: "Keep PINs, passwords, and one-time codes private.",
      duration: 5,
      content: {
        intro: "Banking and payment apps make everyday payments convenient. A few simple rules can help keep your money and accounts safer.",
        explained: "A UPI PIN is used to approve a payment. It is not needed to receive money. A one-time password or PIN should never be shared with another person.",
        how: "A scammer may pretend a payment is pending, offer a refund, or say they need your code to “verify” a transaction. They may also pressure you to approve a collect request.",
        example: "A fictional buyer says they sent you money and asks you to enter your UPI PIN to receive it. Stop: entering the PIN could approve a payment from you.",
        warningSigns: [
          "Someone asks you to share an OTP, UPI PIN, password, or screen-sharing access.",
          "You are asked to approve a payment to receive money.",
          "A caller claims to be from a bank and demands immediate action."
        ],
        scammerWants: "They want you to approve a payment, expose a secret, or give them access to your banking app or device.",
        identify: [
          "Read the payment app's on-screen action carefully: are you paying or receiving?",
          "Never share a PIN or OTP, even with someone claiming to be support.",
          "Check balances and transactions only in your official banking app."
        ],
        safeAction: "Decline unexpected payment requests. Contact your bank through its official app or the number printed on your card. Report unauthorised transactions promptly."
      },
      questions: [
        {
          id: "q1",
          prompt: "Someone says you must enter your UPI PIN to receive money. What should you remember?",
          options: ["A PIN approves a payment; do not enter it to receive money", "Every refund needs your PIN", "Share the PIN with the caller instead"],
          correctIndex: 0,
          explanation: "A UPI PIN authorises a payment from you. Never enter it to receive money at someone else's direction."
        },
        {
          id: "q2",
          prompt: "A caller claiming to be bank support asks for your OTP. What is safest?",
          options: ["Share it if they know your name", "Decline and contact the bank through its official channel", "Send a screenshot of the message"],
          correctIndex: 1,
          explanation: "Banks do not need you to disclose an OTP. End the call and contact the bank independently."
        }
      ]
    },
    {
      id: "fake-jobs",
      title: "Fake Job Offers",
      summary: "Tell a genuine recruitment process from a payment trap.",
      duration: 5,
      content: {
        intro: "A job search can bring exciting opportunities—and messages that try to take advantage of that hope.",
        explained: "A fake recruiter may impersonate a company or invent a role, then ask for money or sensitive details before a real hiring process.",
        how: "They might promise a guaranteed job, ask for a registration or training fee, or request identity documents through an unverified chat.",
        example: "A fictional recruiter offers a job without an interview and says a refundable “seat fee” must be paid today.",
        warningSigns: [
          "A job is guaranteed before a meaningful interview.",
          "You must pay to secure an offer, interview, or placement.",
          "The recruiter uses a personal contact and avoids verifiable company channels."
        ],
        scammerWants: "They may want your money, identity documents, bank details, or access to your accounts.",
        identify: [
          "Find the vacancy on the employer's official careers page.",
          "Check the recruiter's identity through the company using contact details you find independently.",
          "Read the offer carefully and ask a trusted person to review unusual terms."
        ],
        safeAction: "Do not pay a fee to secure a job. Share documents only through a verified hiring process, and stop if a recruiter uses pressure or secrecy."
      },
      questions: [
        {
          id: "q1",
          prompt: "A recruiter guarantees a job but asks for a refundable fee today. What is the safest choice?",
          options: ["Pay because the fee is refundable", "Verify the role with the employer and do not pay to secure a job", "Send identity documents to hold the offer"],
          correctIndex: 1,
          explanation: "A payment demand and urgency are warning signs. Verify the opening through the employer's official channel."
        },
        {
          id: "q2",
          prompt: "Where should you check whether a vacancy is real?",
          options: ["The employer's official careers page", "A forwarded screenshot only", "A link sent by an unknown recruiter"],
          correctIndex: 0,
          explanation: "An official careers page or independently verified company contact is a safer source."
        }
      ]
    },
    {
      id: "lottery-rewards",
      title: "Lottery and Rewards",
      summary: "Be wary of surprise prizes that come with a payment request.",
      duration: 4,
      content: {
        intro: "Winning a prize sounds fun. A surprise prize message that asks for money or private details is a reason to slow down.",
        explained: "Prize scams claim you have won a lottery, gift, or reward that you never entered or expected.",
        how: "The sender may invent a tax, delivery, or processing fee. They may ask for bank details or a code before revealing the supposed prize.",
        example: "A fictional message says you won a phone in a draw you never entered and must pay a small release fee.",
        warningSigns: [
          "You are told you won a contest you did not enter.",
          "A fee or tax must be paid before a prize is released.",
          "The message asks for a PIN, OTP, or bank login to claim a reward."
        ],
        scammerWants: "They want an advance payment or personal and financial details they can misuse.",
        identify: [
          "Ask yourself whether you entered the contest.",
          "Look up the organiser independently and check its published rules.",
          "Treat requests for codes or passwords as unsafe, whatever the prize."
        ],
        safeAction: "Do not pay or share secrets to claim an unexpected prize. Delete the message and report it to the platform."
      },
      questions: [
        {
          id: "q1",
          prompt: "You receive a message about a prize in a contest you never entered. What should you do?",
          options: ["Pay the release fee", "Treat it as suspicious and verify the organiser independently", "Share an OTP so they can confirm your identity"],
          correctIndex: 1,
          explanation: "An unexpected prize and advance fee are classic warning signs. Do not send money or codes."
        },
        {
          id: "q2",
          prompt: "Which request is never needed to claim a legitimate reward?",
          options: ["Reading the contest rules", "Sharing your banking OTP or PIN", "Checking the organiser's official page"],
          correctIndex: 1,
          explanation: "An OTP or PIN is private. No prize organiser should ask you to disclose it."
        }
      ]
    },
    {
      id: "fake-customer-care",
      title: "Fake Customer Care",
      summary: "Find support safely instead of trusting a random number.",
      duration: 5,
      content: {
        intro: "When a payment or order goes wrong, finding help quickly matters. Scammers know that and may pretend to be customer support.",
        explained: "Fake support accounts or callers claim they can fix a problem, issue a refund, or unblock an account.",
        how: "They may post a fake support number, ask you to install a remote-access app, request a code, or guide you into approving a payment.",
        example: "After seeing a public complaint, a stranger replies with a “support number” and asks you to share your screen for a refund.",
        warningSigns: [
          "A support contact appears only in an unsolicited reply or comment.",
          "The agent asks for an OTP, PIN, password, or remote access.",
          "A refund requires you to approve a payment or install an unfamiliar app."
        ],
        scammerWants: "They want access to your account or device, a payment from you, or private information.",
        identify: [
          "Find support inside the official app or on the organisation's verified website.",
          "Remember that support does not need your password or OTP.",
          "Read every payment approval on your screen before accepting or declining."
        ],
        safeAction: "End an unsolicited support conversation. Remove any remote-access app you installed at someone's request and contact the service through its official channel."
      },
      questions: [
        {
          id: "q1",
          prompt: "A stranger replies to your complaint with a support number and asks for screen access. What now?",
          options: ["Use it because they replied quickly", "Ignore it and contact support through the official app", "Share your OTP so they can diagnose the issue"],
          correctIndex: 1,
          explanation: "Use support details found independently. Never give an unverified person access to your device."
        },
        {
          id: "q2",
          prompt: "What should a genuine support agent never ask you to disclose?",
          options: ["The general problem you are having", "Your password or one-time code", "The app version"],
          correctIndex: 1,
          explanation: "Passwords and one-time codes are private and should never be disclosed to support."
        }
      ]
    },
    {
      id: "qr-code-scams",
      title: "QR Code Scams",
      summary: "Remember what scanning and approving a payment actually does.",
      duration: 4,
      content: {
        intro: "QR codes are handy shortcuts, but you cannot always tell where one leads just by looking at its pattern.",
        explained: "A QR code can open a website or fill in payment details. Scanning one does not automatically make the destination safe.",
        how: "A scammer may replace a genuine code with their own, or tell you to scan a code and enter a PIN to receive money.",
        example: "A fictional buyer sends you a QR image and says it will put their payment into your account. The screen instead asks you to approve a payment.",
        warningSigns: [
          "A stranger sends a QR code as the only way to receive money.",
          "The payment screen shows you are sending money, not receiving it.",
          "You are asked to enter your PIN after scanning an unexpected code."
        ],
        scammerWants: "They want you to approve a transfer, visit a fake page, or reveal information.",
        identify: [
          "Check the name and amount shown in your payment app before approving.",
          "Do not enter your PIN to receive money.",
          "Use QR codes only when you trust the source and understand the action."
        ],
        safeAction: "Cancel if the name, amount, or payment direction is unexpected. Ask for another payment method and confirm the money arrived in your own app."
      },
      questions: [
        {
          id: "q1",
          prompt: "A buyer says to scan a QR code and enter your PIN to receive their payment. What is safe?",
          options: ["Enter the PIN quickly", "Cancel; a PIN approves a payment and is not needed to receive money", "Send them your PIN instead"],
          correctIndex: 1,
          explanation: "Do not enter a PIN to receive money. Check what the payment app says the action will do."
        },
        {
          id: "q2",
          prompt: "Before approving a QR-based payment, what should you check?",
          options: ["The recipient and amount shown by your payment app", "Only the colour of the QR code", "Whether the sender says it is safe"],
          correctIndex: 0,
          explanation: "The payment details on your own screen tell you who would receive the money and how much."
        }
      ]
    },
    {
      id: "suspicious-websites",
      title: "Suspicious Websites",
      summary: "Check a site's address and purpose before entering details.",
      duration: 5,
      content: {
        intro: "A website can copy the look of a familiar service. Before entering private details, make sure you reached the real site.",
        explained: "Fake websites imitate sign-in, shopping, banking, or government pages to collect information or money.",
        how: "A link may use a misspelled or extra-long address, or a page may arrive from an unsolicited message. A lock icon only shows an encrypted connection; it does not prove the site is honest.",
        example: "A fictional sale page uses a name similar to a well-known shop and offers a popular phone at an unbelievable price.",
        warningSigns: [
          "The address has a misspelling or extra words that do not fit the service.",
          "The page asks for unusual details or payment outside the normal process.",
          "A message link leads to a page that pressures you to sign in immediately."
        ],
        scammerWants: "They may want your login, card details, personal information, or an advance payment.",
        identify: [
          "Read the address carefully and compare it with a trusted bookmark or official app.",
          "Search for the service independently instead of following a surprise link.",
          "Check payment and return terms before buying from an unfamiliar shop."
        ],
        safeAction: "Close a suspicious page without entering details. If you shared a password, change it on the genuine service and contact your bank if payment information was exposed."
      },
      questions: [
        {
          id: "q1",
          prompt: "A page looks like your bank and asks you to sign in from a text message. What is safest?",
          options: ["Enter your details because the page has a lock icon", "Close it and open your bank's official app or a saved address", "Try a common password first"],
          correctIndex: 1,
          explanation: "A lock icon does not establish that a site is genuine. Use a known, trusted route to your bank."
        },
        {
          id: "q2",
          prompt: "What can a lock icon in a browser address bar tell you?",
          options: ["The site is definitely trustworthy", "The connection is encrypted, but the site still needs verification", "The site is owned by your bank"],
          correctIndex: 1,
          explanation: "Encryption protects the connection, but scammers can also use encrypted websites."
        }
      ]
    },
    {
      id: "dangerous-attachments",
      title: "Dangerous Attachments",
      summary: "Treat unexpected files and downloads with care.",
      duration: 4,
      content: {
        intro: "Files can be useful, but an unexpected attachment may be unsafe even when its message sounds convincing.",
        explained: "A harmful file can try to install unwanted software, steal information, or change how a device behaves.",
        how: "Scammers may disguise a file as an invoice, delivery notice, job document, or photo. They may urge you to enable extra permissions or install an app.",
        example: "An unexpected email claims an attached “delivery receipt” must be opened today, though you have not ordered anything.",
        warningSigns: [
          "You were not expecting the file or do not recognise the sender.",
          "The message asks you to bypass a device warning or enable extra features.",
          "A download comes from an unfamiliar page or asks you to install an unknown app."
        ],
        scammerWants: "They may want to install harmful software or trick you into revealing information.",
        identify: [
          "Confirm the sender and reason for the file using a known channel.",
          "Use your device's built-in protections and keep software updated.",
          "Ask for help if a file asks you to change security settings."
        ],
        safeAction: "Do not open or install an unexpected file. Delete it or report it. If you already installed something suspicious, disconnect from sensitive accounts and seek trusted technical help."
      },
      questions: [
        {
          id: "q1",
          prompt: "An unexpected file asks you to bypass a security warning. What should you do?",
          options: ["Bypass it so you can read the file", "Stop and verify the file with the sender through a known channel", "Forward it to a group chat"],
          correctIndex: 1,
          explanation: "Security warnings are there to help you. Verify unexpected files before opening or installing them."
        },
        {
          id: "q2",
          prompt: "A good first check before opening an attachment is to ask:",
          options: ["Was I expecting this file, and can I verify who sent it?", "Does the file name sound official?", "Can I open it faster on another device?"],
          correctIndex: 0,
          explanation: "A believable filename is easy to invent. Confirm the sender and context first."
        }
      ]
    },
    {
      id: "social-engineering",
      title: "Social Engineering",
      summary: "Notice when someone uses emotions to push you past your checks.",
      duration: 5,
      content: {
        intro: "Social engineering means manipulating a person into doing something unsafe. It relies on feelings and trust, not just technology.",
        explained: "A scammer may use fear, excitement, kindness, authority, or embarrassment to make a request seem hard to question.",
        how: "They often create urgency, ask for secrecy, or pretend to be someone in charge. A calm pause can break the pressure and give you time to verify.",
        example: "A fictional caller says they are from an official office, demands secrecy, and insists you transfer money to avoid a made-up penalty.",
        warningSigns: [
          "You are told to keep the request secret or not consult anyone.",
          "A caller uses fear or authority to rush a payment.",
          "A stranger offers unusually generous help and asks for access or personal details."
        ],
        scammerWants: "They want you to act before thinking: sending money, sharing secrets, or giving access.",
        identify: [
          "Notice how the request makes you feel: rushed, afraid, or unusually excited.",
          "Separate the emotion from the facts and verify the claim independently.",
          "Ask a trusted person for a second opinion, especially if secrecy is demanded."
        ],
        safeAction: "Pause, end the conversation if needed, and verify through an official contact method. Real emergencies do not require you to share passwords or codes."
      },
      questions: [
        {
          id: "q1",
          prompt: "A caller demands secrecy and says you must transfer money to avoid an immediate penalty. What is a safe response?",
          options: ["Transfer it before the deadline", "Pause and verify the claim through an official contact method", "Keep quiet and follow every instruction"],
          correctIndex: 1,
          explanation: "Secrecy and urgent threats are pressure tactics. Verify independently and ask someone you trust for help."
        },
        {
          id: "q2",
          prompt: "What is a useful way to spot social engineering?",
          options: ["Notice pressure or strong emotion, then slow down and check facts", "Trust every confident-sounding caller", "Share a code to prove you are cooperative"],
          correctIndex: 0,
          explanation: "Recognising urgency, fear, or secrecy gives you a moment to verify before acting."
        }
      ]
    }
  ];
})();
