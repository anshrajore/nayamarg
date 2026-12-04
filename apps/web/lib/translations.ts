import type { AppLang } from "./LanguageContext";

export interface SiteCopy {
  nav: {
    home: string;
    employers: string;
    findWork: string;
    howItWorks: string;
    featuredTalent: string;
    workerPortal: string;
    adminPortal: string;
    signIn: string;
    hireTalent: string;
  };
  hero: {
    badge: string;
    titlePrefix: string;
    titleItalic1: string;
    titleItalic2: string;
    titleSuffix: string;
    subtitle: string;
    ctaEmployer: string;
    ctaWorker: string;
    wageLabel: string;
    vacanciesLabel: string;
    langLabel: string;
    tradesHeading: string;
    verifiedDemand: string;
  };
  howItWorks: {
    eyebrow: string;
    titlePrefix: string;
    titleItalic: string;
    subtitle: string;
    steps: {
      step: string;
      title: string;
      desc: string;
      tag: string;
    }[];
  };
  employer: {
    badge: string;
    titlePrefix: string;
    titleItalic: string;
    subtitle: string;
    tabPipeline: string;
    tabSlots: string;
    filledLabel: string;
    createVacancy: string;
    colCandidate: string;
    colSuitability: string;
    colStage: string;
    colAction: string;
    viewProfile: string;
    openPortal: string;
  };
  worker: {
    badge: string;
    titlePrefix: string;
    titleItalic: string;
    subtitle: string;
    voiceTitle: string;
    voiceSub: string;
    voiceDesc: string;
    trackerTitle: string;
    trackerSub: string;
    verifiedTag: string;
    listenTitle: string;
    listenPlaying: string;
    listenIdle: string;
    voiceTag: string;
    listenJob: string;
    applied: string;
    applyNow: string;
    openWorkerPortal: string;
  };
  footer: {
    getInTouch: string;
    letsStart: string;
    joinPrefix: string;
    joinItalic: string;
    contactBtn: string;
    mission: string;
    explore: string;
    newsletterLabel: string;
    newsletterPlaceholder: string;
    newsletterSuccess: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<AppLang, SiteCopy> = {
  EN: {
    nav: {
      home: "Home",
      employers: "For Employers",
      findWork: "Find Work",
      howItWorks: "How It Works",
      featuredTalent: "Pipeline",
      workerPortal: "Worker Portal",
      adminPortal: "Admin",
      signIn: "Sign In",
      hireTalent: "Hire Talent",
    },
    hero: {
      badge: "Voice-First Industrial Recruitment",
      titlePrefix: "We connect",
      titleItalic1: "the best",
      titleItalic2: "workers",
      titleSuffix: "in this country",
      subtitle:
        "NayaMarg was built on a simple principle: every skilled worker deserves dignified work nearby, and every plant deserves reliable hiring without manual chaos.",
      ctaEmployer: "Hire Verified Talent",
      ctaWorker: "Find Work",
      wageLabel: "WAGE",
      vacanciesLabel: "VACANCIES",
      langLabel: "LANGUAGE",
      tradesHeading: "VERIFIED INDUSTRY TRADES • ACTIVE PIPELINES",
      verifiedDemand: "Verified Demand",
    },
    howItWorks: {
      eyebrow: "END-TO-END PROCESS",
      titlePrefix: "How NayaMarg",
      titleItalic: "Operates",
      subtitle:
        "A structured recruitment lifecycle powered by multilingual voice calls, geospatial radius matching, and strict vacancy accounting.",
      steps: [
        {
          step: "01",
          title: "Employer Submits Vacancy",
          desc: "Define roles, required headcount, wage bracket, shift, and commute radius with immutable requirement tracking.",
          tag: "Structured Planning",
        },
        {
          step: "02",
          title: "PostGIS Radius Discovery",
          desc: "Filters verified workers within the exact commute radius and ranks them by trade skill, experience, and availability.",
          tag: "Location Matching",
        },
        {
          step: "03",
          title: "Sarvam Voice Screening",
          desc: "Conducts clear phone conversations in Hindi, Marathi, or English to confirm interest, wage fit, and shift readiness.",
          tag: "TRAI / DLT Compliant",
        },
        {
          step: "04",
          title: "Employer Reviews & Interviews",
          desc: "Employers receive ready-to-interview shortlists with verified experience and confirmed joining timelines.",
          tag: "Stage-Weighted Pipeline",
        },
        {
          step: "05",
          title: "Joining Confirmation & Closure",
          desc: "Positions are marked filled only upon verified joining confirmation. Outreach auto-pauses when target coverage is met.",
          tag: "Slot Reservations",
        },
      ],
    },
    employer: {
      badge: "NayaMarg for Employers • Desktop-First Workspace",
      titlePrefix: "Recruitment Workspace &",
      titleItalic: "Candidate Pipeline",
      subtitle:
        "Manage vacancies, review pre-screened worker shortlists, schedule interviews, and track joining outcomes without manual spreadsheets.",
      tabPipeline: "Candidate Pipeline",
      tabSlots: "10 Vacancy Slots",
      filledLabel: "FILLED / VACANCIES",
      createVacancy: "Create Vacancy",
      colCandidate: "Candidate",
      colSuitability: "Suitability & Distance",
      colStage: "Recruitment Stage",
      colAction: "Action",
      viewProfile: "View Profile",
      openPortal: "Open Employer Workspace",
    },
    worker: {
      badge: "NayaMarg for Workers • Mobile-First & Multilingual",
      titlePrefix: "Accessible Jobs &",
      titleItalic: "Voice Assistance",
      subtitle:
        "No complicated forms. Verify via mobile OTP, listen to job details in Hindi or Marathi, speak directly on call, and track your joining status.",
      voiceTitle: "Voice-First Experience (Sarvam Voice)",
      voiceSub: "Speak naturally in your mother tongue",
      voiceDesc:
        "Workers don't need to read long job descriptions. Our voice system calls and explains salary, location, shift, and plant details clearly.",
      trackerTitle: "Transparent Application Tracker",
      trackerSub: "Clear progress at every stage",
      verifiedTag: "Verified",
      listenTitle: "Listen to Job Details",
      listenPlaying: "Playing audio summary...",
      listenIdle: "Hear full shift & wage details in 1 tap",
      voiceTag: "VOICE CALL",
      listenJob: "Listen",
      applied: "Applied ✓",
      applyNow: "Express Interest",
      openWorkerPortal: "Open Worker Dashboard",
    },
    footer: {
      getInTouch: "GET IN TOUCH",
      letsStart: "Let's start",
      joinPrefix: "Join the",
      joinItalic: "Platform",
      contactBtn: "Get in touch",
      mission:
        "We connect skilled workers to dignified industrial jobs through accessible multilingual voice outreach, helping employers hire reliably.",
      explore: "Explore NayaMarg",
      newsletterLabel: "Stay updated with hiring insights",
      newsletterPlaceholder: "Enter your work email...",
      newsletterSuccess: "Subscribed to NayaMarg updates.",
      copyright: "NayaMarg Technologies Pvt. Ltd. © 2026. All Rights Reserved.",
    },
  },
  HI: {
    nav: {
      home: "होम",
      employers: "नियोक्ता",
      findWork: "काम खोजें",
      howItWorks: "कैसे काम करता है",
      featuredTalent: "पाइपलाइन",
      workerPortal: "कामगार पोर्टल",
      adminPortal: "एडमिन",
      signIn: "साइन इन",
      hireTalent: "भर्ती शुरू करें",
    },
    hero: {
      badge: "वॉइस-फर्स्ट इंडस्ट्रियल भर्ती",
      titlePrefix: "हम देश के",
      titleItalic1: "सबसे बेहतरीन",
      titleItalic2: "कामगारों",
      titleSuffix: "को सही काम से जोड़ते हैं",
      subtitle:
        "नयामार्ग एक सरल सोच से बना है: हर मेहनती कामगार को पास में सम्मानजनक काम मिले, और हर नियोक्ता को बिना झंझट सही स्टाफ मिले।",
      ctaEmployer: "सत्यापित कामगार चुनें",
      ctaWorker: "नौकरी खोजें",
      wageLabel: "वेतन",
      vacanciesLabel: "पद",
      langLabel: "भाषा",
      tradesHeading: "सत्यापित औद्योगिक ट्रेड • सक्रिय पाइपलाइन",
      verifiedDemand: "सत्यापित मांग",
    },
    howItWorks: {
      eyebrow: "संपूर्ण प्रक्रिया",
      titlePrefix: "नयामार्ग कैसे",
      titleItalic: "काम करता है",
      subtitle:
        "बहुभाषी वॉइस कॉल, लोकेशन रेडियस मैचिंग और सटीक वैकेंसी ट्रैकिंग पर आधारित पूरी भर्ती प्रक्रिया।",
      steps: [
        {
          step: "01",
          title: "नियोक्ता वैकेंसी दर्ज करता है",
          desc: "पद, आवश्यक संख्या, वेतन, शिफ्ट और दूरी की सीमा तय करें।",
          tag: "सुनिश्चित योजना",
        },
        {
          step: "02",
          title: "नजदीकी कामगारों की खोज",
          desc: "सिस्टम तय दूरी के भीतर सत्यापित कामगारों को कौशल और अनुभव के आधार पर रैंक करता है।",
          tag: "लोकेशन मैचिंग",
        },
        {
          step: "03",
          title: "सरवम वॉइस स्क्रीनिंग कॉल",
          desc: "हिंदी, मराठी या अंग्रेजी में सरल फोन कॉल द्वारा वेतन, शिफ्ट और उपलब्धता की पुष्टि।",
          tag: "TRAI / DLT अनुपालित",
        },
        {
          step: "04",
          title: "नियोक्ता समीक्षा और इंटरव्यू",
          desc: "सत्यापित अनुभव और जॉइनिंग की तारीख के साथ तैयार शॉर्टलिस्ट प्राप्त करें।",
          tag: "स्टेज पाइपलाइन",
        },
        {
          step: "05",
          title: "जॉइनिंग पुष्टि और समापन",
          desc: "जॉइनिंग पक्की होने पर ही पद भरा हुआ माना जाता है और कॉलिंग अपने आप रुक जाती है।",
          tag: "स्लॉट आरक्षण",
        },
      ],
    },
    employer: {
      badge: "नियोक्ताओं के लिए नयामार्ग • डेस्कटॉप वर्कस्पेस",
      titlePrefix: "भर्ती वर्कस्पेस और",
      titleItalic: "उम्मीदवार पाइपलाइन",
      subtitle:
        "बिना मैनुअल शीट के वैकेंसी संभालें, सत्यापित कामगारों की सूची देखें, इंटरव्यू तय करें और जॉइनिंग ट्रैक करें।",
      tabPipeline: "उम्मीदवार पाइपलाइन",
      tabSlots: "10 वैकेंसी स्लॉट",
      filledLabel: "भरे गए / कुल पद",
      createVacancy: "नई वैकेंसी बनाएं",
      colCandidate: "उम्मीदवार",
      colSuitability: "उपयुक्तता व दूरी",
      colStage: "भर्ती चरण",
      colAction: "कार्रवाई",
      viewProfile: "प्रोफ़ाइल देखें",
      openPortal: "नियोक्ता पोर्टल खोलें",
    },
    worker: {
      badge: "कामगारों के लिए नयामार्ग • मोबाइल-फर्स्ट व बहुभाषी",
      titlePrefix: "आसान नौकरियां और",
      titleItalic: "वॉइस सहायता",
      subtitle:
        "कोई कठिन फॉर्म नहीं। मोबाइल OTP से सत्यापन करें, हिंदी या मराठी में नौकरी सुनें, कॉल पर बात करें और जॉइनिंग देखें।",
      voiceTitle: "वॉइस-फर्स्ट अनुभव (सरवम वॉइस)",
      voiceSub: "अपनी मातृभाषा में सहज बात करें",
      voiceDesc:
        "लंबा विवरण पढ़ने की जरूरत नहीं। हमारी वॉइस कॉल सेवा आपको वेतन, स्थान, शिफ्ट और कंपनी की जानकारी समझाती है।",
      trackerTitle: "पारदर्शी आवेदन ट्रैकर",
      trackerSub: "हर चरण की स्पष्ट जानकारी",
      verifiedTag: "सत्यापित",
      listenTitle: "बोलकर नौकरी सुनें",
      listenPlaying: "ऑडियो चल रहा है...",
      listenIdle: "1 क्लिक में वेतन और शिफ्ट की जानकारी सुनें",
      voiceTag: "वॉइस कॉल",
      listenJob: "विवरण सुनें",
      applied: "आवेदन भेजा गया ✓",
      applyNow: "रुचि व्यक्त करें",
      openWorkerPortal: "कामगार डैशबोर्ड खोलें",
    },
    footer: {
      getInTouch: "संपर्क करें",
      letsStart: "शुरू करें",
      joinPrefix: "प्लेटफॉर्म से",
      joinItalic: "जुड़ें",
      contactBtn: "संपर्क करें",
      mission:
        "हम बहुभाषी वॉइस कॉल के माध्यम से कुशल कामगारों को सम्मानजनक रोजगार से जोड़ते हैं और कंपनियों को भरोसेमंद भर्ती देते हैं।",
      explore: "नयामार्ग एक्सप्लोर करें",
      newsletterLabel: "भर्ती अपडेट प्राप्त करें",
      newsletterPlaceholder: "अपना ईमेल दर्ज करें...",
      newsletterSuccess: "नयामार्ग अपडेट के लिए सदस्यता सफल।",
      copyright: "NayaMarg Technologies Pvt. Ltd. © 2026. सर्वाधिकार सुरक्षित।",
    },
  },
  MR: {
    nav: {
      home: "मुख्यपृष्ठ",
      employers: "नियोक्ते",
      findWork: "काम शोधा",
      howItWorks: "कार्यपद्धती",
      featuredTalent: "पाइपलाइन",
      workerPortal: "कामगार पोर्टल",
      adminPortal: "अॅडमिन",
      signIn: "साइन इन",
      hireTalent: "भरती सुरू करा",
    },
    hero: {
      badge: "व्हॉइस-फर्स्ट औद्योगिक भरती",
      titlePrefix: "आम्ही देशातील",
      titleItalic1: "सर्वोत्तम",
      titleItalic2: "कामगारांना",
      titleSuffix: "योग्य कामाशी जोडतो",
      subtitle:
        "नयामार्ग एका साध्या विचारावर आधारित आहे: प्रत्येक मेहनती कामगाराला जवळच सन्मानाचे काम मिळावे आणि प्रत्येक कंपनीला विनासायास योग्य कर्मचारी मिळावेत.",
      ctaEmployer: "पडताळलेले कामगार निवडा",
      ctaWorker: "नोकरी शोधा",
      wageLabel: "पगार",
      vacanciesLabel: "जागा",
      langLabel: "भाषा",
      tradesHeading: "पडताळलेले औद्योगिक ट्रेड • सक्रिय पाइपलाइन",
      verifiedDemand: "पडताळलेली मागणी",
    },
    howItWorks: {
      eyebrow: "संपूर्ण प्रक्रिया",
      titlePrefix: "नयामार्ग कसे",
      titleItalic: "काम करते",
      subtitle:
        "बहुभाषी व्हॉइस कॉल, लोकेशन रेडियस मॅचिंग आणि अचूक व्हॅकन्सी ट्रॅकिंगवर आधारित संपूर्ण भरती प्रक्रिया.",
      steps: [
        {
          step: "01",
          title: "नियोक्ता मागणी नोंदवतो",
          desc: "पद, आवश्यक संख्या, पगार, शिफ्ट आणि प्रवास अंतर निश्चित करा.",
          tag: "नियोजनबद्ध भरती",
        },
        {
          step: "02",
          title: "जवळच्या कामगारांचा शोध",
          desc: "सिस्टम दिलेल्या अंतरातील पडताळलेल्या कामगारांची कौशल्य आणि अनुभवानुसार निवड करते.",
          tag: "लोकेशन मॅचिंग",
        },
        {
          step: "03",
          title: "सरवम व्हॉइस स्क्रीनिंग कॉल",
          desc: "मराठी, हिंदी किंवा इंग्रजीतून थेट फोन कॉलद्वारे पगार, शिफ्ट आणि उपलब्धतेची खात्री.",
          tag: "TRAI / DLT प्रमाणित",
        },
        {
          step: "04",
          title: "नियोक्ता तपासणी व मुलाखत",
          desc: "पडताळलेला अनुभव आणि जॉइनिंगच्या तारखेसह तयार उमेदवार यादी मिळवा.",
          tag: "स्टेज पाइपलाइन",
        },
        {
          step: "05",
          title: "जॉइनिंग निश्चिती व पूर्णता",
          desc: "कामगार रुजू झाल्यावरच जागा भरली जाते आणि पुढील कॉलिंग आपोआप थांबते.",
          tag: "स्लॉट आरक्षण",
        },
      ],
    },
    employer: {
      badge: "नियोक्त्यांसाठी नयामार्ग • डेस्कटॉप वर्कस्पेस",
      titlePrefix: "भरती वर्कस्पेस आणि",
      titleItalic: "उमेदवार पाइपलाइन",
      subtitle:
        "स्प्रेडशीटशिवाय जागा व्यवस्थापित करा, पडताळलेल्या कामगारांची यादी पहा, मुलाखती ठरवा आणि जॉइनिंग ट्रॅक करा.",
      tabPipeline: "उमेदवार पाइपलाइन",
      tabSlots: "१० व्हॅकन्सी स्लॉट्स",
      filledLabel: "भरलेल्या / एकूण जागा",
      createVacancy: "नवीन मागणी नोंदवा",
      colCandidate: "उमेदवार",
      colSuitability: "योग्यता व अंतर",
      colStage: "भरती टप्पा",
      colAction: "कृती",
      viewProfile: "प्रोफाइल पहा",
      openPortal: "नियोक्ता पोर्टल उघडा",
    },
    worker: {
      badge: "कामगारांसाठी नयामार्ग • मोबाइल-फर्स्ट आणि बहुभाषी",
      titlePrefix: "सोप्या नोकऱ्या आणि",
      titleItalic: "व्हॉइस मदत",
      subtitle:
        "अवघड फॉर्म नाहीत. मोबाइल OTP ने पडताळणी करा, मराठी किंवा हिंदीत नोकरी ऐका, कॉलवर बोला आणि जॉइनिंग तपासा.",
      voiceTitle: "व्हॉइस-फर्स्ट अनुभव (सरवम व्हॉइस)",
      voiceSub: "तुमच्या मातृभाषेत सहज बोला",
      voiceDesc:
        "मोठी माहिती वाचण्याची गरज नाही. आमची व्हॉइस कॉल सेवा तुम्हाला पगार, ठिकाण, शिफ्ट आणि कंपनीची माहिती स्पष्ट सांगते.",
      trackerTitle: "पारदर्शक अर्ज ट्रॅकर",
      trackerSub: "प्रत्येक टप्प्याची अचूक माहिती",
      verifiedTag: "पडताळलेले",
      listenTitle: "बोलून नोकरी ऐका",
      listenPlaying: "ऑडिओ सुरू आहे...",
      listenIdle: "१ क्लिकमध्ये पगार आणि शिफ्टची माहिती ऐका",
      voiceTag: "व्हॉइस कॉल",
      listenJob: "माहिती ऐका",
      applied: "अर्ज पाठवला ✓",
      applyNow: "रुची नोंदवा",
      openWorkerPortal: "कामगार डॅशबोर्ड उघडा",
    },
    footer: {
      getInTouch: "संपर्क साधा",
      letsStart: "सुरुवात करूया",
      joinPrefix: "प्लॅटफॉर्मवर",
      joinItalic: "सामील व्हा",
      contactBtn: "संपर्क करा",
      mission:
        "आम्ही बहुभाषी व्हॉइस कॉलद्वारे कुशल कामगारांना सन्मानाच्या रोजगाराशी जोडतो आणि कंपन्यांना विश्वासार्ह भरती सेवा देतो.",
      explore: "नयामार्ग एक्सप्लोर करा",
      newsletterLabel: "भरती विषयक अपडेट्स मिळवा",
      newsletterPlaceholder: "तुमचा ईमेल टाका...",
      newsletterSuccess: "नयामार्ग अपडेट्ससाठी नोंदणी यशस्वी.",
      copyright: "NayaMarg Technologies Pvt. Ltd. © 2026. सर्व हक्क राखीव.",
    },
  },
};
