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
  about: {
    sectionNavLabel: string;
    jumpOverview: string;
    jumpVisionMission: string;
    jumpObjectives: string;
    jumpTimeline: string;
    jumpActivities: string;
    jumpAdministration: string;
    jumpRelatedLinks: string;
    overviewKicker: string;
    profileTableHeading: string;
    visionMissionKicker: string;
    visionMissionHeading: string;
    objectivesKicker: string;
    objectivesHeading: string;
    timelineKicker: string;
    timelineHeading: string;
    activitiesKicker: string;
    activitiesHeading: string;
    administrationKicker: string;
    administrationHeading: string;
    administrationDesignation: string;
    administrationOfficeHolder: string;
    administrationMandate: string;
    relatedLinksKicker: string;
    relatedLinksHeading: string;
    exploreLink: string;
  };
  news: {
    breadcrumbLabel: string;
    pageKicker: string;
    pageTitle: string;
    pageLead: string;
    featuredKicker: string;
    featuredHeading: string;
    archiveKicker: string;
    archiveHeading: string;
    searchLabel: string;
    searchPlaceholder: string;
    categoryLabel: string;
    allCategories: string;
    dateFromLabel: string;
    dateToLabel: string;
    languageFilterLabel: string;
    allLanguages: string;
    clearFilters: string;
    resultsSummary: string;
    noResultsTitle: string;
    noResultsDesc: string;
    readDispatch: string;
    backToNews: string;
    relatedKicker: string;
    relatedHeading: string;
    articleInfoHeading: string;
    publishedDateLabel: string;
    deskLabel: string;
    categoryMetaLabel: string;
    readTimeLabel: string;
    editionsLabel: string;
    statusLabel: string;
    statusPublished: string;
    attachmentsHeading: string;
    copyLink: string;
    linkCopied: string;
    notFoundTitle: string;
    notFoundDesc: string;
    bilingualAvailable: string;
    englishEditionOnly: string;
    urduEditionOnly: string;
  };
  announcements: {
    pageKicker: string;
    pageTitle: string;
    pageLead: string;
    prototypeBanner: string;
    featuredKicker: string;
    featuredHeading: string;
    boardKicker: string;
    boardHeading: string;
    searchLabel: string;
    searchPlaceholder: string;
    categoryLabel: string;
    allCategories: string;
    dateFromLabel: string;
    dateToLabel: string;
    validityFilterLabel: string;
    validityAll: string;
    validityActive: string;
    validityExpired: string;
    clearFilters: string;
    resultsSummary: string;
    statusActive: string;
    statusExpired: string;
    statusStanding: string;
    pinnedLabel: string;
    viewDetails: string;
    downloadSamplePdf: string;
    previewSummary: string;
    hidePreview: string;
    pdfDownloadedNote: string;
    noResultsTitle: string;
    noResultsDesc: string;
    backToBoard: string;
    recordHeading: string;
    issuingOfficeLabel: string;
    announcementDateLabel: string;
    expiryDateLabel: string;
    validityStatusLabel: string;
    attachmentsHeading: string;
    prototypePdfBadge: string;
    copyReference: string;
    referenceCopied: string;
    relatedKicker: string;
    relatedHeading: string;
    notFoundTitle: string;
    notFoundDesc: string;
  };
  events: {
    pageKicker: string;
    pageTitle: string;
    pageLead: string;
    scheduleDisclaimer: string;
    featuredKicker: string;
    featuredHeading: string;
    upcomingKicker: string;
    upcomingHeading: string;
    pastKicker: string;
    pastHeading: string;
    directoryKicker: string;
    directoryHeading: string;
    searchLabel: string;
    searchPlaceholder: string;
    categoryLabel: string;
    allCategories: string;
    timeframeLabel: string;
    timeframeAll: string;
    timeframeUpcoming: string;
    timeframePast: string;
    dateFromLabel: string;
    dateToLabel: string;
    clearFilters: string;
    resultsSummary: string;
    viewEventDetails: string;
    inspectPoster: string;
    posterHeading: string;
    posterLabel: string;
    galleryKicker: string;
    galleryHeading: string;
    eventRecordHeading: string;
    dateLabel: string;
    timeLabel: string;
    venueLabel: string;
    statusLabel: string;
    registrationLabel: string;
    backToCalendar: string;
    relatedKicker: string;
    relatedHeading: string;
    noResultsTitle: string;
    noResultsDesc: string;
    notFoundTitle: string;
    notFoundDesc: string;
  };
  publications: {
    pageKicker: string;
    pageTitle: string;
    pageLead: string;
    catalogueDisclaimer: string;
    featuredKicker: string;
    featuredHeading: string;
    catalogueKicker: string;
    catalogueHeading: string;
    searchLabel: string;
    searchPlaceholder: string;
    categoryLabel: string;
    allCategories: string;
    bookLanguageLabel: string;
    allBookLanguages: string;
    langUrdu: string;
    langEnglish: string;
    langBilingual: string;
    langTrilingual: string;
    yearLabel: string;
    allYears: string;
    pdfFilterLabel: string;
    clearFilters: string;
    resultsSummary: string;
    viewBookDetails: string;
    inspectCover: string;
    authorLabel: string;
    publisherLabel: string;
    publicationYearLabel: string;
    languageLabel: string;
    catalogNumberLabel: string;
    pagesLabel: string;
    pagesUnit: string;
    editionLabel: string;
    recordHeading: string;
    synopsisHeading: string;
    authorizedPdfHeading: string;
    authorizedPdfBadge: string;
    downloadAuthorizedPdf: string;
    pdfDownloadedNote: string;
    referenceOnlyHeading: string;
    referenceOnlyNote: string;
    nonCommercialPolicyNote: string;
    copyCatalogNo: string;
    catalogNoCopied: string;
    backToCatalogue: string;
    relatedKicker: string;
    relatedHeading: string;
    noResultsTitle: string;
    noResultsDesc: string;
    notFoundTitle: string;
    notFoundDesc: string;
  };
  literature: {
    pageKicker: string;
    pageTitle: string;
    pageLead: string;
    bilingualBannerMotto: string;
    editorialDisclaimer: string;
    featuredKicker: string;
    featuredHeading: string;
    sectionAll: string;
    sectionPoetry: string;
    sectionArticles: string;
    sectionEssays: string;
    sectionWriters: string;
    sectionPoets: string;
    sectionPersonalities: string;
    sectionResources: string;
    poetryKicker: string;
    poetryHeading: string;
    articlesKicker: string;
    articlesHeading: string;
    essaysKicker: string;
    essaysHeading: string;
    directoryKicker: string;
    directoryHeading: string;
    directoryNote: string;
    resourcesKicker: string;
    resourcesHeading: string;
    browseSectionLabel: string;
    viewAllInSection: string;
    searchLabel: string;
    searchPlaceholder: string;
    clearFilters: string;
    resultsSummary: string;
    readPiece: string;
    viewProfile: string;
    openResource: string;
    urduVerseLabel: string;
    englishGlossLabel: string;
    authorInfoHeading: string;
    authorLabel: string;
    roleLabel: string;
    formLabel: string;
    contextLabel: string;
    sectionLabel: string;
    highlightsHeading: string;
    recordHeading: string;
    backToLiterature: string;
    relatedKicker: string;
    relatedHeading: string;
    noResultsTitle: string;
    noResultsDesc: string;
    notFoundTitle: string;
    notFoundDesc: string;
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
    about: {
      sectionNavLabel: 'About page sections',
      jumpOverview: 'Overview',
      jumpVisionMission: 'Vision & Mission',
      jumpObjectives: 'Objectives',
      jumpTimeline: 'Timeline',
      jumpActivities: 'Activities',
      jumpAdministration: 'Administration',
      jumpRelatedLinks: 'Related Links',
      overviewKicker: '01. Academy Overview',
      profileTableHeading: 'Institutional Profile Summary',
      visionMissionKicker: '02. Guiding Principles',
      visionMissionHeading: 'Vision & Mission',
      objectivesKicker: '03. Charter Mandate',
      objectivesHeading: 'Core Institutional Objectives',
      timelineKicker: '04. Archival Chronology',
      timelineHeading: 'Historical Timeline (Configurable Placeholder)',
      activitiesKicker: '05. Statewide Operations',
      activitiesHeading: 'Institutional Activities & Programs',
      administrationKicker: '06. Governance Structure',
      administrationHeading: 'Administration & Committees (Configurable Placeholder)',
      administrationDesignation: 'Office / Committee',
      administrationOfficeHolder: 'Designated Official',
      administrationMandate: 'Primary Responsibility',
      relatedLinksKicker: '07. Continue Exploring',
      relatedLinksHeading: 'Related Portal Sections',
      exploreLink: 'Open section',
    },
    news: {
      breadcrumbLabel: 'Breadcrumb',
      pageKicker: 'Academy Dispatches & Press Releases',
      pageTitle: 'News & Institutional Updates',
      pageLead:
        'Official coverage of literary seminars, district Urdu education initiatives, archival book releases, and cultural programs across Telangana.',
      featuredKicker: 'Editorial Spotlight',
      featuredHeading: 'Featured Dispatches',
      archiveKicker: 'Published Archive',
      archiveHeading: 'All Academy News',
      searchLabel: 'Search news',
      searchPlaceholder: 'Search headlines, topics, or divisions...',
      categoryLabel: 'Category',
      allCategories: 'All Categories',
      dateFromLabel: 'From Date',
      dateToLabel: 'To Date',
      languageFilterLabel: 'Edition Language',
      allLanguages: 'All Editions',
      clearFilters: 'Clear filters',
      resultsSummary: 'dispatches found',
      noResultsTitle: 'No matching news dispatches',
      noResultsDesc:
        'No published articles match your current search query or date and category filters. Try broadening your filter criteria.',
      readDispatch: 'Read dispatch',
      backToNews: 'Back to News Archive',
      relatedKicker: 'Further Reading',
      relatedHeading: 'Related Dispatches',
      articleInfoHeading: 'Dispatch Record',
      publishedDateLabel: 'Published Date',
      deskLabel: 'Issuing Desk',
      categoryMetaLabel: 'Category',
      readTimeLabel: 'Reading Time',
      editionsLabel: 'Published Editions',
      statusLabel: 'Publication Status',
      statusPublished: 'Published',
      attachmentsHeading: 'Official Attachments',
      copyLink: 'Copy article link',
      linkCopied: 'Link copied',
      notFoundTitle: 'News dispatch not found',
      notFoundDesc:
        'The requested article could not be found or has not been published in the public portal.',
      bilingualAvailable: 'English & Urdu',
      englishEditionOnly: 'English Edition',
      urduEditionOnly: 'Urdu Edition',
    },
    announcements: {
      pageKicker: 'Official Digital Notice Board',
      pageTitle: 'Announcements, Circulars & Notifications',
      pageLead:
        'Public notice register for Academy schemes, publication assistance schedules, examination timetables, and institutional circulars across Telangana.',
      prototypeBanner:
        'Prototype Notice Board: Sample notices, reference formats, and downloadable prototype PDFs below illustrate the institutional workflow. Verified official notifications are published exclusively through the Academy CMS.',
      featuredKicker: 'Priority Notices',
      featuredHeading: 'Important Featured Announcements',
      boardKicker: 'Public Register',
      boardHeading: 'Notice Board Directory',
      searchLabel: 'Search notices or reference no.',
      searchPlaceholder: 'Search reference number (e.g. TSUA/PUB), title, or wing...',
      categoryLabel: 'Category',
      allCategories: 'All Categories',
      dateFromLabel: 'Issued From',
      dateToLabel: 'Issued Until',
      validityFilterLabel: 'Notice Validity',
      validityAll: 'All Notices',
      validityActive: 'Active / Open',
      validityExpired: 'Archived / Expired',
      clearFilters: 'Clear filters',
      resultsSummary: 'notices found',
      statusActive: 'Active',
      statusExpired: 'Archived / Expired',
      statusStanding: 'Standing Notice',
      pinnedLabel: 'Important',
      viewDetails: 'Open notice',
      downloadSamplePdf: 'Download PDF',
      previewSummary: 'Document info',
      hidePreview: 'Hide info',
      pdfDownloadedNote:
        'Prototype sample PDF generated and downloaded. Production portals serve signed circulars from /api/media.',
      noResultsTitle: 'No matching announcements',
      noResultsDesc:
        'No published notices match your current reference number, category, date range, or validity filter.',
      backToBoard: 'Back to Notice Board',
      recordHeading: 'Official Notice Record',
      issuingOfficeLabel: 'Issuing Wing',
      announcementDateLabel: 'Announcement Date',
      expiryDateLabel: 'Expiry / Closing Date',
      validityStatusLabel: 'Validity Status',
      attachmentsHeading: 'PDF Attachments (Prototype Samples)',
      prototypePdfBadge: 'Prototype Sample PDF · CMS Configurable',
      copyReference: 'Copy reference no.',
      referenceCopied: 'Reference copied',
      relatedKicker: 'Notice Register',
      relatedHeading: 'Other Published Notices',
      notFoundTitle: 'Announcement not found',
      notFoundDesc:
        'The requested notice could not be found or is not currently published on the public notice board.',
    },
    events: {
      pageKicker: 'Cultural Calendar & Literary Gatherings',
      pageTitle: 'Events, Seminars & Mushairas',
      pageLead:
        'Explore sample schedules for literary symposia, classical and contemporary mushairas, calligraphy exhibitions, and Unicode training workshops across Telangana.',
      scheduleDisclaimer:
        'Configurable Sample Calendar: Sample event dates, timings, and venue placeholders below illustrate the Academy Events module. Official schedules and confirmed venues are managed via the Academy CMS.',
      featuredKicker: 'Cultural Spotlight',
      featuredHeading: 'Featured Event',
      upcomingKicker: 'Scheduled Programmes',
      upcomingHeading: 'Upcoming Events',
      pastKicker: 'Completed Archive',
      pastHeading: 'Past Events Archive',
      directoryKicker: 'Search & Filter Calendar',
      directoryHeading: 'Browse All Academy Events',
      searchLabel: 'Search events or venues',
      searchPlaceholder: 'Search title, topic, category, or venue...',
      categoryLabel: 'Category',
      allCategories: 'All Categories',
      timeframeLabel: 'Event Schedule',
      timeframeAll: 'All Events',
      timeframeUpcoming: 'Upcoming Only',
      timeframePast: 'Past Events Only',
      dateFromLabel: 'From Date',
      dateToLabel: 'To Date',
      clearFilters: 'Clear filters',
      resultsSummary: 'events found',
      viewEventDetails: 'Event details',
      inspectPoster: 'Inspect poster',
      posterHeading: 'Event Poster',
      posterLabel: 'Official Event Poster (Sample Visual)',
      galleryKicker: 'Documentary Images',
      galleryHeading: 'Event Photographs',
      eventRecordHeading: 'Event Information',
      dateLabel: 'Event Date',
      timeLabel: 'Schedule / Time',
      venueLabel: 'Venue',
      statusLabel: 'Programme Status',
      registrationLabel: 'Participation Note',
      backToCalendar: 'Back to Events Calendar',
      relatedKicker: 'Related Gatherings',
      relatedHeading: 'Related Events',
      noResultsTitle: 'No matching events found',
      noResultsDesc:
        'No published events match your current search, category, schedule, or date-range filters.',
      notFoundTitle: 'Event not found',
      notFoundDesc:
        'The requested event could not be found or is not currently published on the public cultural calendar.',
    },
    publications: {
      pageKicker: 'Archival Library & Book Catalogue',
      pageTitle: 'Publications & Reference Books',
      pageLead:
        'Explore configurable sample monographs, poetry anthologies, trilingual glossaries, and educational primers published for public scholarship and literary heritage preservation.',
      catalogueDisclaimer:
        'Configurable Sample Catalogue: Book entries, catalogue identifiers, and digital excerpts below are structured CMS prototype samples for non-commercial reference — not official published Academy titles or a commercial bookstore.',
      featuredKicker: 'Editorial Spotlight',
      featuredHeading: 'Featured Catalogue Volume',
      catalogueKicker: 'Search & Filter Catalogue',
      catalogueHeading: 'Browse Academy Publications',
      searchLabel: 'Search books, authors, or catalogue numbers',
      searchPlaceholder: 'Search title, author, publisher, subject, or catalog no....',
      categoryLabel: 'Category',
      allCategories: 'All Categories',
      bookLanguageLabel: 'Book Language',
      allBookLanguages: 'All Languages',
      langUrdu: 'Urdu',
      langEnglish: 'English',
      langBilingual: 'Bilingual (Urdu & English)',
      langTrilingual: 'Trilingual (Urdu · Telugu · English)',
      yearLabel: 'Publication Year',
      allYears: 'All Years',
      pdfFilterLabel: 'Authorized PDF available',
      clearFilters: 'Clear filters',
      resultsSummary: 'publications found',
      viewBookDetails: 'Book details',
      inspectCover: 'Inspect cover',
      authorLabel: 'Author / Editor',
      publisherLabel: 'Publisher',
      publicationYearLabel: 'Publication Year',
      languageLabel: 'Language',
      catalogNumberLabel: 'Catalogue / Reference No.',
      pagesLabel: 'Extent',
      pagesUnit: 'pages',
      editionLabel: 'Edition Format',
      recordHeading: 'Bibliographic Record',
      synopsisHeading: 'About This Publication',
      authorizedPdfHeading: 'Authorized Digital Edition (PDF)',
      authorizedPdfBadge: 'Authorized Non-Commercial Reading Copy · Prototype PDF',
      downloadAuthorizedPdf: 'Download Authorized PDF',
      pdfDownloadedNote:
        'Prototype PDF excerpt downloaded. In production, authorized digital editions are served directly from the Academy Media Service.',
      referenceOnlyHeading: 'Library Reference Volume',
      referenceOnlyNote:
        'This sample catalogue volume is designated for institutional reading-room consultation and does not include a downloadable digital PDF edition.',
      nonCommercialPolicyNote:
        'Publications listed in this catalogue are presented for academic reference and cultural dissemination — no online purchase or commercial ordering is conducted on this portal.',
      copyCatalogNo: 'Copy catalogue no.',
      catalogNoCopied: 'Catalogue no. copied',
      backToCatalogue: 'Back to Publications Catalogue',
      relatedKicker: 'Further Reading',
      relatedHeading: 'Related Publications',
      noResultsTitle: 'No matching publications found',
      noResultsDesc:
        'No published books match your current search query, category, language, or publication year filters.',
      notFoundTitle: 'Publication not found',
      notFoundDesc:
        'The requested publication could not be found or is not currently listed in the public catalogue.',
    },
    literature: {
      pageKicker: 'Urdu Literary Quarterly & Heritage Archive',
      pageTitle: 'Urdu Literature, Poetry & Criticism',
      pageLead:
        'An editorial reading room devoted to Urdu poetry, literary articles, reflective essays, configurable writer and poet profiles, and scholarly study resources.',
      bilingualBannerMotto: 'اردو ادب، سخن اور فکری وراثت — Urdu Letters, Poetics & Heritage',
      editorialDisclaimer:
        'Editorial Prototype Notice: Sample verses, literary articles, study guides, and writer/poet profile templates below are mock portal demonstrations—not invented biographies or official publications of the Academy.',
      featuredKicker: 'Featured Selection',
      featuredHeading: 'Featured Literary Content',
      sectionAll: 'All Sections',
      sectionPoetry: 'Urdu Poetry',
      sectionArticles: 'Literary Articles',
      sectionEssays: 'Essays',
      sectionWriters: 'Writers',
      sectionPoets: 'Poets',
      sectionPersonalities: 'Literary Personalities',
      sectionResources: 'Literary Resources',
      poetryKicker: 'Urdu-First Anthology',
      poetryHeading: 'Urdu Poetry & Poetics',
      articlesKicker: 'Critical Review',
      articlesHeading: 'Literary Articles',
      essaysKicker: 'Prose & Reflection',
      essaysHeading: 'Essays',
      directoryKicker: 'Biographical Ledger · Configurable Templates',
      directoryHeading: 'Writers, Poets & Literary Personalities',
      directoryNote:
        'Verified biographical records are populated exclusively via editorial review in the CMS. Entries below illustrate the structured profile templates for Writers, Poets, and Literary Personalities.',
      resourcesKicker: 'Scholarship & Reference',
      resourcesHeading: 'Literary Resources',
      browseSectionLabel: 'Browse Literary Sections',
      viewAllInSection: 'Explore section',
      searchLabel: 'Search poetry, articles, profiles, or resources',
      searchPlaceholder: 'Search title, couplet, form, contributor, or subject...',
      clearFilters: 'Clear filters',
      resultsSummary: 'literary entries found',
      readPiece: 'Read piece',
      viewProfile: 'View profile template',
      openResource: 'Open resource',
      urduVerseLabel: 'Urdu Text (Nastaliq)',
      englishGlossLabel: 'English Literary Gloss',
      authorInfoHeading: 'Author & Attribution Note',
      authorLabel: 'Author / Subject',
      roleLabel: 'Designation / Scope',
      formLabel: 'Literary Form',
      contextLabel: 'Context / Tradition',
      sectionLabel: 'Literary Section',
      highlightsHeading: 'Key Study Highlights',
      recordHeading: 'Editorial Record',
      backToLiterature: 'Back to Urdu Literature',
      relatedKicker: 'Further Reading',
      relatedHeading: 'Related Literary Pieces',
      noResultsTitle: 'No matching literary entries found',
      noResultsDesc:
        'No published literary entries match your current section filter, search query, or edition language selection.',
      notFoundTitle: 'Literary entry not found',
      notFoundDesc:
        'The requested literary piece or profile could not be found or is not currently published.',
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
    about: {
      sectionNavLabel: 'تعارف کے ذیلی حصے',
      jumpOverview: 'جائزہ',
      jumpVisionMission: 'نصب العین و مشن',
      jumpObjectives: 'مقاصد',
      jumpTimeline: 'تاریخی جدول',
      jumpActivities: 'سرگرمیاں',
      jumpAdministration: 'انتظامیہ',
      jumpRelatedLinks: 'متعلقہ روابط',
      overviewKicker: '۰۱. اکیڈمی کا تعارف',
      profileTableHeading: 'ادارہ جاتی کوائف کا خلاصہ',
      visionMissionKicker: '۰۲. رہنما اصول',
      visionMissionHeading: 'نصب العین اور مشن',
      objectivesKicker: '۰۳. بنیادی دائرۂ کار',
      objectivesHeading: 'ادارے کے بنیادی مقاصد',
      timelineKicker: '۰۴. تاریخی سلسلہ',
      timelineHeading: 'تاریخی جدول (قابلِ ترمیم مقام)',
      activitiesKicker: '۰۵. ریاستی سرگرمیاں',
      activitiesHeading: 'ادارہ جاتی پروگرام اور منصوبے',
      administrationKicker: '۰۶. نظم و نسق',
      administrationHeading: 'انتظامیہ اور کمیٹیاں (قابلِ ترمیم مقام)',
      administrationDesignation: 'عہدہ / کمیٹی',
      administrationOfficeHolder: 'نامزد عہدیدار',
      administrationMandate: 'بنیادی ذمہ داری',
      relatedLinksKicker: '۰۷. مزید مطالعہ',
      relatedLinksHeading: 'پورٹل کے متعلقہ شعبے',
      exploreLink: 'شعبہ دیکھیں',
    },
    news: {
      breadcrumbLabel: 'راستہ نما',
      pageKicker: 'اکیڈمی کی خبریں اور پریس ریلیز',
      pageTitle: 'خبریں اور ادارہ جاتی سرگرمیاں',
      pageLead:
        'تلنگانہ بھر میں منعقدہ ادبی سیمینارز، ضلعی اردو تعلیمی پروگراموں، کتب کی رسمِ اجرا اور ثقافتی تقریبات کی مستند روداد۔',
      featuredKicker: 'نمایاں اشاعت',
      featuredHeading: 'اہم اور نمایاں خبریں',
      archiveKicker: 'شائع شدہ ذخیرہ',
      archiveHeading: 'اکیڈمی کی تمام خبریں',
      searchLabel: 'خبروں میں تلاش',
      searchPlaceholder: 'عنوان، موضوع یا شعبہ تلاش کریں...',
      categoryLabel: 'زمرہ',
      allCategories: 'تمام زمرے',
      dateFromLabel: 'از تاریخ',
      dateToLabel: 'تا تاریخ',
      languageFilterLabel: 'زبان کی دستیابی',
      allLanguages: 'تمام زبانیں',
      clearFilters: 'فلٹر صاف کریں',
      resultsSummary: 'خبریں دستیاب ہیں',
      noResultsTitle: 'مطلوبہ کوئی خبر دستیاب نہیں',
      noResultsDesc:
        'آپ کی تلاش یا منتخب تاریخ اور زمرہ کے مطابق کوئی شائع شدہ خبر نہیں ملی۔ براہِ کرم فلٹرز میں تبدیلی کریں۔',
      readDispatch: 'مکمل خبر پڑھیں',
      backToNews: 'خبروں کی فہرست پر واپس جائیں',
      relatedKicker: 'مزید مطالعہ',
      relatedHeading: 'متعلقہ خبریں',
      articleInfoHeading: 'خبر کے کوائف',
      publishedDateLabel: 'تاریخِ اشاعت',
      deskLabel: 'جاری کنندہ شعبہ',
      categoryMetaLabel: 'زمرہ',
      readTimeLabel: 'مطالعے کا وقت',
      editionsLabel: 'شائع شدہ زبانیں',
      statusLabel: 'اشاعتی حیثیت',
      statusPublished: 'شائع شدہ',
      attachmentsHeading: 'منسلک دستاویزات',
      copyLink: 'لنک کاپی کریں',
      linkCopied: 'لنک کاپی ہو گیا',
      notFoundTitle: 'مطلوبہ خبر دستیاب نہیں',
      notFoundDesc:
        'مطلوبہ مضمون پورٹل پر موجود نہیں ہے یا ابھی عوامی اشاعت کے لیے جاری نہیں کیا گیا۔',
      bilingualAvailable: 'اردو اور انگریزی',
      englishEditionOnly: 'انگریزی اشاعت',
      urduEditionOnly: 'اردو اشاعت',
    },
    announcements: {
      pageKicker: 'سرکاری ڈیجیٹل نوٹس بورڈ',
      pageTitle: 'اعلانات، سرکلرز اور نوٹیفکیشنز',
      pageLead:
        'تلنگانہ اسٹیٹ اردو اکیڈمی کی تعلیمی و ادبی اسکیموں، مالی امدادِ اشاعت، امتحانی اوقات ناموں اور ادارہ جاتی سرکلرز کا عوامی ریکارڈ۔',
      prototypeBanner:
        'پروٹوٹائپ نوٹس بورڈ: ذیل میں شامل نمونہ اعلانات، حوالہ نمبرز اور پی ڈی ایف دستاویزات ادارہ جاتی نظام کی وضاحت کے لیے ہیں۔ مصدقہ سرکاری اعلانات صرف اکیڈمی کے سی ایم ایس سے جاری کیے جاتے ہیں۔',
      featuredKicker: 'اہم اور ترجیحی اعلانات',
      featuredHeading: 'نمایاں اہم اعلانات',
      boardKicker: 'عوامی رجسٹر',
      boardHeading: 'نوٹس بورڈ کی مکمل فہرست',
      searchLabel: 'اعلان یا حوالہ نمبر تلاش کریں',
      searchPlaceholder: 'حوالہ نمبر (مثلاً TSUA/PUB)، عنوان یا شعبہ درج کریں...',
      categoryLabel: 'زمرہ',
      allCategories: 'تمام زمرے',
      dateFromLabel: 'تاریخِ اجرا از',
      dateToLabel: 'تاریخِ اجرا تا',
      validityFilterLabel: 'میعاد کی حیثیت',
      validityAll: 'تمام اعلانات',
      validityActive: 'جاری / فعال',
      validityExpired: 'سابقہ / میعاد ختم',
      clearFilters: 'فلٹر صاف کریں',
      resultsSummary: 'اعلانات دستیاب ہیں',
      statusActive: 'فعال',
      statusExpired: 'میعاد ختم / آرکائیو',
      statusStanding: 'مستقل اعلان',
      pinnedLabel: 'اہم اعلان',
      viewDetails: 'تفصیل دیکھیں',
      downloadSamplePdf: 'پی ڈی ایف ڈاؤن لوڈ',
      previewSummary: 'دستاویز کی تفصیل',
      hidePreview: 'تفصیل چھپائیں',
      pdfDownloadedNote:
        'پروٹوٹائپ نمونہ پی ڈی ایف ڈاؤن لوڈ کر دیا گیا ہے۔ عملی پورٹل میں دستخط شدہ سرکلرز /api/media سے فراہم ہوں گے۔',
      noResultsTitle: 'مطلوبہ کوئی اعلان نہیں ملا',
      noResultsDesc:
        'آپ کے درج کردہ حوالہ نمبر، زمرہ، تاریخ یا میعاد کے فلٹر کے مطابق کوئی شائع شدہ اعلان دستیاب نہیں۔',
      backToBoard: 'نوٹس بورڈ پر واپس جائیں',
      recordHeading: 'اعلان کے سرکاری کوائف',
      issuingOfficeLabel: 'جاری کنندہ شعبہ',
      announcementDateLabel: 'تاریخِ اجرا',
      expiryDateLabel: 'آخری تاریخ / میعاد',
      validityStatusLabel: 'میعاد کی صورتحال',
      attachmentsHeading: 'پی ڈی ایف دستاویزات (نمونہ فائلیں)',
      prototypePdfBadge: 'نمونہ پی ڈی ایف · سی ایم ایس سے قابلِ ترمیم',
      copyReference: 'حوالہ نمبر کاپی کریں',
      referenceCopied: 'حوالہ نمبر کاپی ہو گیا',
      relatedKicker: 'مزید اعلانات',
      relatedHeading: 'دیگر شائع شدہ اعلانات',
      notFoundTitle: 'مطلوبہ اعلان دستیاب نہیں',
      notFoundDesc:
        'مطلوبہ اعلان یا سرکلر موجود نہیں ہے یا ابھی عوامی نوٹس بورڈ پر شائع نہیں کیا گیا۔',
    },
    events: {
      pageKicker: 'ثقافتی و ادبی تقویم',
      pageTitle: 'تقریبات، سیمینارز اور مشاعرے',
      pageLead:
        'تلنگانہ بھر میں اکیڈمی کے علمی مذاکروں، کلاسیکی و جدید مشاعروں، نمائشِ خطاطی اور یونی کوڈ تربیتی ورکشاپس کا نمونہ کیلنڈر۔',
      scheduleDisclaimer:
        'قابلِ ترمیم نمونہ تقویم: ذیل میں شامل تقریبات کی تاریخیں، اوقات اور مقامات صرف نمونہ ہیں۔ مصدقہ سرکاری تاریخیں اور مقامات اکیڈمی کے سی ایم ایس سے شائع کیے جاتے ہیں۔',
      featuredKicker: 'نمایاں تقریب',
      featuredHeading: 'خصوصی نمایاں تقریب',
      upcomingKicker: 'آئندہ پروگرام',
      upcomingHeading: 'آئندہ تقریبات',
      pastKicker: 'گزشتہ ذخیرہ',
      pastHeading: 'گزشتہ تقریبات کا ریکارڈ',
      directoryKicker: 'تلاش اور فلٹر',
      directoryHeading: 'تمام ادبی و ثقافتی تقریبات',
      searchLabel: 'تقریبات یا مقام تلاش کریں',
      searchPlaceholder: 'عنوان، موضوع، زمرہ یا مقام درج کریں...',
      categoryLabel: 'زمرہ',
      allCategories: 'تمام زمرے',
      timeframeLabel: 'دورانیہ',
      timeframeAll: 'تمام تقریبات',
      timeframeUpcoming: 'صرف آئندہ تقریبات',
      timeframePast: 'صرف گزشتہ تقریبات',
      dateFromLabel: 'از تاریخ',
      dateToLabel: 'تا تاریخ',
      clearFilters: 'فلٹر صاف کریں',
      resultsSummary: 'تقریبات دستیاب ہیں',
      viewEventDetails: 'تقریب کی تفصیل',
      inspectPoster: 'پوسٹر ملاحظہ کریں',
      posterHeading: 'تقریب کا پوسٹر',
      posterLabel: 'تقریب کا پوسٹر (نمونہ تصویر)',
      galleryKicker: 'تصویری جھلکیاں',
      galleryHeading: 'تقریب کی تصاویر',
      eventRecordHeading: 'تقریب کے کوائف',
      dateLabel: 'تاریخِ تقریب',
      timeLabel: 'اوقاتِ کار',
      venueLabel: 'مقام',
      statusLabel: 'صورتحال',
      registrationLabel: 'شرکت کی ہدایت',
      backToCalendar: 'تقریبات کی تقویم پر واپس جائیں',
      relatedKicker: 'مزید تقریبات',
      relatedHeading: 'متعلقہ تقریبات',
      noResultsTitle: 'مطلوبہ کوئی تقریب دستیاب نہیں',
      noResultsDesc:
        'آپ کی تلاش، زمرہ یا تاریخ کے فلٹر کے مطابق کوئی شائع شدہ تقریب نہیں ملی۔',
      notFoundTitle: 'مطلوبہ تقریب دستیاب نہیں',
      notFoundDesc:
        'مطلوبہ تقریب موجود نہیں ہے یا ابھی عوامی کیلنڈر پر شائع نہیں کی گئی۔',
    },
    publications: {
      pageKicker: 'کتب خانہ اور فہرستِ مطبوعات',
      pageTitle: 'مطبوعات اور حوالہ جاتی کتب',
      pageLead:
        'تحقیقی مقالات، شعری انتخابات، سہ لسانی لغات اور اردو تعلیم کے ابتدائی قاعدوں پر مشتمل اکیڈمی کی قابلِ ترمیم نمونہ فہرستِ مطبوعات۔',
      catalogueDisclaimer:
        'قابلِ ترمیم نمونہ فہرست: ذیل میں درج کتب، کیٹلاگ نمبرز اور ڈیجیٹل پی ڈی ایف نمونے غیر تجارتی علمی مطالعے کے لیے سی ایم ایس پروٹوٹائپ اندراجات ہیں؛ یہ کوئی آن لائن کتابوں کی دکان نہیں ہے۔',
      featuredKicker: 'منتخب اشاعت',
      featuredHeading: 'نمایاں کتاب',
      catalogueKicker: 'تلاش اور فلٹر',
      catalogueHeading: 'تمام مطبوعات کا جائزہ لیں',
      searchLabel: 'کتاب، مصنف یا کیٹلاگ نمبر تلاش کریں',
      searchPlaceholder: 'عنوان، مصنف، ناشر، موضوع یا کیٹلاگ نمبر درج کریں...',
      categoryLabel: 'زمرہ',
      allCategories: 'تمام زمرے',
      bookLanguageLabel: 'کتاب کی زبان',
      allBookLanguages: 'تمام زبانیں',
      langUrdu: 'اردو',
      langEnglish: 'انگریزی',
      langBilingual: 'دو لسانی (اردو و انگریزی)',
      langTrilingual: 'سہ لسانی (اردو · تیلگو · انگریزی)',
      yearLabel: 'سالِ اشاعت',
      allYears: 'تمام سال',
      pdfFilterLabel: 'صرف مجاز پی ڈی ایف دستیاب کتب',
      clearFilters: 'فلٹر صاف کریں',
      resultsSummary: 'مطبوعات دستیاب ہیں',
      viewBookDetails: 'کتاب کی تفصیل',
      inspectCover: 'سرورق ملاحظہ کریں',
      authorLabel: 'مصنف / مرتب',
      publisherLabel: 'ناشر',
      publicationYearLabel: 'سالِ اشاعت',
      languageLabel: 'زبان',
      catalogNumberLabel: 'کیٹلاگ / حوالہ نمبر',
      pagesLabel: 'صفحات',
      pagesUnit: 'صفحات',
      editionLabel: 'اشاعتی نوعیت',
      recordHeading: 'کتابیاتی کوائف',
      synopsisHeading: 'کتاب کا تعارف',
      authorizedPdfHeading: 'مجاز ڈیجیٹل نسخہ (پی ڈی ایف)',
      authorizedPdfBadge: 'مجاز غیر تجارتی مطالعہ نسخہ · نمونہ پی ڈی ایف',
      downloadAuthorizedPdf: 'مجاز پی ڈی ایف ڈاؤن لوڈ کریں',
      pdfDownloadedNote:
        'نمونہ پی ڈی ایف فائل ڈاؤن لوڈ ہو گئی ہے۔ اصل نظام میں مجاز ڈیجیٹل نسخے اکیڈمی کی میڈیا سروس سے فراہم کیے جائیں گے۔',
      referenceOnlyHeading: 'حوالہ جاتی کتب خانہ نسخہ',
      referenceOnlyNote:
        'یہ نمونہ کتاب ادارہ جاتی کتب خانے میں حوالہ جاتی مطالعے کے لیے مختص ہے اور اس کا ڈیجیٹل پی ڈی ایف نسخہ منسلک نہیں ہے۔',
      nonCommercialPolicyNote:
        'اس فہرست میں شامل مطبوعات علمی تحقیق اور ادبی فروغ کے لیے پیش کی گئی ہیں؛ اس پورٹل پر کتب کی آن لائن فروخت یا ادائیگی کا کوئی نظام نہیں ہے۔',
      copyCatalogNo: 'کیٹلاگ نمبر کاپی کریں',
      catalogNoCopied: 'کیٹلاگ نمبر کاپی ہو گیا',
      backToCatalogue: 'فہرستِ مطبوعات پر واپس جائیں',
      relatedKicker: 'مزید مطالعہ',
      relatedHeading: 'متعلقہ مطبوعات',
      noResultsTitle: 'مطلوبہ کوئی کتاب دستیاب نہیں',
      noResultsDesc:
        'آپ کی تلاش، زمرہ، زبان یا سالِ اشاعت کے فلٹر کے مطابق کوئی شائع شدہ کتاب نہیں ملی۔',
      notFoundTitle: 'مطلوبہ کتاب دستیاب نہیں',
      notFoundDesc:
        'مطلوبہ کتاب موجود نہیں ہے یا ابھی عوامی فہرستِ مطبوعات میں شائع نہیں کی گئی۔',
    },
    literature: {
      pageKicker: 'اردو ادبی جریدہ اور علمی ذخیرہ',
      pageTitle: 'اردو ادب، شاعری اور تنقید',
      pageLead:
        'اردو شاعری، ادبی مقالات، فکری مضامین، ادیبوں و شعرا کے قابلِ ترمیم سوانحی خاکوں اور ادبی وسائل پر مشتمل ادارتی مطالعہ گاہ۔',
      bilingualBannerMotto: 'اردو ادب، سخن اور فکری وراثت — Urdu Letters, Poetics & Heritage',
      editorialDisclaimer:
        'ادارتی وضاحت: ذیل میں پیش کردہ نمونہ اشعار، ادبی تحریریں، مطالعاتی وسائل اور ادیبوں و شعرا کے پروفائل خاکے صرف پورٹل کی نمائش کے لیے ہیں؛ یہ فرضی سوانح یا اکیڈمی کی سرکاری اشاعت کا دعویٰ نہیں کرتے۔',
      featuredKicker: 'منتخب ادبی گوشہ',
      featuredHeading: 'نمایاں ادبی تخلیقات',
      sectionAll: 'تمام شعبے',
      sectionPoetry: 'اردو شاعری',
      sectionArticles: 'ادبی مقالات',
      sectionEssays: 'مضامین و انشائیے',
      sectionWriters: 'ادیب و نثر نگار',
      sectionPoets: 'شعرا',
      sectionPersonalities: 'ادبی شخصیات',
      sectionResources: 'ادبی وسائل',
      poetryKicker: 'اردو اول شعری انتخاب',
      poetryHeading: 'اردو شاعری اور شعریات',
      articlesKicker: 'تنقید و تحقیق',
      articlesHeading: 'ادبی مقالات',
      essaysKicker: 'فکر و نثر',
      essaysHeading: 'مضامین و انشائیے',
      directoryKicker: 'سوانحی ذخیرہ · قابلِ ترمیم خاکے',
      directoryHeading: 'ادیب، شعرا اور ادبی شخصیات',
      directoryNote:
        'مصدقہ سوانحی کوائف صرف ادارتی تصدیق کے بعد سی ایم ایس میں درج کیے جاتے ہیں۔ ذیل کے اندراجات ادیبوں، شعرا اور ادبی شخصیات کے معیاری پروفائل خاکوں کی نمائندگی کرتے ہیں۔',
      resourcesKicker: 'مطالعہ و مراجع',
      resourcesHeading: 'ادبی وسائل و مراجع',
      browseSectionLabel: 'ادبی شعبہ جات منتخب کریں',
      viewAllInSection: 'مکمل شعبہ دیکھیں',
      searchLabel: 'شاعری، مقالات، شخصیات یا وسائل تلاش کریں',
      searchPlaceholder: 'عنوان، شعر، صنف، مصنف یا موضوع درج کریں...',
      clearFilters: 'فلٹر صاف کریں',
      resultsSummary: 'ادبی اندراجات دستیاب ہیں',
      readPiece: 'مکمل مطالعہ کریں',
      viewProfile: 'پروفائل خاکہ دیکھیں',
      openResource: 'ماخذ ملاحظہ کریں',
      urduVerseLabel: 'اردو متن (خطِ نستعلیق)',
      englishGlossLabel: 'انگریزی ادبی مفہوم',
      authorInfoHeading: 'مصنف اور انتساب کی وضاحت',
      authorLabel: 'مصنف / شخصیت',
      roleLabel: 'حیثیت / دائرہ کار',
      formLabel: 'ادبی صنف',
      contextLabel: 'پسِ منظر / روایت',
      sectionLabel: 'ادبی شعبہ',
      highlightsHeading: 'مطالعے کے اہم نکات',
      recordHeading: 'ادارتی کوائف',
      backToLiterature: 'اردو ادب پر واپس جائیں',
      relatedKicker: 'مزید مطالعہ',
      relatedHeading: 'متعلقہ ادبی تحریریں',
      noResultsTitle: 'مطلوبہ کوئی ادبی تحریر دستیاب نہیں',
      noResultsDesc:
        'آپ کے منتخب کردہ شعبے، تلاش یا زبان کے فلٹر کے مطابق کوئی شائع شدہ ادبی اندراج نہیں ملا۔',
      notFoundTitle: 'مطلوبہ ادبی صفحہ دستیاب نہیں',
      notFoundDesc:
        'مطلوبہ ادبی تحریر یا پروفائل موجود نہیں ہے یا ابھی شائع نہیں کیا گیا۔',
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
