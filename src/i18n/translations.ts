import type { LanguageCode } from '../types';

export interface PortalTranslations {
  brand: {
    name: string;
    shortName: string;
    dualName: string;
    affiliation: string;
    skipToContent: string;
    parallelInscription: string;
  };
  nav: {
    home: string;
    about: string;
    news: string;
    announcements: string;
    events: string;
    publications: string;
    literature: string;
    awards: string;
    gallery: string;
    contact: string;
    search: string;
    cmsPortal: string;
    menuToggle: string;
    closeMenu: string;
    primaryNavLabel: string;
    mobileNavLabel: string;
  };
  language: {
    switchLabel: string;
    english: string;
    urdu: string;
    fallbackToEnglish: string;
    fallbackToUrdu: string;
    englishOnlyNotice: string;
    urduOnlyNotice: string;
  };
  home: {
    announcementsKicker: string;
    announcementsTitle: string;
    announcementsAction: string;
    newsKicker: string;
    newsTitle: string;
    newsAction: string;
    eventsKicker: string;
    eventsTitle: string;
    eventsAction: string;
    publicationsKicker: string;
    publicationsTitle: string;
    publicationsAction: string;
    literatureKicker: string;
    literatureTitle: string;
    literatureAction: string;
    activitiesKicker: string;
    activitiesTitle: string;
    awardsKicker: string;
    awardsTitle: string;
    awardsAction: string;
    galleryKicker: string;
    galleryTitle: string;
    galleryAction: string;
    importantLinksTitle: string;
    leadStoryLabel: string;
    readArticle: string;
    viewNotice: string;
    viewEvent: string;
    viewPublication: string;
    downloadPdf: string;
    openLightbox: string;
    refPrefix: string;
    expiresPrefix: string;
    venueLabel: string;
    timeLabel: string;
    authorLabel: string;
    publisherLabel: string;
    yearLabel: string;
    pagesLabel: string;
    catalogNoLabel: string;
    upcomingLabel: string;
    pastLabel: string;
    minRead: string;
    photosCount: string;
  };
  table: {
    referenceNo: string;
    subjectTitle: string;
    category: string;
    date: string;
    expiry: string;
    action: string;
  };
  pagination: {
    navLabel: string;
    previous: string;
    next: string;
    pageLabel: string;
    ofLabel: string;
    showingLabel: string;
  };
  search: {
    placeholder: string;
    buttonLabel: string;
    modalTitle: string;
    allCategories: string;
    allLanguages: string;
    noResults: string;
    resultsFound: string;
    quickPrompt: string;
    close: string;
    moduleLabels: {
      news: string;
      announcements: string;
      events: string;
      publications: string;
      literature: string;
    };
  };
  modal: {
    close: string;
    downloadAttachment: string;
    simulatedPdfNote: string;
    publishedIn: string;
    previousPhoto: string;
    nextPhoto: string;
  };
  directory: {
    allFilter: string;
    filterByCategory: string;
    searchWithin: string;
    backToHome: string;
    aboutHeading: string;
    aboutIntroTitle: string;
    aboutIntroBody: string;
    visionTitle: string;
    visionBody: string;
    missionTitle: string;
    missionBody: string;
    objectivesTitle: string;
    administrationTitle: string;
    adminChairRole: string;
    adminDirectorRole: string;
    adminCommitteeRole: string;
    configurableInCms: string;
    placeholderNotice: string;
    contactHeading: string;
    contactSubtitle: string;
    formName: string;
    formEmail: string;
    formSubject: string;
    formMessage: string;
    formSubmit: string;
    formSubmittedTitle: string;
    formSubmittedBody: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    mapPlaceholderTitle: string;
    mapPlaceholderDesc: string;
    cmsHeading: string;
    cmsSubtitle: string;
    cmsPhaseNotice: string;
    cmsPhase3Title: string;
    cmsPhase3Desc: string;
    cmsPhase4Title: string;
    cmsPhase4Desc: string;
    cmsReturnPublic: string;
  };
  footer: {
    exploreHeading: string;
    resourcesHeading: string;
    contactHeading: string;
    importantLinksHeading: string;
    accessibilityNote: string;
    copyright: string;
    staffPortalLink: string;
  };
  states: {
    loading: string;
    errorTitle: string;
    retry: string;
    empty: string;
  };
}

