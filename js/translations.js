// Translation Dictionary for Israel's Bilingual Portfolio Website
// Loaded as a global script (no ES6 module export to avoid CORS blockers)

window.translations = {
  en: {
    // Splash screen
    splash_title: "Israel, B.S.N, M.H.A",
    splash_subtitle: "Professional Nurse & Health Systems Manager Portfolio",
    splash_choose: "Choose Your Language / בחר שפה",
    
    // Brand Logo Name
    brand_name: "ישראלי",
    
    // Navbar
    nav_home: "Home",
    nav_about: "About",
    nav_resume: "Resume",
    nav_services: "Services",
    nav_creations: "Creations",
    nav_contact: "Contact",
    hire_me: "Contact",
    
    // Hero
    hero_title: "Hi, I'm <span>Israel</span>",
    hero_subtitle: "B.S.N, M.H.A",
    hero_desc: "A dedicated nurse providing advanced nursing care and home visits, alongside routine clinical operations, bringing rich hospital experience and a high level of service orientation directly to the patient's home.",
    hero_cta_contact: "Get In Touch",
    hero_cta_services: "Explore Services",
    
    // Credentials
    cred_rn: "Bachelor of Science in Nursing (B.S.N)",
    cred_mha: "M.H.A (Master of Health Administration)",
    cred_spec: "Clinical experience in internal medicine",
    cred_tech: "Clinical Technology Operations",
    
    // About
    about_badge: "Biography",
    about_title: "About Israel",
    about_subtitle: "Clinical Care and Health Systems Practice",
    about_text: "Israel is a highly dedicated nurse holding a Master of Health Administration (M.H.A) and a Bachelor of Science in Nursing (B.S.N). Specializing in internal medicine ward duties, home nursing interventions, and clinical management workflows, Israel focuses on providing comprehensive patient care and operational support across health services.",
    about_stat_rn: "B.S.N Degree",
    about_stat_mha: "Master of Health Admin",
    
    // Resume
    resume_badge: "Curriculum Vitae",
    resume_title: "Professional Resume",
    resume_subtitle: "Education, clinical practice history, and management credentials.",
    resume_exp_title: "Experience",
    resume_edu_title: "Education",
    resume_pdf_btn: "Open CV (PDF)",
    
    // Services
    services_badge: "What I Do",
    services_title: "Clinical Services",
    services_subtitle: "Delivering high-quality healthcare interventions directly to patients in a home environment.",
    
    // Creations
    creations_badge: "Creations",
    creations_title: "Portfolio & Digital Innovation",
    creations_subtitle: "Implementation of digital health innovation and technology solutions within clinical workflows.",
    
    // Contact
    contact_badge: "Get In Touch",
    contact_title: "At your service",
    contact_subtitle: "Reach out for community nursing care, home visits, or health systems inquiries.",
    contact_connect: "Let's connect",
    contact_connect_desc: "Feel free to message me regarding shifts, home care visits, or Dreemcare inquiries.",
    contact_label_email: "Email",
    contact_label_phone: "Phone",
    contact_label_whatsapp: "WhatsApp",
    contact_form_name: "Full Name",
    contact_form_email: "Email Address",
    contact_form_msg: "Your Message",
    contact_form_send: "Send Message",
    contact_form_placeholder_name: "e.g. John Doe",
    contact_form_placeholder_email: "e.g. john@example.com",
    contact_form_placeholder_msg: "Describe the care services or inquiry required...",
    
    // Validation Errors
    error_name: "Name is required.",
    error_email: "Please enter a valid email address.",
    error_message: "Message must be at least 10 characters long.",
    
    // Success panel
    success_title: "Email Draft Opened!",
    success_desc: "Your inquiry details have been opened in your email app. Please click the Send button in your email application to complete and send your message to Israel.",
    success_reset: "Back to Edit Inquiry",
    
    // Footer
    footer_desc: "Providing high-acuity internal medicine nursing care, clinical practice, and custom digital tools to maximize patients' well-being and clinical efficiency.",
    footer_copy: "&copy; 2026 Israel. All rights reserved. All licensing standards registered under MOH protocols.",
    
    // Timeline Arrays (Rendered dynamically)
    timeline: [
      {
        type: "experience",
        period: "November 2024 – Present",
        title: "Registered Nurse (B.S.N)",
        org: "Internal Medicine, Shaare Zedek Medical Center",
        desc: "Providing advanced, comprehensive clinical care for patients with complex medical conditions. Managing and monitoring personalized care plans in collaboration with a multidisciplinary healthcare team. Implementing digital health innovation and technology solutions within clinical workflows to enhance operational efficiency, while ensuring continuity of care and adhering to the highest professional standards during routine and emergency medical situations.",
        skills: ["Internal Medicine Shaare Zedek"]
      },
      {
        type: "experience",
        period: "September 2025 – Present",
        title: "Registered Nurse (B.S.N)",
        org: "Home Care Nursing Services (Dreemcare)",
        desc: "Providing advanced, private nursing services at the patient's home. Managing personalized care, clinical monitoring, and executing complex procedures in a home environment while maintaining strict professional standards.",
        skills: ["Private Nursing Services"]
      },
      {
        type: "experience",
        period: "2023 – 2024",
        title: "Nursing Student",
        org: "Hematology and Bone Marrow Transplant Department, Shaare Zedek Medical Center",
        desc: "Providing direct nursing care, including supportive therapeutic care for hematology and oncology patients, strict monitoring of vital signs, and routine assessments. Ensuring infection prevention and patient safety by working under strict isolation protocols and maintaining a sterile, protected environment tailored for immunocompromised patients. Assisting in clinical procedures and providing support to nurses and physicians during invasive and departmental procedures.",
        skills: ["Hematology Shaare Zedek"]
      },
      {
        type: "education",
        period: "Graduated: 2026",
        title: "Master of Health Administration (M.H.A)",
        org: "College of Law and Business",
        desc: "Academic training in systemic healthcare perspectives, resource management, quality in medicine, and health policy.",
        skills: ["Health Systems Management"]
      },
      {
        type: "education",
        period: "Graduated: 2024",
        title: "Bachelor of Science in Nursing (B.S.N)",
        org: "Jerusalem College of Technology (Machon Lev)",
        desc: "Comprehensive clinical and academic training in nursing science.",
        skills: ["Registered Nurse"]
      }
    ],
    
    // Services Array
    services: [
      {
        icon: "heart",
        title: "Home Visit Nursing",
        desc: "Professional, clean, and compassionate clinical care directly in the patient's home.",
        details: [
          "Medical record and medication monitoring.",
          "Catheter and drain care (Urinary, NGT, PEG, drains).",
          "Palliative and end-of-life support.",
          "Wound care, complex dressings, and removal of sutures and staples.",
          "Clinical follow-up, monitoring, and patient assessment.",
          "Administration of medications, injections, and infusions in a home environment."
        ]
      }
    ],
    
    // Creations Array
    creations: [
      {
        category: "AI & Media",
        title: "AI-Assisted Nursing Training",
        desc: "Developed automated, highly engaging AI-assisted video presentations and interactive tutorials for nursing staff onboarding, covering emergency drug administration and sterilization protocols.",
        tags: ["Interactive Learning"]
      },
      {
        category: "Digital Health Tools",
        title: "Custom Protocol AI Assistant",
        desc: "Designed a tailored clinical assistant tool utilizing local vector indexing. It allows nurses to ask natural language questions regarding local medical protocols and receive verified, source-cited guideline answers instantly.",
        tags: ["AI-Supported Tool Development"]
      }
    ]
  },
  
  he: {
    // Splash screen
    splash_title: "ישראל, B.S.N, M.H.A",
    splash_subtitle: "תיק עבודות מקצועי - אח מוסמך ומנהל מערכות בריאות",
    splash_choose: "בחר שפה / Choose Your Language",
    
    // Brand Logo Name
    brand_name: "ישראלי",
    
    // Navbar
    nav_home: "בית",
    nav_about: "אודות",
    nav_resume: "קורות חיים",
    nav_services: "שירותים",
    nav_creations: "פיתוחים ומיזמים",
    nav_contact: "צור קשר",
    hire_me: "יצירת קשר",
    
    // Hero
    hero_title: "שלום, אני <span>ישראל</span>",
    hero_subtitle: "B.S.N, M.H.A",
    hero_desc: "אח מסור המעניק שירותי סיעוד מתקדמים וביקורי בית, תפעול קליני שוטף, תוך הבאת ניסיון בית חולים עשיר ותודעת שירות גבוהה ישירות לבית המטופל.",
    hero_cta_contact: "צור קשר",
    hero_cta_services: "השירותים שלי",
    
    // Credentials
    cred_rn: "בוגר תואר ראשון בסיעוד (B.S.N)",
    cred_mha: "מוסמך בניהול מערכות בריאות (M.H.A)",
    cred_spec: "בעל ניסיון קליני במערך פנימית",
    cred_tech: "תפעול טכנולוגיות בריאות דיגיטלית",
    
    // About
    about_badge: "ביוגרפיה מקצועית",
    about_title: "על ישראל",
    about_subtitle: "עשייה קלינית וניהול מערכות בריאות בשטח",
    about_text: "ישראל הוא אח מוסמך בעל תואר שני בניהול מערכות בריאות (M.H.A) ותואר ראשון בסיעוד (B.S.N). עם התמחות ברפואה פנימית, טיפול קהילתי ותפעול קליני, ישראל ממוקד במתן טיפול סיעודי כוללני ומקצועי וניהול קליני שוטף במערך הבריאות.",
    about_stat_rn: "תואר B.S.N",
    about_stat_mha: "ניהול מערכות בריאות",
    
    // Resume
    resume_badge: "קורות חיים מקצועיים",
    resume_title: "ניסיון והשכלה",
    resume_subtitle: "פירוט של מסלול ההשכלה, הניסיון הקליני וההסמכות הניהוליות.",
    resume_exp_title: "ניסיון מקצועי",
    resume_edu_title: "השכלה אקדמית",
    resume_pdf_btn: "פתיחת קו\"ח ב-PDF",
    
    // Services
    services_badge: "סל שירותים",
    services_title: "שירותים קליניים",
    services_subtitle: "מתן מענה וטיפול סיעודי מקצועי, בטוח ומסור בסביבתו הביתית והטבעית של המטופל.",
    
    // Creations
    creations_badge: "פיתוחים וחדשנות",
    creations_title: "פרויקטים דיגיטליים וחדשנות קלינית",
    creations_subtitle: "הטמעה של פתרונות טכנולוגיים וחדשנות בבריאות דיגיטלית בתוך תהליכי עבודה קליניים.",
    
    // Contact
    contact_badge: "יצירת קשר",
    contact_title: "אשמח לעמוד לשירותכם",
    contact_subtitle: "צרו קשר לתיאום ביקורי בית סיעודיים, טיפול בבית או בירורים קליניים.",
    contact_connect: "בואו נתחבר",
    contact_connect_desc: "פנו אליי לתיאום ביקורי בית, תוכניות טיפול אישיות או בירורים לגבי שירותי דרימקייר.",
    contact_label_email: "דואר אלקטרוני",
    contact_label_phone: "טלפון",
    contact_label_whatsapp: "וואטסאפ",
    contact_form_name: "שם מלא",
    contact_form_email: "כתובת אימייל",
    contact_form_msg: "תוכן הפנייה",
    contact_form_send: "שלח הודעה",
    contact_form_placeholder_name: "לדוגמה: ישראל כהן",
    contact_form_placeholder_email: "לדוגמה: israel@example.com",
    contact_form_placeholder_msg: "פרטו כאן לגבי השירות הסיעודי או הייעוץ הנדרש...",
    
    // Validation Errors
    error_name: "נא להזין שם מלא.",
    error_email: "נא להזין כתובת אימייל תקינה.",
    error_message: "הודעת הפנייה חייבת להכיל לפחות 10 תווים.",
    
    // Success panel
    success_title: "הפנייה נפתחה בתוכנת המייל!",
    success_desc: "פרטי הפנייה שלך נפתחו כטיוטה חדשה במייל. אנא לחץ על כפתור השליחה (Send) בתוכנת המייל שלך כדי להשלים את הפנייה ולשלוח אותה לישראל.",
    success_reset: "חזרה לעריכת הפנייה",
    
    // Footer
    footer_desc: "מתן שירותי סיעוד מורכבים ברפואה פנימית, ליווי קליני, ושימוש בכלים טכנולוגיים מתקדמים לשיפור רווחת המטופל ויעילות הטיפול.",
    footer_copy: "&copy; 2026 ישראל. כל הזכויות שמורות. כלל סטנדרטי הטיפול מבוצעים תחת רישוי והנחיות משרד הבריאות.",
    
    // Timeline Arrays (Rendered dynamically)
    timeline: [
      {
        type: "experience",
        period: "נובמבר 2024 – הווה",
        title: "אח מוסמך (B.S.N)",
        org: "מחלקה פנימית, המרכז הרפואי \"שערי צדק\"",
        desc: "מתן טיפול קליני מתקדם וכוללני במטופלים מורכבים במערך הפנימי, תוך ניהול, בנייה ומעקב אחר תוכניות טיפול אישיות בשיתוף פעולה עם צוות רב-מקצועי. קידום והטמעת כלים דיגיטליים וחדשנות טכנולוגית לשיפור ויעילות של תהליכי עבודה קליניים, תוך הבטחת רצף טיפולי בסטנדרטים מקצועיים קפדניים והתמודדות שוטפת עם מצבי חירום רפואיים.",
        skills: ["פנימית שערי צדק"]
      },
      {
        type: "experience",
        period: "ספטמבר 2025 – הווה",
        title: "אח מוסמך (B.S.N)",
        org: "שירותי סיעוד וביקורי בית (Dreemcare)",
        desc: "מתן שירותי סיעוד פרטיים ומתקדמים בבית המטופל. ניהול טיפול אישי, מעקב קליני וביצוע פרוצדורות מורכבות בסביבה הביתית תוך שמירה על סטנדרטים מקצועיים מחמירים.",
        skills: ["שירותי סיעוד פרטי"]
      },
      {
        type: "experience",
        period: "2023 – 2024",
        title: "סטודנט לאחיוּת (סיעוד)",
        org: "מחלקת המטולוגיה והשתלות מח עצם, המרכז הרפואי \"שערי צדק\"",
        desc: "טיפול סיעודי ישיר הכולל מתן מענה טיפולי תומך לחולים המטולוגיים ואונקולוגיים, מעקב קפדני אחר מדדים חיוניים וביצוע אומדנים שוטפים. מניעת זיהומים ובטיחות המטופל על ידי עבודה תחת נהלי בידוד מחמירים ושמירה על סביבה סטרילית ומוגנת, המותאמת למטופלים מדוכאי חיסון. בנוסף, סיוע בפרוצדורות קליניות ומתן תמיכה לאחיות ורופאים בביצוע פעולות פולשניות ופרוצדורות מחלקתיות.",
        skills: ["המטולוגיה שערי צדק"]
      },
      {
        type: "education",
        period: "סיום: 2026",
        title: "תואר שני בניהול מערכות בריאות (M.H.A)",
        org: "המרכז האקדמי למשפט ולעסקים",
        desc: "הכשרה אקדמית בראייה מערכתית, ניהול משאבים, איכות ברפואה ומדיניות בריאות.",
        skills: ["ניהול מערכות בריאות"]
      },
      {
        type: "education",
        period: "סיום: 2024",
        title: "תואר ראשון באחיוּת (סיעוד) (B.S.N)",
        org: "המרכז האקדמי לב",
        desc: "הכשרה קלינית ואקדמית מקיפה בסיעוד.",
        skills: ["אח מוסמך"]
      }
    ],
    
    // Services Array
    services: [
      {
        icon: "heart",
        title: "סיעוד וביקורי בית",
        desc: "טיפול קליני מקצועי, נקי ומסור בסביבה הטבעית והנוחה של המטופל.",
        details: [
          "מעקב תיק רפואי ואיזון תרופתי.",
          "טיפול והחלפת צנתרים (קתטר, זונדה, PEG ונקזים).",
          "טיפול פליאטיבי ותמיכה במצבי סוף חיים.",
          "טיפול בפצעים, חבישות מורכבות והסרת תפרים וסיכות.",
          "מעקב קליני, ניטור ואמדן מצב המטופל.",
          "מתן תרופות, זריקות ועירויים בסביבה ביתית."
        ]
      }
    ],
    
    // Creations Array
    creations: [
      {
        category: "בינה מלאכותית ומדיה",
        title: "הדרכות סיעודיות מבוססות AI",
        desc: "פיתוח סרטוני הדרכה ולומדות אינטראקטיביות מבוססות בינה מלאכותית לקליטת אנשי צוות סיעודי חדשים, המכסים פרוטוקולים חיוניים כגון מתן תרופות חירום וטכניקות סטריליזציה.",
        tags: ["למידה אינטראקטיבית"]
      },
      {
        category: "כלים רפואיים דיגיטליים",
        title: "עוזר AI לפרוטוקולים רפואיים",
        desc: "תכנון ופיתוח כלי סיוע קליני מבוסס אינדקס וקטורי מקומי, המאפשר לאחיות המחלקה לשאול שאלות בשפה חופשית לגבי פרוטוקולים רפואיים מקומיים ולקבל תשובות מדויקות ומגובות במקורות באופן מיידי.",
        tags: ["פיתוח כלי תומך AI"]
      }
    ]
  }
};