export const translations: Record<LanguageCode, PortalTranslations> = {
  en: {
    brand: {
      name: 'Telangana State Urdu Academy',
      shortName: 'TS Urdu Academy',
      dualName: 'Telangana State Urdu Academy · تلنگانہ اسٹیٹ اردو اکیڈمی',
      affiliation: 'Cultural & Literary Institution · Government of Telangana',
      skipToContent: 'Skip to main content',
      parallelInscription: 'تلنگانہ اسٹیٹ اردو اکیڈمی — زبان، ادب اور دکنی تہذیب کا امین',
    },
    nav: {
      home: 'Home',
      about: 'About',
      news: 'News',
      announcements: 'Notices',
      events: 'Events',
      publications: 'Publications',
      literature: 'Literature',
      awards: 'Awards',
      gallery: 'Gallery',
      contact: 'Contact',
      search: 'Search',
      cmsPortal: 'CMS Portal',
      menuToggle: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      primaryNavLabel: 'Primary Navigation',
      mobileNavLabel: 'Mobile Navigation',
    },
    language: {
      switchLabel: 'Select Portal Language',
      english: 'English',
      urdu: 'اردو',
      fallbackToEnglish: 'Displayed in English (Urdu translation in editorial review)',
      fallbackToUrdu: 'Displayed in Urdu (English translation in editorial review)',
      englishOnlyNotice: 'English edition published; Urdu translation in draft',
      urduOnlyNotice: 'Urdu edition published; English translation in draft',
    },
    home: {
      announcementsKicker: 'Official Notice Board',
      announcementsTitle: 'Announcements & Circulars',
      announcementsAction: 'All notices',
      newsKicker: 'Academy Dispatches',
      newsTitle: 'Latest News & Press Releases',
      newsAction: 'All news',
      eventsKicker: 'Cultural Calendar',
      eventsTitle: 'Upcoming Seminars & Mushairas',
      eventsAction: 'Full calendar',
      publicationsKicker: 'Archival Catalogue',
      publicationsTitle: 'Academy Publications',
      publicationsAction: 'Browse catalogue',
      literatureKicker: 'Deccani & Classical Heritage',
      literatureTitle: 'Urdu Literature & Poetry',
      literatureAction: 'Explore literature',
      activitiesKicker: 'Institutional Mandate',
      activitiesTitle: 'Academy Programs & Initiatives',
      awardsKicker: 'Literary Distinction',
      awardsTitle: 'Awards & Achievements',
      awardsAction: 'View recognitions',
      galleryKicker: 'Visual Archive',
      galleryTitle: 'Event & Library Gallery',
      galleryAction: 'All albums',
      importantLinksTitle: 'Important Institutional Resources',
      leadStoryLabel: 'Featured Report',
      readArticle: 'Read full dispatch',
      viewNotice: 'Read notice',
      viewEvent: 'Event details',
      viewPublication: 'View details',
      downloadPdf: 'PDF Attachment',
      openLightbox: 'Inspect photograph',
      refPrefix: 'Ref.',
      expiresPrefix: 'Valid until',
      venueLabel: 'Venue',
      timeLabel: 'Schedule',
      authorLabel: 'Author / Editor',
      publisherLabel: 'Publisher',
      yearLabel: 'Year',
      pagesLabel: 'Pages',
      catalogNoLabel: 'Catalogue No.',
      upcomingLabel: 'Upcoming',
      pastLabel: 'Past Event',
      minRead: 'min read',
      photosCount: 'photographs',
    },
    table: {
      referenceNo: 'Reference No.',
      subjectTitle: 'Notice Title & Summary',
      category: 'Category',
      date: 'Issued',
      expiry: 'Valid Until',
      action: 'Document',
    },
    pagination: {
      navLabel: 'Pagination',
      previous: 'Previous',
      next: 'Next',
      pageLabel: 'Page',
      ofLabel: 'of',
      showingLabel: 'entries',
    },
    search: {
      placeholder: 'Search news, notices, publications, events, or Urdu literature...',
      buttonLabel: 'Search',
      modalTitle: 'Search Academy Portal',
      allCategories: 'All Sections',
      allLanguages: 'All Languages',
      noResults: 'No matching records found for your query.',
      resultsFound: 'matching entries',
      quickPrompt: 'Enter a keyword, reference number, book title, or literary topic to search across published records.',
      close: 'Close search',
      moduleLabels: {
        news: 'News',
        announcements: 'Notice',
        events: 'Event',
        publications: 'Publication',
        literature: 'Literature',
      },
    },
    modal: {
      close: 'Close',
      downloadAttachment: 'Preview / Download PDF',
      simulatedPdfNote: 'Prototype preview: In production, this link serves the authorized PDF document from the Spring Boot media endpoint (/api/media).',
      publishedIn: 'Published',
      previousPhoto: 'Previous photograph',
      nextPhoto: 'Next photograph',
    },
    directory: {
      allFilter: 'All',
      filterByCategory: 'Filter by category',
      searchWithin: 'Filter entries...',
      backToHome: 'Back to Homepage',
      aboutHeading: 'About Telangana State Urdu Academy',
      aboutIntroTitle: 'Institutional Overview',
      aboutIntroBody:
        'Telangana State Urdu Academy serves as an institutional platform dedicated to the preservation, study, publication, and public promotion of Urdu language, classical and contemporary literature, and Deccani cultural heritage across Telangana.',
      visionTitle: 'Vision',
      visionBody:
        'To nurture a vibrant, accessible, and enduring ecosystem for Urdu letters, research, and bilingual scholarship for future generations.',
      missionTitle: 'Mission',
      missionBody:
        'To support writers, libraries, educators, and cultural forums through transparent academic schemes, quality publications, and modern digital outreach.',
      objectivesTitle: 'Core Objectives',
      administrationTitle: 'Administration & Governance',
      adminChairRole: 'Chairperson',
      adminDirectorRole: 'Director / Secretary',
      adminCommitteeRole: 'Editorial & Research Committee',
      configurableInCms: '[Configurable in CMS]',
      placeholderNotice: 'Configurable institutional placeholder — official names, historical dates, and office-bearer details are managed through the Academy CMS.',
      contactHeading: 'Contact the Academy',
      contactSubtitle: 'Reach out for inquiries regarding Urdu publications, academic schemes, library services, and literary events.',
      formName: 'Full Name',
      formEmail: 'Email Address',
      formSubject: 'Subject',
      formMessage: 'Message',
      formSubmit: 'Submit Inquiry',
      formSubmittedTitle: 'Inquiry Recorded (Prototype)',
      formSubmittedBody: 'Your message has been validated in the frontend prototype. In production, this submits to the Academy REST endpoint.',
      addressLabel: 'Office Address',
      phoneLabel: 'Telephone',
      emailLabel: 'Official Email',
      hoursLabel: 'Visiting Hours',
      mapPlaceholderTitle: 'Academy Location Map Placeholder',
      mapPlaceholderDesc: 'Configurable geographic coordinates and interactive campus map will be bound via Site Settings.',
      cmsHeading: 'Academy Content Management System',
      cmsSubtitle: 'Bilingual editorial administration platform architecture (Spring Boot REST API ready).',
      cmsPhaseNotice: 'Phase 1 establishes the Public Portal, Bilingual RTL/LTR Engine, and API-ready Service Contracts. Full CMS editorial modules, rich text editor, approval workflow, media library, and role-based dashboards are scheduled for Phases 3 and 4.',
      cmsPhase3Title: 'Phase 3 Planned Modules',
      cmsPhase3Desc:
        'Admin Dashboard, Bilingual Rich Text Editor (EN/UR), Pages, News, Announcements, Events & Publications CRUD.',
      cmsPhase4Title: 'Phase 4 Planned Modules',
      cmsPhase4Desc:
        'Editorial Workflow (Draft → Review → Publish), Media Library Picker, Dynamic Menu Builder & Role-Based UI.',
      cmsReturnPublic: 'Return to Public Portal',
    },
    footer: {
      exploreHeading: 'Academy Portal',
      resourcesHeading: 'Literary & Academic',
      contactHeading: 'Institutional Office',
      importantLinksHeading: 'Important Links',
      accessibilityNote: 'Designed for bilingual English & Urdu accessibility and responsive reading across devices.',
      copyright: 'Telangana State Urdu Academy. Digital Portal Prototype.',
      staffPortalLink: 'Staff CMS Portal',
    },
    states: {
      loading: 'Loading Academy records...',
      errorTitle: 'Unable to load portal content',
      retry: 'Try again',
      empty: 'No published items are currently available in this section.',
    },
  },
  ur: {
    brand: {
      name: 'تلنگانہ اسٹیٹ اردو اکیڈمی',
      shortName: 'تلنگانہ اردو اکیڈمی',
      dualName: 'تلنگانہ اسٹیٹ اردو اکیڈمی · Telangana State Urdu Academy',
      affiliation: 'ادبی و ثقافتی ادارہ · حکومتِ تلنگانہ',
      skipToContent: 'براہِ راست اصل مواد پر جائیں',
      parallelInscription: 'Telangana State Urdu Academy — Preserving Urdu Letters & Deccani Heritage',
    },
    nav: {
      home: 'صفحہ اول',
      about: 'تعارف',
      news: 'خبریں',
      announcements: 'اعلانات',
      events: 'تقریبات',
      publications: 'مطبوعات',
      literature: 'اردو ادب',
      awards: 'اعزازات',
      gallery: 'گیلری',
      contact: 'رابطہ',
      search: 'تلاش',
      cmsPortal: 'سی ایم ایس پورٹل',
      menuToggle: 'نیویگیشن مینو کھولیں',
      closeMenu: 'مینو بند کریں',
      primaryNavLabel: 'بنیادی نیویگیشن',
      mobileNavLabel: 'موبائل نیویگیشن',
    },
    language: {
      switchLabel: 'پورٹل کی زبان منتخب کریں',
      english: 'English',
      urdu: 'اردو',
      fallbackToEnglish: 'انگریزی میں دستیاب (اردو ترجمہ زیرِ ادارت ہے)',
      fallbackToUrdu: 'اردو میں دستیاب (انگریزی ترجمہ زیرِ ادارت ہے)',
      englishOnlyNotice: 'انگریزی متن شائع شدہ؛ اردو ترجمہ مسودہ میں ہے',
      urduOnlyNotice: 'اردو متن شائع شدہ؛ انگریزی ترجمہ مسودہ میں ہے',
    },
    home: {
      announcementsKicker: 'سرکاری نوٹس بورڈ',
      announcementsTitle: 'اہم اعلانات اور سرکلرز',
      announcementsAction: 'تمام اعلانات',
      newsKicker: 'اکیڈمی کی سرگرمیاں',
      newsTitle: 'تازہ ترین خبریں اور پریس ریلیز',
      newsAction: 'تمام خبریں',
      eventsKicker: 'ثقافتی و ادبی تقویم',
      eventsTitle: 'آئندہ سیمینارز اور مشاعرے',
      eventsAction: 'مکمل تقویم',
      publicationsKicker: 'فہرستِ مطبوعات',
      publicationsTitle: 'اکیڈمی کی مطبوعات',
      publicationsAction: 'تمام کتابیں دیکھیں',
      literatureKicker: 'دکنی اور کلاسیکی ورثہ',
      literatureTitle: 'اردو ادب اور شاعری',
      literatureAction: 'ادبی گوشہ دیکھیں',
      activitiesKicker: 'ادارہ جاتی پروگرام',
      activitiesTitle: 'اکیڈمی کے منصوبے اور سرگرمیاں',
      awardsKicker: 'ادبی اعتراف',
      awardsTitle: 'اعزازات اور کارنامے',
      awardsAction: 'تفصیلات دیکھیں',
      galleryKicker: 'تصویری ذخیرہ',
      galleryTitle: 'تقریبات اور کتب خانہ گیلری',
      galleryAction: 'تمام البمز',
      importantLinksTitle: 'اہم ادارہ جاتی روابط',
      leadStoryLabel: 'نمایاں خبر',
      readArticle: 'مکمل خبر پڑھیں',
      viewNotice: 'اعلان پڑھیں',
      viewEvent: 'تقریب کی تفصیل',
      viewPublication: 'کتاب کی تفصیل',
      downloadPdf: 'پی ڈی ایف دستاویز',
      openLightbox: 'تصویر ملاحظہ کریں',
      refPrefix: 'حوالہ نمبر',
      expiresPrefix: 'آخری تاریخ',
      venueLabel: 'مقام',
      timeLabel: 'اوقات',
      authorLabel: 'مصنف / مرتب',
      publisherLabel: 'ناشر',
      yearLabel: 'سالِ اشاعت',
      pagesLabel: 'صفحات',
      catalogNoLabel: 'کیٹلاگ نمبر',
      upcomingLabel: 'آئندہ تقریب',
      pastLabel: 'گزشتہ تقریب',
      minRead: 'منٹ مطالعہ',
      photosCount: 'تصاویر',
    },
    table: {
      referenceNo: 'حوالہ نمبر',
      subjectTitle: 'اعلان کا عنوان اور خلاصہ',
      category: 'زمرہ',
      date: 'تاریخِ اجرا',
      expiry: 'آخری تاریخ',
      action: 'دستاویز',
    },
    pagination: {
      navLabel: 'صفحہ بندی',
      previous: 'پچھلا',
      next: 'اگلا',
      pageLabel: 'صفحہ',
      ofLabel: 'از',
      showingLabel: 'اندراجات',
    },
    search: {
      placeholder: 'خبریں، اعلانات، مطبوعات، تقریبات یا اردو ادب تلاش کریں...',
      buttonLabel: 'تلاش کریں',
      modalTitle: 'اکیڈمی پورٹل میں تلاش',
      allCategories: 'تمام شعبے',
      allLanguages: 'تمام زبانیں',
      noResults: 'آپ کی تلاش سے متعلق کوئی ریکارڈ نہیں ملا۔',
      resultsFound: 'نتائج دستیاب ہیں',
      quickPrompt: 'شائع شدہ مواد میں تلاش کے لیے کوئی لفظ، حوالہ نمبر، کتاب کا نام یا ادبی موضوع درج کریں۔',
      close: 'تلاش بند کریں',
      moduleLabels: {
        news: 'خبر',
        announcements: 'اعلان',
        events: 'تقریب',
        publications: 'مطبوعہ',
        literature: 'ادب',
      },
    },
    modal: {
      close: 'بند کریں',
      downloadAttachment: 'پی ڈی ایف دیکھیں / ڈاؤن لوڈ کریں',
      simulatedPdfNote: 'پروٹوٹائپ پیش نظارہ: عملی نظام میں یہ لنک اسپرنگ بوٹ میڈیا سروس (/api/media) سے مجاز پی ڈی ایف فراہم کرے گا۔',
      publishedIn: 'اشاعت',
      previousPhoto: 'پچھلی تصویر',
      nextPhoto: 'اگلی تصویر',
    },
    directory: {
      allFilter: 'سب',
      filterByCategory: 'زمرہ کے لحاظ سے فلٹر',
      searchWithin: 'فہرست میں تلاش کریں...',
      backToHome: 'صفحہ اول پر واپس جائیں',
      aboutHeading: 'تلنگانہ اسٹیٹ اردو اکیڈمی کا تعارف',
      aboutIntroTitle: 'ادارہ جاتی تعارف',
      aboutIntroBody:
        'تلنگانہ اسٹیٹ اردو اکیڈمی تلنگانہ بھر میں اردو زبان، کلاسیکی و معاصر ادب اور دکنی تہذیبی ورثے کے تحفظ، مطالعے، اشاعت اور عوامی فروغ کے لیے وقف ایک ریاستی ادبی و ثقافتی ادارہ ہے۔',
      visionTitle: 'نصب العین',
      visionBody:
        'آنے والی نسلوں کے لیے اردو ادب، تحقیق اور دو لسانی علمی مکالمے کا ایک پائیدار اور ہمہ گیر ماحول استوار کرنا۔',
      missionTitle: 'مشن',
      missionBody:
        'شفاف تعلیمی اسکیموں، معیاری مطبوعات اور جدید ڈیجیٹل ذرائع کے توسط سے مصنفین، کتب خانوں، اساتذہ اور ادبی انجمنوں کی سرپرستی کرنا۔',
      objectivesTitle: 'بنیادی مقاصد',
      administrationTitle: 'انتظامیہ اور نظم و نسق',
      adminChairRole: 'صدر / چیئرپرسن',
      adminDirectorRole: 'ڈائریکٹر / سکریٹری',
      adminCommitteeRole: 'مجلسِ ادارت و تحقیق',
      configurableInCms: '[سی ایم ایس سے قابلِ اندراج]',
      placeholderNotice: 'قابلِ ترمیم ادارہ جاتی مقام: عہدیداران کے نام، سرکاری تاریخیں اور تفصیلات سی ایم ایس کے ذریعے منظم کی جاتی ہیں۔',
      contactHeading: 'اکیڈمی سے رابطہ کریں',
      contactSubtitle: 'اردو مطبوعات، تعلیمی اسکیموں، کتب خانہ کی خدمات اور ادبی تقریبات سے متعلق استفسارات کے لیے رابطہ کریں۔',
      formName: 'مکمل نام',
      formEmail: 'ای میل پتہ',
      formSubject: 'موضوع',
      formMessage: 'پیغام',
      formSubmit: 'پیغام ارسال کریں',
      formSubmittedTitle: 'پیغام محفوظ ہو گیا (پروٹوٹائپ)',
      formSubmittedBody: 'آپ کا پیغام فرنٹ اینڈ پروٹوٹائپ میں جانچ لیا گیا ہے۔ عملی نظام میں یہ اکیڈمی کے ریسٹ اے پی آئی پر ارسال ہوگا۔',
      addressLabel: 'دفتری پتہ',
      phoneLabel: 'ٹیلی فون',
      emailLabel: 'سرکاری ای میل',
      hoursLabel: 'دفتری اوقات',
      mapPlaceholderTitle: 'اکیڈمی کے محلِ وقوع کا نقشہ',
      mapPlaceholderDesc: 'جغرافیائی تفصیلات اور نقشہ سائٹ کی ترتیبات سے منسلک کیا جائے گا۔',
      cmsHeading: 'اکیڈمی کنٹینٹ مینجمنٹ سسٹم',
      cmsSubtitle: 'دو لسانی ادارتی انتظام کا ڈھانچہ (اسپرنگ بوٹ اے پی آئی کے لیے تیار)۔',
      cmsPhaseNotice: 'پہلے مرحلے میں عوامی پورٹل، دو لسانی آر ٹی ایل / ایل ٹی آر نظام اور اے پی آئی سروس ڈھانچہ قائم کیا گیا ہے۔ مکمل سی ایم ایس ماڈیولز، رچ ٹیکسٹ ایڈیٹر، منظوری کا نظام اور کردار پر مبنی ڈیش بورڈ تیسرے اور چوتھے مرحلے میں شامل کیے جائیں گے۔',
      cmsPhase3Title: 'تیسرے مرحلے کے مجوزہ ماڈیولز',
      cmsPhase3Desc:
        'ایڈمن ڈیش بورڈ، دو لسانی رچ ٹیکسٹ ایڈیٹر (انگریزی اور اردو)، صفحات، خبریں، اعلانات، تقریبات اور مطبوعات کا انتظام۔',
      cmsPhase4Title: 'چوتھے مرحلے کے مجوزہ ماڈیولز',
      cmsPhase4Desc:
        'ادارتی ورک فلو (مسودہ ← جائزہ ← اشاعت)، میڈیا لائبریری، ڈائنامک مینو مینیجر اور کردار پر مبنی رسائی۔',
      cmsReturnPublic: 'عوامی پورٹل پر واپس جائیں',
    },
    footer: {
      exploreHeading: 'اکیڈمی پورٹل',
      resourcesHeading: 'ادبی و تعلیمی وسائل',
      contactHeading: 'ادارہ جاتی دفتر',
      importantLinksHeading: 'اہم روابط',
      accessibilityNote: 'انگریزی اور اردو دونوں زبانوں میں معیاری مطالعہ اور ہمہ گیر رسائی کے لیے تیار کردہ۔',
      copyright: 'تلنگانہ اسٹیٹ اردو اکیڈمی۔ ڈیجیٹل پورٹل پروٹوٹائپ۔',
      staffPortalLink: 'اسٹاف سی ایم ایس پورٹل',
    },
    states: {
      loading: 'اکیڈمی کا ریکارڈ لوڈ ہو رہا ہے...',
      errorTitle: 'مواد لوڈ کرنے میں دشواری پیش آئی',
      retry: 'دوبارہ کوشش کریں',
      empty: 'اس شعبے میں فی الحال کوئی شائع شدہ مواد دستیاب نہیں ہے۔',
    },
  },
};
