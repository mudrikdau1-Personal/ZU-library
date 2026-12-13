/* ============================================================
   language.js — EN/SW toggle + THEME controller (shared)
   Every page loads this file:
     - Translates [data-i18n="key"] and [data-i18n-placeholder="key"]
     - Binds [data-lang="en|sw"] buttons
     - Binds every [data-theme-toggle] button (light/dark)
     - Persists choices in localStorage: "zu_lang" and "zu_theme"
     - Fires "languagechange" so other scripts can re-render
   ============================================================ */
(function () {
  "use strict";

  /* ============================================================
     DICTIONARIES
     ============================================================ */
  var DICT = {
    en: {
      /* ---------------- Common ---------------- */
      "common.cancel": "Cancel",
      "common.edit": "Edit",
      "common.delete": "Delete",

      /* ---------------- Home ---------------- */
      "home.eyebrow": "Welcome to the library",
      "home.title": "A modern library for serious readers and researchers.",
      "home.desc": "Discover and study from a curated catalogue of academic and general works — supported by an AI-powered learning assistant. No account needed to begin.",
      "home.categoriesEyebrow": "Browse by subject",
      "home.categoriesTitle": "Popular categories",
      "home.categoriesDesc": "Pick a subject area to explore the collection.",
      "home.aiEyebrow": "AI Study Assistant",
      "home.aiTitle": "Study smarter, not harder.",
      "home.aiDesc": "Paste a chapter or your notes, then ask the assistant to summarise, explain, generate revision questions, or translate to Kiswahili.",
      "home.aiCta": "Open the study workspace",

      /* ---------------- Search ---------------- */
      "search.fieldLabel": "Search field",
      "search.allFields": "All fields",
      "search.title": "Title",
      "search.author": "Author",
      "search.isbn": "ISBN",
      "search.subject": "Subject",
      "search.publisher": "Publisher",
      "search.year": "Publication year",
      "search.keywords": "Keywords",
      "search.categoryLabel": "Category",
      "search.allCategories": "All categories",
      "search.button": "Search",
      "search.placeholder": "Search by title, author, ISBN, subject or keywords…",

      /* ---------------- Search results ---------------- */
      "results.back": "Back to home",
      "results.title": "Search results",
      "results.sub": "Find books across the catalogue.",
      "results.searchPlaceholder": "Search by title, author, ISBN, subject…",
      "results.filters": "Filters",
      "results.clearAll": "Clear all",
      "results.category": "Category",
      "results.availability": "Availability",
      "results.sortBy": "Sort by",
      "results.emptyTitle": "No results found",
      "results.emptyDesc": "Try a different keyword, or clear the filters.",
      "results.none": "No books found",
      "results.oneBook": "book found",
      "results.manyBooks": "books found",
      "results.studyThis": "Study this book",

      /* ---------------- Stats ---------------- */
      "stats.books": "Books catalogued",
      "stats.categories": "Subject areas",
      "stats.members": "Registered members",
      "stats.loans": "Active loans",

      /* ---------------- Nav + Footer ---------------- */
      "nav.home": "Home",
      "nav.study": "Study with AI",
      "nav.about": "About Library",
      "nav.contact": "Contact",
      "footer.explore": "Explore",
      "footer.library": "Library",
      "footer.staff": "Staff",
      "footer.adminSignIn": "Admin sign in",

      /* ---------------- Study with AI ---------------- */
      "study.back": "Back to home",
      "study.eyebrow": "AI Study Assistant",
      "study.title": "Study with AI",
      "study.desc": "Paste a chapter or your notes on the left. Then ask the assistant to summarise, explain, or generate revision questions. No sign-up needed.",

      "study.sourceTitle": "Your source",
      "study.sourceEmpty": "No source loaded",
      "study.sourceReady": "Ready to study",
      "study.sourceUnused": "Not yet used",
      "study.sourcePrefix": "Source:",
      "study.noSourceSelected": "No source selected",
      "study.sourcePlaceholder": "Paste a chapter, article excerpt, or your own notes here…",

      "study.tabSearch": "Search a book",
      "study.tabUpload": "Upload a document",
      "study.tabPaste": "Paste text",

      "study.bookSearchPlaceholder": "Search by title, author, subject, ISBN…",
      "study.bookSearchEmpty": "No books match your search.",

      "study.dropTitle": "Drop a document here, or click to browse",
      "study.dropHint": "Accepted: PDF, TXT, MD, CSV — max 10 MB",
      "study.fileTooLarge": "File is larger than 10 MB.",
      "study.fileEmpty": "This file is empty.",
      "study.fileReadError": "Could not read this file.",
      "study.fileLoaded": "File loaded",
      "study.pdfLoading": "Extracting text from PDF…",
      "study.pdfLoaded": "PDF loaded",
      "study.pdfPages": "pages",
      "study.pdfEmpty": "No text found in this PDF.",
      "study.pdfReadError": "Could not read this PDF.",
      "study.pdfLoadError": "Could not load the PDF reader.",

      "study.loadExample": "Load example",
      "study.clear": "Clear",
      "study.useText": "Use this text",

      "study.chatTitle": "Study assistant",
      "study.chatStatusWaiting": "Waiting for your source",
      "study.chatStatusReady": "Ready — ask a question",
      "study.chatStatusThinking": "Thinking…",
      "study.chatPlaceholder": "Ask a question about your source…",

      "study.enterFullscreen": "Enter full screen",
      "study.exitFullscreen": "Exit full screen",
      "study.chatCleared": "Chat cleared",

      "study.actionSummarise": "Summarise",
      "study.actionExplain": "Explain",
      "study.actionQuestions": "Revision questions",
      "study.actionTranslate": "Translate to Kiswahili",

      "study.welcome": "Hi! Search a book, upload a document, or paste text on the left. Then ask me to summarise, explain, generate questions, or translate to Kiswahili.",
      "study.ackText": "Got it — I've read your source.",
      "study.ackHint": "You can now ask me to:\n\n- Summarise it\n- Explain it simply\n- Generate revision questions\n- Translate to Kiswahili\n\nOr ask any specific question.",
      "study.textLoaded": "Source loaded",
      "study.tooShort": "Please load a longer piece of text first.",
      "study.loadFirst": "Load a book, document or text on the left first.",

      /* ---------------- About ---------------- */
      "about.heroEyebrow": "Zanzibar University",
      "about.heroTitle": "A digital library built for the Zanzibar University community.",
      "about.heroDesc": "We bring the university's academic collection online — searchable, borrowable, and paired with a study assistant so every student and researcher can learn with confidence.",
      "about.missionEyebrow": "Our mission",
      "about.missionTitle": "Knowledge that is open to everyone.",
      "about.missionP1": "The Zanzibar University Digital Library exists to serve students, lecturers and researchers with a modern, accessible, and trustworthy academic collection. We combine the university's heritage with new tools for study and discovery.",
      "about.missionP2": "Every title in the catalogue is curated by library staff. Books can be searched by title, author, subject, ISBN, publisher or year, and the AI Study Assistant helps readers understand what they find.",
      "about.missionCardTitle": "Curated collection",
      "about.missionCardDesc": "Selected academic and general titles, organised by subject area.",
      "about.missionCardTitle2": "Search that works",
      "about.missionCardDesc2": "Find books by title, author, ISBN, subject, publisher, year or keywords.",
      "about.missionCardTitle3": "AI Study Assistant",
      "about.missionCardDesc3": "Summarise, explain, generate questions, or translate — no sign-up needed.",
      "about.numbersEyebrow": "By the numbers",
      "about.numbersTitle": "A growing library",
      "about.number1": "Books catalogued",
      "about.number2": "Subject areas",
      "about.number3": "Registered members",
      "about.number4": "Founded",
      "about.timelineEyebrow": "Our story",
      "about.timelineTitle": "Milestones",
      "about.timelineDesc": "A brief history of the library at Zanzibar University.",
      "about.tl1Title": "The university is founded",
      "about.tl1Desc": "Zanzibar University opens its doors and establishes the first physical library collection.",
      "about.tl2Title": "Collection grows",
      "about.tl2Desc": "The library expands across all major academic disciplines, from law and business to education and health sciences.",
      "about.tl3Title": "Digital catalogue launched",
      "about.tl3Desc": "Books are catalogued digitally so students and staff can search the collection from anywhere on campus.",
      "about.tl4Title": "AI Study Assistant",
      "about.tl4Desc": "A new study workspace is added, giving every reader an AI assistant to summarise, explain and translate the books they find.",
      "about.locationEyebrow": "Where we are",
      "about.locationTitle": "Rooted in Zanzibar.",
      "about.locationP1": "The library is part of Zanzibar University, a higher-education institution serving Zanzibar and the wider East African region. Our students and staff come from across the islands and beyond.",
      "about.locationP2": "The digital library is designed to be accessible everywhere — from lecture halls to home study spaces — while preserving the university's identity, heritage, and commitment to academic excellence.",
      "about.locationCardTitle": "Zanzibar, Tanzania",
      "about.locationCardDesc": "Serving students and researchers across the islands and the East African region.",
      "about.ctaTitle": "Explore the library today.",
      "about.ctaDesc": "Search the catalogue or open the AI Study Assistant — no account needed to begin.",
      "about.ctaSearch": "Search books",
      "about.ctaStudy": "Study with AI",

      /* ---------------- Contact ---------------- */
      "contact.back": "Back to home",
      "contact.eyebrow": "Get in touch",
      "contact.title": "Contact the library",
      "contact.desc": "Have a question about the collection, borrowing, or the AI Study Assistant? Send us a message and the library team will get back to you.",
      "contact.formTitle": "Send a message",
      "contact.formDesc": "We usually reply within 1–2 working days.",
      "contact.nameLabel": "Full name",
      "contact.emailLabel": "Email address",
      "contact.subjectLabel": "Subject",
      "contact.messageLabel": "Message",
      "contact.send": "Send message",
      "contact.success": "Thank you — your message has been received.",
      "contact.errRequired": "This field is required.",
      "contact.errEmail": "Please enter a valid email address.",
      "contact.errMessage": "Please enter a message of at least 10 characters.",
      "contact.addressTitle": "Address",
      "contact.addressText": "Zanzibar University Library\nP.O. Box 2440\nTunguu, Zanzibar\nTanzania",
      "contact.emailTitle": "Email",
      "contact.phoneTitle": "Phone",
      "contact.hoursTitle": "Opening hours",
      "contact.hoursText": "Monday – Friday: 08:00 – 20:00\nSaturday: 09:00 – 16:00\nSunday: Closed",
      "contact.faqEyebrow": "FAQ",
      "contact.faqTitle": "Frequently asked questions",
      "contact.faqDesc": "Quick answers about the library and the AI Study Assistant.",
      "contact.faq1Q": "Do I need an account to use the library?",
      "contact.faq1A": "No. You can search the catalogue and use the AI Study Assistant without signing in. Admin access is separate and reserved for library staff.",
      "contact.faq2Q": "How do I borrow a book?",
      "contact.faq2A": "Visit the physical library with your university ID. If the book is marked \"Available\" in the catalogue, the front desk can issue it to you. Loan periods and renewal are handled in person.",
      "contact.faq3Q": "What can the AI Study Assistant do?",
      "contact.faq3A": "It can summarise a chapter or note, explain concepts simply, generate revision questions, and translate explanations to Kiswahili. Paste text on the Study with AI page and ask any question.",
      "contact.faq4Q": "Can I access the library from outside campus?",
      "contact.faq4A": "Yes. The catalogue and the AI Study Assistant are available anywhere you have an internet connection. Borrowing physical books is done on campus.",
      "contact.faq5Q": "I'm a staff member — how do I get admin access?",
      "contact.faq5A": "Admin accounts are issued by the library office. Contact us at library@zu.ac.tz and the team will arrange access.",

      /* ---------------- Admin — login ---------------- */
      "admin.loginTitle": "Admin sign in",
      "admin.loginDesc": "Reserved for library staff. Enter your credentials to continue.",
      "admin.emailLabel": "Email address",
      "admin.passwordLabel": "Password",
      "admin.signIn": "Sign in",
      "admin.showPassword": "Show password",
      "admin.hidePassword": "Hide password",
      "admin.invalidCredentials": "Invalid email or password.",
      "admin.demoLabel": "Demo credentials",
      "admin.demoEmail": "Email:",
      "admin.demoPassword": "Password:",
      "admin.backHome": "Back to library",
      "admin.errEmailRequired": "Email is required.",
      "admin.errEmailInvalid": "Enter a valid email address.",
      "admin.errPasswordRequired": "Password is required.",
      "admin.errPasswordShort": "Password is too short.",
      "admin.success": "Signed in — redirecting…",

      /* ---------------- Admin — shell / nav ---------------- */
      "admin.roleAdmin": "Admin panel",
      "admin.navDashboard": "Dashboard",
      "admin.navBooks": "Book management",
      "admin.navMessages": "Messages",
      "admin.navReports": "Reports",
      "admin.navSettings": "Settings",
      "admin.soon": "Soon",
      "admin.signedInAs": "Signed in as",
      "admin.logout": "Sign out",
      "admin.loggedOut": "Signed out",

      /* ---------------- Admin — dashboard ---------------- */
      "admin.welcomeSub": "Here's an overview of the library today.",
      "admin.overviewEyebrow": "Library overview",
      "admin.overviewTitle": "Everything at a glance",
      "admin.overviewDesc": "Use the sidebar to open book management, messages, reports and settings. Each section is being built one at a time.",
      "admin.comingSoonToast": "This section is coming soon.",
      "admin.statBooks": "Books catalogued",
      "admin.statCategories": "Subject areas",
      "admin.statLoans": "Active loans",
      "admin.statMessages": "Messages",

      /* ---------------- Admin — books ---------------- */
      "admin.booksTitle": "Book management",
      "admin.booksSub": "Add, edit and remove books from the catalogue.",

      "books.totalTitles": "Total titles",
      "books.totalCopies": "Total copies",
      "books.availableNow": "Available now",
      "books.onLoan": "On loan",
      "books.searchPlaceholder": "Search by title, author, ISBN…",
      "books.allCategories": "All categories",
      "books.allAvailability": "All availability",
      "books.available": "Available",
      "books.sortRecent": "Recently added",
      "books.sortTitle": "Title (A–Z)",
      "books.sortAuthor": "Author (A–Z)",
      "books.sortYear": "Year (newest)",
      "books.addBook": "Add book",
      "books.tableTitle": "Catalogue",
      "books.colBook": "Book",
      "books.colCategory": "Category",
      "books.colYear": "Year",
      "books.colPublisher": "Publisher",
      "books.colStatus": "Status",
      "books.colActions": "Actions",
      "books.emptyTitle": "No books found",
      "books.emptyDesc": "Try a different search or filter, or add a new book.",
      "books.addBookTitle": "New book",
      "books.editBookTitle": "Edit book",
      "books.saveBook": "Save book",
      "books.saveChanges": "Save changes",
      "books.uploadCover": "Upload cover",
      "books.uploadCoverHint": "PNG, JPG — max 2 MB. Or drag & drop.",
      "books.fieldTitle": "Title",
      "books.fieldAuthor": "Author",
      "books.fieldCategory": "Category",
      "books.fieldPublisher": "Publisher",
      "books.fieldYear": "Publication year",
      "books.fieldIsbn": "ISBN",
      "books.fieldPages": "Number of pages",
      "books.fieldEdition": "Edition",
      "books.fieldEditor": "Edited by",
      "books.fieldLanguage": "Language",
      "books.fieldTotalCopies": "Total copies",
      "books.fieldAvailableCopies": "Available copies",
      "books.fieldSummary": "Brief summary",
      "books.fieldKeywords": "Keywords (comma separated)",
      "books.fieldSubjects": "Subjects (comma separated)",
      "books.fieldCopies": "Copies",
      "books.noSummary": "No summary yet.",
      "books.saved": "Book saved",
      "books.deleted": "Book deleted",
      "books.fixErrors": "Please fill in the required fields.",
      "books.onlyImages": "Only image files are accepted.",
      "books.fileTooLarge": "Image is larger than 2 MB.",
      "books.confirmTitle": "Delete this book?",
      "books.confirmDesc": "This action cannot be undone.",
      "books.confirmYes": "Delete book",

      /* ---------------- Admin — messages ---------------- */
      "admin.messagesTitle": "Messages",
      "admin.messagesSub": "Read and respond to messages sent from the contact form.",

      "messages.total": "Total",
      "messages.unread": "Unread",
      "messages.read": "Read",
      "messages.today": "Today",
      "messages.all": "All",
      "messages.searchPlaceholder": "Search by name, email, subject or message…",
      "messages.sortNewest": "Newest first",
      "messages.sortOldest": "Oldest first",
      "messages.sortName": "Name (A–Z)",
      "messages.markAllRead": "Mark all as read",
      "messages.inbox": "Inbox",
      "messages.emptyTitle": "No messages",
      "messages.emptyDesc": "Messages sent from the public contact form will appear here.",
      "messages.message": "Message",
      "messages.noSubject": "(No subject)",
      "messages.unknownSender": "Unknown sender",
      "messages.justNow": "just now",
      "messages.minutesAgo": "min ago",
      "messages.hoursAgo": "hr ago",
      "messages.daysAgo": "days ago",
      "messages.reply": "Reply by email",
      "messages.markRead": "Mark as read",
      "messages.markUnread": "Mark as unread",
      "messages.markedRead": "Marked as read",
      "messages.markedUnread": "Marked as unread",
      "messages.toggleRead": "Toggle read",
      "messages.allAlreadyRead": "All messages are already read.",
      "messages.allMarkedRead": "All messages marked as read.",
      "messages.deleted": "Message deleted",
      "messages.confirmTitle": "Delete this message?",
      "messages.confirmDesc": "This action cannot be undone.",
      "messages.confirmYes": "Delete message",
      "messages.readInEmail": "Read in email",
      "messages.openGmail": "Open in Gmail",
      "messages.openMailApp": "Open in mail app",
      "messages.copyAddress": "Copy email address",
      "messages.moreOptions": "More options",
      "messages.noEmail": "This message has no email address.",
      "messages.openingGmail": "Opening Gmail…",
      "messages.openingMailApp": "Opening your mail app…",
      "messages.copied": "Email address copied",
      "messages.originalMessage": "Original message",
      "messages.from": "From",
      "messages.date": "Date",

      /* ---------------- Admin — reports ---------------- */
      "admin.reportsTitle": "Reports",
      "admin.reportsSub": "A snapshot of the catalogue, loans and messages.",

      "reports.sumBooks": "Books",
      "reports.sumCopies": "Copies",
      "reports.sumLoans": "Active loans",
      "reports.sumMessages": "Messages this month",
      "reports.byCategory": "Books by category",
      "reports.byCategoryDesc": "Distribution of titles across subject areas.",
      "reports.availability": "Availability",
      "reports.availabilityDesc": "Copies available vs on loan.",
      "reports.available": "Available",
      "reports.onLoan": "On loan",
      "reports.availablePercent": "available",
      "reports.booksOverTime": "Books added over time",
      "reports.booksOverTimeDesc": "Last 12 months of catalogue growth.",
      "reports.export": "Export report",
      "reports.exported": "Report downloaded",
      "reports.recentActivity": "Recent activity",
      "reports.recentActivityDesc": "Latest additions and messages.",
      "reports.uncategorised": "Uncategorised",
      "reports.unknownPublisher": "Unknown publisher",
      "reports.noBooks": "No books yet.",
      "reports.noActivity": "No activity yet.",

      /* ---------------- Admin — settings ---------------- */
      "admin.settingsTitle": "Settings",
      "admin.settingsSub": "Manage your profile, preferences and account.",

      "settings.profileTitle": "Profile",
      "settings.profileDesc": "Your name and photo, shown in the admin panel.",
      "settings.uploadPhoto": "Upload photo",
      "settings.takePhoto": "Take photo",
      "settings.removePhoto": "Remove",
      "settings.nameLabel": "Full name",
      "settings.emailLabel": "Email address",
      "settings.emailHint": "Email is fixed for admin accounts.",
      "settings.save": "Save",
      "settings.role": "Role",
      "settings.roleAdmin": "Administrator",
      "settings.memberSince": "Member since",
      "settings.accountTitle": "Account",
      "settings.accountDesc": "Change the password used to sign in to the admin panel.",
      "settings.pwCurrent": "Current password",
      "settings.pwNew": "New password",
      "settings.pwConfirm": "Confirm new password",
      "settings.pwUpdate": "Update password",
      "settings.pwDemoHint": "Demo only — the password is stored in this browser.",
      "settings.pwStrengthEmpty": "At least 8 characters.",
      "settings.pwStrengthWeak": "Weak password.",
      "settings.pwStrengthMedium": "Medium strength.",
      "settings.pwStrengthStrong": "Strong password.",
      "settings.prefsTitle": "Preferences",
      "settings.prefsDesc": "How the admin panel looks when you sign in.",
      "settings.prefLang": "Default language",
      "settings.prefLangHint": "Used when you first load a page.",
      "settings.prefTheme": "Default theme",
      "settings.prefThemeHint": "Applied the next time you open the panel.",
      "settings.themeLight": "Light",
      "settings.themeDark": "Dark",
      "settings.notifTitle": "Notifications",
      "settings.notifDesc": "Choose which updates you want to be notified about.",
      "settings.notifMessages": "New messages",
      "settings.notifMessagesHint": "When someone submits the contact form.",
      "settings.notifBooks": "New books",
      "settings.notifBooksHint": "When a title is added to the catalogue.",
      "settings.notifWeekly": "Weekly summary",
      "settings.notifWeeklyHint": "A weekly overview of loans and messages.",
      "settings.dangerTitle": "Danger zone",
      "settings.dangerDesc": "These actions cannot be undone.",
      "settings.dangerReset": "Reset demo data",
      "settings.dangerResetHint": "Delete all books and messages stored in this browser.",
      "settings.dangerResetBtn": "Reset",
      "settings.dangerSignout": "Sign out everywhere",
      "settings.dangerSignoutHint": "Clears your admin session in this browser.",
      "settings.dangerSignoutBtn": "Sign out",
      "settings.confirmResetTitle": "Reset demo data?",
      "settings.confirmResetDesc": "All books and messages will be deleted from this browser.",
      "settings.confirmResetYes": "Yes, reset",
      "settings.confirmSignoutTitle": "Sign out?",
      "settings.confirmSignoutDesc": "You will be signed out of the admin panel on this device.",
      "settings.confirmSignoutYes": "Sign out",
      "settings.nameRequired": "Please enter a name.",
      "settings.nameSaved": "Name updated",
      "settings.photoSaved": "Photo updated",
      "settings.photoRemoved": "Photo removed",
      "settings.onlyImages": "Only image files are accepted.",
      "settings.avatarTooLarge": "Image is larger than 4 MB.",
      "settings.pwWrongCurrent": "Current password is incorrect.",
      "settings.pwTooShort": "New password must be at least 8 characters.",
      "settings.pwMismatch": "Passwords do not match.",
      "settings.pwSaved": "Password updated",
      "settings.prefLangSaved": "Language preference saved",
      "settings.prefThemeSaved": "Theme preference saved",
      "settings.notifSaved": "Notification preference saved",
      "settings.resetDone": "Demo data reset",

      /* ---------------- Admin — camera ---------------- */
      "settings.cameraEyebrow": "Take photo",
      "settings.cameraTitle": "Take a photo",
      "settings.cameraDesc": "Allow camera access, then click Capture. Your photo will be cropped to a circle.",
      "settings.cameraWaiting": "Waiting for camera…",
      "settings.cameraCapture": "Capture",
      "settings.cameraDenied": "Camera access was denied. Please allow it in your browser settings.",
      "settings.cameraNotFound": "No camera was found on this device.",
      "settings.cameraBusy": "The camera is already in use by another app.",
      "settings.cameraInsecure": "Camera requires HTTPS (or localhost).",
      "settings.cameraUnsupported": "This browser does not support taking photos. Try Upload photo instead.",

      /* ---------------- Admin — sign-out ---------------- */
      "signout.loaderLabel": "Closing the session…",
      "signout.title": "Sign out?",
      "signout.desc": "Are you sure you want to sign out of the admin panel?",
      "signout.infoSession": "You'll need to sign in again to access the admin panel.",
      "signout.infoData": "Your books, messages and settings are saved in this browser.",
      "signout.confirm": "Sign out",
      "signout.all": "Sign out everywhere",
      "signout.back": "Back to dashboard",
      "signout.flash": "You've been signed out.",
      "signout.flashAll": "You've signed out everywhere."
    },

    sw: {
      /* ---------------- Common ---------------- */
      "common.cancel": "Ghairi",
      "common.edit": "Hariri",
      "common.delete": "Ondoa",

      /* ---------------- Home ---------------- */
      "home.eyebrow": "Karibu maktabani",
      "home.title": "Maktaba ya kisasa kwa wasomaji na watafiti makini.",
      "home.desc": "Gundua na soma kutoka mkusanyiko wa kazi za kitaaluma na za jumla — ukisaidiwa na msaidizi wa masomo wa AI. Hakuna akaunti inayohitajika kuanza.",
      "home.categoriesEyebrow": "Vinjari kwa somo",
      "home.categoriesTitle": "Makundi maarufu",
      "home.categoriesDesc": "Chagua eneo la somo ili kuchunguza mkusanyiko.",
      "home.aiEyebrow": "Msaidizi wa Masomo wa AI",
      "home.aiTitle": "Soma kwa akili, si kwa nguvu.",
      "home.aiDesc": "Bandika sura au maelezo yako, kisha mwombe msaidizi afanye muhtasari, aeleze, atengeneze maswali ya marudio, au atafsiri kwa Kiswahili.",
      "home.aiCta": "Fungua eneo la masomo",

      /* ---------------- Search ---------------- */
      "search.fieldLabel": "Sehemu ya utafutaji",
      "search.allFields": "Sehemu zote",
      "search.title": "Kichwa",
      "search.author": "Mwandishi",
      "search.isbn": "ISBN",
      "search.subject": "Somo",
      "search.publisher": "Mchapishaji",
      "search.year": "Mwaka wa kuchapishwa",
      "search.keywords": "Maneno muhimu",
      "search.categoryLabel": "Kundi",
      "search.allCategories": "Makundi yote",
      "search.button": "Tafuta",
      "search.placeholder": "Tafuta kwa kichwa, mwandishi, ISBN, somo au maneno muhimu…",

      /* ---------------- Search results ---------------- */
      "results.back": "Rudi nyumbani",
      "results.title": "Matokeo ya utafutaji",
      "results.sub": "Pata vitabu kwenye orodha.",
      "results.searchPlaceholder": "Tafuta kwa kichwa, mwandishi, ISBN, somo…",
      "results.filters": "Vichujio",
      "results.clearAll": "Futa vyote",
      "results.category": "Kundi",
      "results.availability": "Upataji",
      "results.sortBy": "Panga kwa",
      "results.emptyTitle": "Hakuna matokeo",
      "results.emptyDesc": "Jaribu neno lingine, au futa vichujio.",
      "results.none": "Hakuna vitabu",
      "results.oneBook": "kitabu kimepatikana",
      "results.manyBooks": "vitabu vimepatikana",
      "results.studyThis": "Soma kitabu hiki",

      /* ---------------- Stats ---------------- */
      "stats.books": "Vitabu vilivyoorodheshwa",
      "stats.categories": "Maeneo ya masomo",
      "stats.members": "Wanachama waliosajiliwa",
      "stats.loans": "Mikopo inayoendelea",

      /* ---------------- Nav + Footer ---------------- */
      "nav.home": "Nyumbani",
      "nav.study": "Soma na AI",
      "nav.about": "Kuhusu Maktaba",
      "nav.contact": "Mawasiliano",
      "footer.explore": "Vinjari",
      "footer.library": "Maktaba",
      "footer.staff": "Wafanyakazi",
      "footer.adminSignIn": "Ingia kama msimamizi",

      /* ---------------- Study with AI ---------------- */
      "study.back": "Rudi nyumbani",
      "study.eyebrow": "Msaidizi wa Masomo wa AI",
      "study.title": "Soma na AI",
      "study.desc": "Bandika sura au maelezo yako upande wa kushoto. Kisha mwombe msaidizi afanye muhtasari, aeleze, au atengeneze maswali ya marudio. Hakuna usajili unaohitajika.",

      "study.sourceTitle": "Chanzo chako",
      "study.sourceEmpty": "Hakuna chanzo kilichopakiwa",
      "study.sourceReady": "Tayari kusoma",
      "study.sourceUnused": "Bado haijatumika",
      "study.sourcePrefix": "Chanzo:",
      "study.noSourceSelected": "Hakuna chanzo kilichochaguliwa",
      "study.sourcePlaceholder": "Bandika sura, kipande cha makala, au maelezo yako hapa…",

      "study.tabSearch": "Tafuta kitabu",
      "study.tabUpload": "Pakia hati",
      "study.tabPaste": "Bandika maandishi",

      "study.bookSearchPlaceholder": "Tafuta kwa kichwa, mwandishi, somo, ISBN…",
      "study.bookSearchEmpty": "Hakuna vitabu vinavyolingana na utafutaji wako.",

      "study.dropTitle": "Dondosha hati hapa, au bofya kuchagua",
      "study.dropHint": "Inakubaliwa: PDF, TXT, MD, CSV — kikubwa 10 MB",
      "study.fileTooLarge": "Faili ni kubwa kuliko 10 MB.",
      "study.fileEmpty": "Faili hii haina maudhui.",
      "study.fileReadError": "Imeshindwa kusoma faili hii.",
      "study.fileLoaded": "Faili imepakiwa",
      "study.pdfLoading": "Inatoa maandishi kutoka PDF…",
      "study.pdfLoaded": "PDF imepakiwa",
      "study.pdfPages": "kurasa",
      "study.pdfEmpty": "Hakuna maandishi yaliyopatikana kwenye PDF hii.",
      "study.pdfReadError": "Imeshindwa kusoma PDF hii.",
      "study.pdfLoadError": "Imeshindwa kupakia kisomaji cha PDF.",

      "study.loadExample": "Pakia mfano",
      "study.clear": "Futa",
      "study.useText": "Tumia maandishi haya",

      "study.chatTitle": "Msaidizi wa masomo",
      "study.chatStatusWaiting": "Inasubiri chanzo chako",
      "study.chatStatusReady": "Tayari — uliza swali",
      "study.chatStatusThinking": "Inafikiri…",
      "study.chatPlaceholder": "Uliza swali kuhusu chanzo chako…",

      "study.enterFullscreen": "Ingia skrini kamili",
      "study.exitFullscreen": "Toka skrini kamili",
      "study.chatCleared": "Gumzo limefutwa",

      "study.actionSummarise": "Fanya muhtasari",
      "study.actionExplain": "Eleza",
      "study.actionQuestions": "Maswali ya marudio",
      "study.actionTranslate": "Tafsiri kwa Kiswahili",

      "study.welcome": "Habari! Tafuta kitabu, pakia hati, au bandika maandishi upande wa kushoto. Kisha niombe nifanye muhtasari, nieleze, nitengeneze maswali, au nitaifasiri kwa Kiswahili.",
      "study.ackText": "Sawa — nimeisoma maandishi yako.",
      "study.ackHint": "Sasa unaweza kuniomba:\n\n- Nifanye muhtasari\n- Nieleze kwa urahisi\n- Nitengenezee maswali ya marudio\n- Nitatfsiri kwa Kiswahili\n\nAu uliza swali lolote mahususi.",
      "study.textLoaded": "Chanzo kimepakiwa",
      "study.tooShort": "Tafadhali pakia maandishi marefu kwanza.",
      "study.loadFirst": "Pakia kitabu, hati au maandishi upande wa kushoto kwanza.",

      /* ---------------- About ---------------- */
      "about.heroEyebrow": "Chuo Kikuu cha Zanzibar",
      "about.heroTitle": "Maktaba ya kidijitali iliyojengwa kwa ajili ya jamii ya Chuo Kikuu cha Zanzibar.",
      "about.heroDesc": "Tunakuleta mkusanyiko wa kitaaluma wa chuo mtandaoni — unaotafutika, unaokopwa, na unaoambatana na msaidizi wa masomo ili kila mwanafunzi na mtafiti aweze kujifunza kwa uhakika.",
      "about.missionEyebrow": "Dhamira yetu",
      "about.missionTitle": "Maarifa yaliyo wazi kwa kila mtu.",
      "about.missionP1": "Maktaba ya Kidijitali ya Chuo Kikuu cha Zanzibar ipo kuwahudumia wanafunzi, wahadhiri na watafiti kwa mkusanyiko wa kitaaluma wa kisasa, unaofikika, na unaoaminika. Tunaunganisha urithi wa chuo na zana mpya za kusoma na kugundua.",
      "about.missionP2": "Kila kichwa katika orodha huchaguliwa na wafanyakazi wa maktaba. Vitabu vinaweza kutafutwa kwa kichwa, mwandishi, somo, ISBN, mchapishaji au mwaka, na Msaidizi wa Masomo wa AI huwasaidia wasomaji kuelewa wanachokipata.",
      "about.missionCardTitle": "Mkusanyiko uliochaguliwa",
      "about.missionCardDesc": "Vitabu vya kitaaluma na vya jumla vilivyochaguliwa, vimepangwa kwa eneo la somo.",
      "about.missionCardTitle2": "Utafutaji unaofanya kazi",
      "about.missionCardDesc2": "Pata vitabu kwa kichwa, mwandishi, ISBN, somo, mchapishaji, mwaka au maneno muhimu.",
      "about.missionCardTitle3": "Msaidizi wa Masomo wa AI",
      "about.missionCardDesc3": "Fanya muhtasari, eleza, tengeneza maswali, au tafsiri — hakuna usajili unaohitajika.",
      "about.numbersEyebrow": "Kwa idadi",
      "about.numbersTitle": "Maktaba inayokua",
      "about.number1": "Vitabu vilivyoorodheshwa",
      "about.number2": "Maeneo ya masomo",
      "about.number3": "Wanachama waliosajiliwa",
      "about.number4": "Ilianzishwa",
      "about.timelineEyebrow": "Historia yetu",
      "about.timelineTitle": "Hatua muhimu",
      "about.timelineDesc": "Historia fupi ya maktaba katika Chuo Kikuu cha Zanzibar.",
      "about.tl1Title": "Chuo kimeanzishwa",
      "about.tl1Desc": "Chuo Kikuu cha Zanzibar kinafungua milango yake na kuanzisha mkusanyiko wa kwanza wa maktaba halisi.",
      "about.tl2Title": "Mkusanyiko unakua",
      "about.tl2Desc": "Maktaba inaenea katika taaluma zote kuu, kutoka sheria na biashara hadi elimu na sayansi ya afya.",
      "about.tl3Title": "Orodha ya kidijitali imezinduliwa",
      "about.tl3Desc": "Vitabu vinaorodheshwa kidijitali ili wanafunzi na wafanyakazi waweze kutafuta mkusanyiko kutoka mahali popote chuoni.",
      "about.tl4Title": "Msaidizi wa Masomo wa AI",
      "about.tl4Desc": "Eneo jipya la masomo limeongezwa, likimpa kila msomaji msaidizi wa AI kufanya muhtasari, kueleza na kutafsiri vitabu anavyovipata.",
      "about.locationEyebrow": "Tulipo",
      "about.locationTitle": "Tumekita mizizi Zanzibar.",
      "about.locationP1": "Maktaba ni sehemu ya Chuo Kikuu cha Zanzibar, taasisi ya elimu ya juu inayohudumia Zanzibar na kanda pana ya Afrika Mashariki. Wanafunzi na wafanyakazi wetu wanatoka visiwani na nje yake.",
      "about.locationP2": "Maktaba ya kidijitali imeundwa kufikiwa kila mahali — kutoka kumbi za mihadhara hadi maeneo ya kusomea nyumbani — huku ikihifadhi utambulisho, urithi na kujitolea kwa chuo kwa ubora wa kitaaluma.",
      "about.locationCardTitle": "Zanzibar, Tanzania",
      "about.locationCardDesc": "Inawahudumia wanafunzi na watafiti kote visiwani na kanda ya Afrika Mashariki.",
      "about.ctaTitle": "Gundua maktaba leo.",
      "about.ctaDesc": "Tafuta kwenye orodha au fungua Msaidizi wa Masomo wa AI — hakuna akaunti inayohitajika kuanza.",
      "about.ctaSearch": "Tafuta vitabu",
      "about.ctaStudy": "Soma na AI",

      /* ---------------- Contact ---------------- */
      "contact.back": "Rudi nyumbani",
      "contact.eyebrow": "Wasiliana nasi",
      "contact.title": "Wasiliana na maktaba",
      "contact.desc": "Una swali kuhusu mkusanyiko, ukopaji, au Msaidizi wa Masomo wa AI? Tutumie ujumbe na timu ya maktaba itakujibu.",
      "contact.formTitle": "Tuma ujumbe",
      "contact.formDesc": "Kwa kawaida hujibu ndani ya siku 1–2 za kazi.",
      "contact.nameLabel": "Jina kamili",
      "contact.emailLabel": "Barua pepe",
      "contact.subjectLabel": "Kichwa cha habari",
      "contact.messageLabel": "Ujumbe",
      "contact.send": "Tuma ujumbe",
      "contact.success": "Asante — ujumbe wako umepokelewa.",
      "contact.errRequired": "Sehemu hii inahitajika.",
      "contact.errEmail": "Tafadhali weka barua pepe sahihi.",
      "contact.errMessage": "Tafadhali weka ujumbe wa angalau herufi 10.",
      "contact.addressTitle": "Anwani",
      "contact.addressText": "Maktaba ya Chuo Kikuu cha Zanzibar\nS.L.P 2440\nTunguu, Zanzibar\nTanzania",
      "contact.emailTitle": "Barua pepe",
      "contact.phoneTitle": "Simu",
      "contact.hoursTitle": "Saa za kufungua",
      "contact.hoursText": "Jumatatu – Ijumaa: 08:00 – 20:00\nJumamosi: 09:00 – 16:00\nJumapili: Imefungwa",
      "contact.faqEyebrow": "Maswali",
      "contact.faqTitle": "Maswali yanayoulizwa mara kwa mara",
      "contact.faqDesc": "Majibu ya haraka kuhusu maktaba na Msaidizi wa Masomo wa AI.",
      "contact.faq1Q": "Nahitaji akaunti kutumia maktaba?",
      "contact.faq1A": "Hapana. Unaweza kutafuta kwenye orodha na kutumia Msaidizi wa Masomo wa AI bila kuingia. Ufikiaji wa msimamizi ni tofauti na umehifadhiwa kwa wafanyakazi wa maktaba.",
      "contact.faq2Q": "Ninawezaje kukopa kitabu?",
      "contact.faq2A": "Tembelea maktaba halisi ukiwa na kitambulisho chako cha chuo. Ikiwa kitabu kimewekwa \"Kinapatikana\" kwenye orodha, dawati la mbele linaweza kukikopesha. Muda wa mkopo na uhuishaji hufanywa ana kwa ana.",
      "contact.faq3Q": "Msaidizi wa Masomo wa AI anaweza kufanya nini?",
      "contact.faq3A": "Anaweza kufanya muhtasari wa sura au maelezo, kueleza dhana kwa urahisi, kutengeneza maswali ya marudio, na kutafsiri maelezo kwa Kiswahili. Bandika maandishi kwenye ukurasa wa Soma na AI na uulize swali lolote.",
      "contact.faq4Q": "Naweza kufikia maktaba nikiwa nje ya chuo?",
      "contact.faq4A": "Ndiyo. Orodha na Msaidizi wa Masomo wa AI vinapatikana mahali popote ulipo na mtandao. Ukopaji wa vitabu halisi hufanyika chuoni.",
      "contact.faq5Q": "Mimi ni mfanyakazi — ninawezaje kupata ufikiaji wa msimamizi?",
      "contact.faq5A": "Akaunti za msimamizi hutolewa na ofisi ya maktaba. Wasiliana nasi kwa library@zu.ac.tz na timu itapanga ufikiaji.",

      /* ---------------- Admin — login ---------------- */
      "admin.loginTitle": "Ingia kama msimamizi",
      "admin.loginDesc": "Imehifadhiwa kwa wafanyakazi wa maktaba. Weka vitambulisho vyako kuendelea.",
      "admin.emailLabel": "Barua pepe",
      "admin.passwordLabel": "Nenosiri",
      "admin.signIn": "Ingia",
      "admin.showPassword": "Onyesha nenosiri",
      "admin.hidePassword": "Ficha nenosiri",
      "admin.invalidCredentials": "Barua pepe au nenosiri si sahihi.",
      "admin.demoLabel": "Vitambulisho vya majaribio",
      "admin.demoEmail": "Barua pepe:",
      "admin.demoPassword": "Nenosiri:",
      "admin.backHome": "Rudi maktabani",
      "admin.errEmailRequired": "Barua pepe inahitajika.",
      "admin.errEmailInvalid": "Weka barua pepe sahihi.",
      "admin.errPasswordRequired": "Nenosiri linahitajika.",
      "admin.errPasswordShort": "Nenosiri ni fupi mno.",
      "admin.success": "Umeingia — inaelekeza…",

      /* ---------------- Admin — shell / nav ---------------- */
      "admin.roleAdmin": "Paneli ya msimamizi",
      "admin.navDashboard": "Dashibodi",
      "admin.navBooks": "Usimamizi wa vitabu",
      "admin.navMessages": "Ujumbe",
      "admin.navReports": "Ripoti",
      "admin.navSettings": "Mipangilio",
      "admin.soon": "Bado",
      "admin.signedInAs": "Umeingia kama",
      "admin.logout": "Toka",
      "admin.loggedOut": "Umetoka",

      /* ---------------- Admin — dashboard ---------------- */
      "admin.welcomeSub": "Haya ni muhtasari wa maktaba leo.",
      "admin.overviewEyebrow": "Muhtasari wa maktaba",
      "admin.overviewTitle": "Kila kitu kwa mtazamo mmoja",
      "admin.overviewDesc": "Tumia menyu ya kando kufungua usimamizi wa vitabu, ujumbe, ripoti na mipangilio. Kila sehemu inajengwa moja baada ya nyingine.",
      "admin.comingSoonToast": "Sehemu hii inakuja hivi karibuni.",
      "admin.statBooks": "Vitabu vilivyomo",
      "admin.statCategories": "Maeneo ya masomo",
      "admin.statLoans": "Mikopo inayoendelea",
      "admin.statMessages": "Ujumbe",

      /* ---------------- Admin — books ---------------- */
      "admin.booksTitle": "Usimamizi wa vitabu",
      "admin.booksSub": "Ongeza, hariri na ondoa vitabu kwenye orodha.",

      "books.totalTitles": "Jumla ya vitabu",
      "books.totalCopies": "Jumla ya nakala",
      "books.availableNow": "Vinapatikana sasa",
      "books.onLoan": "Vimekopwa",
      "books.searchPlaceholder": "Tafuta kwa kichwa, mwandishi, ISBN…",
      "books.allCategories": "Makundi yote",
      "books.allAvailability": "Upataji wote",
      "books.available": "Kinapatikana",
      "books.sortRecent": "Vipya kwanza",
      "books.sortTitle": "Kichwa (A–Z)",
      "books.sortAuthor": "Mwandishi (A–Z)",
      "books.sortYear": "Mwaka (mpya kwanza)",
      "books.addBook": "Ongeza kitabu",
      "books.tableTitle": "Orodha",
      "books.colBook": "Kitabu",
      "books.colCategory": "Kundi",
      "books.colYear": "Mwaka",
      "books.colPublisher": "Mchapishaji",
      "books.colStatus": "Hali",
      "books.colActions": "Vitendo",
      "books.emptyTitle": "Hakuna vitabu",
      "books.emptyDesc": "Jaribu utafutaji au kichujio tofauti, au ongeza kitabu kipya.",
      "books.addBookTitle": "Kitabu kipya",
      "books.editBookTitle": "Hariri kitabu",
      "books.saveBook": "Hifadhi kitabu",
      "books.saveChanges": "Hifadhi mabadiliko",
      "books.uploadCover": "Pakia jalada",
      "books.uploadCoverHint": "PNG, JPG — kikubwa 2 MB. Au buruta na udondoshe.",
      "books.fieldTitle": "Kichwa",
      "books.fieldAuthor": "Mwandishi",
      "books.fieldCategory": "Kundi",
      "books.fieldPublisher": "Mchapishaji",
      "books.fieldYear": "Mwaka wa kuchapishwa",
      "books.fieldIsbn": "ISBN",
      "books.fieldPages": "Idadi ya kurasa",
      "books.fieldEdition": "Toleo",
      "books.fieldEditor": "Iliyohaririwa na",
      "books.fieldLanguage": "Lugha",
      "books.fieldTotalCopies": "Jumla ya nakala",
      "books.fieldAvailableCopies": "Nakala zinazopatikana",
      "books.fieldSummary": "Muhtasari mfupi",
      "books.fieldKeywords": "Maneno muhimu (tenganisha kwa koma)",
      "books.fieldSubjects": "Masomo (tenganisha kwa koma)",
      "books.fieldCopies": "Nakala",
      "books.noSummary": "Hakuna muhtasari bado.",
      "books.saved": "Kitabu kimehifadhiwa",
      "books.deleted": "Kitabu kimeondolewa",
      "books.fixErrors": "Tafadhali jaza sehemu zinazohitajika.",
      "books.onlyImages": "Faili za picha pekee zinakubaliwa.",
      "books.fileTooLarge": "Picha ni kubwa kuliko 2 MB.",
      "books.confirmTitle": "Ondoa kitabu hiki?",
      "books.confirmDesc": "Kitendo hiki hakiwezi kutenduliwa.",
      "books.confirmYes": "Ondoa kitabu",

      /* ---------------- Admin — messages ---------------- */
      "admin.messagesTitle": "Ujumbe",
      "admin.messagesSub": "Soma na jibu ujumbe uliotumwa kutoka fomu ya mawasiliano.",

      "messages.total": "Jumla",
      "messages.unread": "Haijasomwa",
      "messages.read": "Imesomwa",
      "messages.today": "Leo",
      "messages.all": "Zote",
      "messages.searchPlaceholder": "Tafuta kwa jina, barua pepe, kichwa au ujumbe…",
      "messages.sortNewest": "Mpya kwanza",
      "messages.sortOldest": "Za zamani kwanza",
      "messages.sortName": "Jina (A–Z)",
      "messages.markAllRead": "Weka zote kama zilizosomwa",
      "messages.inbox": "Kikasha",
      "messages.emptyTitle": "Hakuna ujumbe",
      "messages.emptyDesc": "Ujumbe unaotumwa kutoka fomu ya mawasiliano utaonekana hapa.",
      "messages.message": "Ujumbe",
      "messages.noSubject": "(Hakuna kichwa)",
      "messages.unknownSender": "Mtumaji asiyejulikana",
      "messages.justNow": "sasa hivi",
      "messages.minutesAgo": "dakika zilizopita",
      "messages.hoursAgo": "saa zilizopita",
      "messages.daysAgo": "siku zilizopita",
      "messages.reply": "Jibu kwa barua pepe",
      "messages.markRead": "Weka kama imesomwa",
      "messages.markUnread": "Weka kama haijasomwa",
      "messages.markedRead": "Imewekwa kama imesomwa",
      "messages.markedUnread": "Imewekwa kama haijasomwa",
      "messages.toggleRead": "Badilisha hali ya kusoma",
      "messages.allAlreadyRead": "Ujumbe wote tayari umesomwa.",
      "messages.allMarkedRead": "Ujumbe wote umewekwa kama umesomwa.",
      "messages.deleted": "Ujumbe umefutwa",
      "messages.confirmTitle": "Futa ujumbe huu?",
      "messages.confirmDesc": "Kitendo hiki hakiwezi kutenduliwa.",
      "messages.confirmYes": "Futa ujumbe",
      "messages.readInEmail": "Soma kwa barua pepe",
      "messages.openGmail": "Fungua kwenye Gmail",
      "messages.openMailApp": "Fungua kwenye programu ya barua pepe",
      "messages.copyAddress": "Nakili anwani ya barua pepe",
      "messages.moreOptions": "Chaguo zaidi",
      "messages.noEmail": "Ujumbe huu hauna anwani ya barua pepe.",
      "messages.openingGmail": "Inafungua Gmail…",
      "messages.openingMailApp": "Inafungua programu yako ya barua pepe…",
      "messages.copied": "Anwani ya barua pepe imenakiliwa",
      "messages.originalMessage": "Ujumbe halisi",
      "messages.from": "Kutoka",
      "messages.date": "Tarehe",

      /* ---------------- Admin — reports ---------------- */
      "admin.reportsTitle": "Ripoti",
      "admin.reportsSub": "Muhtasari wa orodha, mikopo na ujumbe.",

      "reports.sumBooks": "Vitabu",
      "reports.sumCopies": "Nakala",
      "reports.sumLoans": "Mikopo hai",
      "reports.sumMessages": "Ujumbe mwezi huu",
      "reports.byCategory": "Vitabu kwa kundi",
      "reports.byCategoryDesc": "Mgawanyo wa vitabu katika maeneo ya masomo.",
      "reports.availability": "Upataji",
      "reports.availabilityDesc": "Nakala zinazopatikana dhidi ya zilizokopwa.",
      "reports.available": "Vinapatikana",
      "reports.onLoan": "Vimekopwa",
      "reports.availablePercent": "vinapatikana",
      "reports.booksOverTime": "Vitabu vilivyoongezwa kwa muda",
      "reports.booksOverTimeDesc": "Ukuaji wa orodha kwa miezi 12 iliyopita.",
      "reports.export": "Pakua ripoti",
      "reports.exported": "Ripoti imepakuliwa",
      "reports.recentActivity": "Shughuli za hivi karibuni",
      "reports.recentActivityDesc": "Nyongeza na ujumbe wa hivi karibuni.",
      "reports.uncategorised": "Bila kundi",
      "reports.unknownPublisher": "Mchapishaji asiyefahamika",
      "reports.noBooks": "Hakuna vitabu bado.",
      "reports.noActivity": "Hakuna shughuli bado.",

      /* ---------------- Admin — settings ---------------- */
      "admin.settingsTitle": "Mipangilio",
      "admin.settingsSub": "Simamia wasifu, mapendeleo na akaunti yako.",

      "settings.profileTitle": "Wasifu",
      "settings.profileDesc": "Jina na picha yako, vinaonekana kwenye paneli ya msimamizi.",
      "settings.uploadPhoto": "Pakia picha",
      "settings.takePhoto": "Piga picha",
      "settings.removePhoto": "Ondoa",
      "settings.nameLabel": "Jina kamili",
      "settings.emailLabel": "Barua pepe",
      "settings.emailHint": "Barua pepe haiwezi kubadilishwa kwa akaunti za msimamizi.",
      "settings.save": "Hifadhi",
      "settings.role": "Wajibu",
      "settings.roleAdmin": "Msimamizi",
      "settings.memberSince": "Mwanachama tangu",
      "settings.accountTitle": "Akaunti",
      "settings.accountDesc": "Badilisha nenosiri la kuingia kwenye paneli ya msimamizi.",
      "settings.pwCurrent": "Nenosiri la sasa",
      "settings.pwNew": "Nenosiri jipya",
      "settings.pwConfirm": "Thibitisha nenosiri jipya",
      "settings.pwUpdate": "Sasisha nenosiri",
      "settings.pwDemoHint": "Demo pekee — nenosiri huhifadhiwa kwenye kivinjari hiki.",
      "settings.pwStrengthEmpty": "Angalau herufi 8.",
      "settings.pwStrengthWeak": "Nenosiri hafifu.",
      "settings.pwStrengthMedium": "Nguvu ya wastani.",
      "settings.pwStrengthStrong": "Nenosiri imara.",
      "settings.prefsTitle": "Mapendeleo",
      "settings.prefsDesc": "Jinsi paneli ya msimamizi inavyoonekana unapoingia.",
      "settings.prefLang": "Lugha chaguomsingi",
      "settings.prefLangHint": "Hutumika unapofungua ukurasa kwa mara ya kwanza.",
      "settings.prefTheme": "Mandhari chaguomsingi",
      "settings.prefThemeHint": "Hutumika unapofungua paneli ijayo.",
      "settings.themeLight": "Nuru",
      "settings.themeDark": "Giza",
      "settings.notifTitle": "Arifa",
      "settings.notifDesc": "Chagua taarifa unazotaka kupokea.",
      "settings.notifMessages": "Ujumbe mpya",
      "settings.notifMessagesHint": "Mtu anapotuma fomu ya mawasiliano.",
      "settings.notifBooks": "Vitabu vipya",
      "settings.notifBooksHint": "Kitabu kinapoongezwa kwenye orodha.",
      "settings.notifWeekly": "Muhtasari wa wiki",
      "settings.notifWeeklyHint": "Muhtasari wa kila wiki wa mikopo na ujumbe.",
      "settings.dangerTitle": "Eneo la hatari",
      "settings.dangerDesc": "Vitendo hivi hakiwezi kutenduliwa.",
      "settings.dangerReset": "Weka upya data ya majaribio",
      "settings.dangerResetHint": "Futa vitabu na ujumbe wote uliohifadhiwa kwenye kivinjari hiki.",
      "settings.dangerResetBtn": "Weka upya",
      "settings.dangerSignout": "Toka kwenye vifaa vyote",
      "settings.dangerSignoutHint": "Inafuta kipindi chako cha msimamizi kwenye kivinjari hiki.",
      "settings.dangerSignoutBtn": "Toka",
      "settings.confirmResetTitle": "Weka upya data ya majaribio?",
      "settings.confirmResetDesc": "Vitabu na ujumbe wote vitafutwa kwenye kivinjari hiki.",
      "settings.confirmResetYes": "Ndiyo, weka upya",
      "settings.confirmSignoutTitle": "Toka?",
      "settings.confirmSignoutDesc": "Utatolewa kwenye paneli ya msimamizi kwenye kifaa hiki.",
      "settings.confirmSignoutYes": "Toka",
      "settings.nameRequired": "Tafadhali weka jina.",
      "settings.nameSaved": "Jina limesasishwa",
      "settings.photoSaved": "Picha imesasishwa",
      "settings.photoRemoved": "Picha imeondolewa",
      "settings.onlyImages": "Faili za picha pekee zinakubaliwa.",
      "settings.avatarTooLarge": "Picha ni kubwa kuliko 4 MB.",
      "settings.pwWrongCurrent": "Nenosiri la sasa si sahihi.",
      "settings.pwTooShort": "Nenosiri jipya liwe angalau herufi 8.",
      "settings.pwMismatch": "Manenosiri hayafanani.",
      "settings.pwSaved": "Nenosiri limesasishwa",
      "settings.prefLangSaved": "Lugha imehifadhiwa",
      "settings.prefThemeSaved": "Mandhari imehifadhiwa",
      "settings.notifSaved": "Arifa imehifadhiwa",
      "settings.resetDone": "Data ya majaribio imewekwa upya",

      /* ---------------- Admin — camera ---------------- */
      "settings.cameraEyebrow": "Piga picha",
      "settings.cameraTitle": "Piga picha",
      "settings.cameraDesc": "Ruhusu ufikiaji wa kamera, kisha bofya Nasa. Picha yako itakatwa kuwa duara.",
      "settings.cameraWaiting": "Inasubiri kamera…",
      "settings.cameraCapture": "Nasa",
      "settings.cameraDenied": "Ufikiaji wa kamera umekataliwa. Tafadhali ruhusu kwenye mipangilio ya kivinjari.",
      "settings.cameraNotFound": "Hakuna kamera iliyopatikana kwenye kifaa hiki.",
      "settings.cameraBusy": "Kamera inatumiwa na programu nyingine.",
      "settings.cameraInsecure": "Kamera inahitaji HTTPS (au localhost).",
      "settings.cameraUnsupported": "Kivinjari hiki hakiwezi kupiga picha. Tumia Pakia picha badala yake.",

      /* ---------------- Admin — sign-out ---------------- */
      "signout.loaderLabel": "Inafunga kipindi…",
      "signout.title": "Toka?",
      "signout.desc": "Una uhakika unataka kutoka kwenye paneli ya msimamizi?",
      "signout.infoSession": "Utahitaji kuingia tena ili kufikia paneli ya msimamizi.",
      "signout.infoData": "Vitabu, ujumbe na mipangilio yako vimehifadhiwa kwenye kivinjari hiki.",
      "signout.confirm": "Toka",
      "signout.all": "Toka kwenye vifaa vyote",
      "signout.back": "Rudi kwenye dashibodi",
      "signout.flash": "Umetoka.",
      "signout.flashAll": "Umetoka kwenye vifaa vyote."
    }
  };

  /* ============================================================
     LANGUAGE CONTROLLER
     ============================================================ */
  var LANG_KEY = "zu_lang";

  function get() {
    try {
      var saved = localStorage.getItem(LANG_KEY);
      return saved === "sw" ? "sw" : "en";
    } catch (e) { return "en"; }
  }

  function translate(lang) {
    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var text = (DICT[lang] && DICT[lang][key]) || (DICT.en[key]);
      if (text != null) el.textContent = text;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      var text = (DICT[lang] && DICT[lang][key]) || (DICT.en[key]);
      if (text != null) el.setAttribute("placeholder", text);
    });

    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
    });

    document.dispatchEvent(new CustomEvent("languagechange", { detail: { lang: lang } }));
  }

  function set(lang) {
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    translate(lang);
  }

  function initLanguage() {
    translate(get());

    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      if (btn._langBound) return;
      btn._langBound = true;
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-lang");
        if (lang === get()) return;
        set(lang);
      });
    });
  }

  /* ============================================================
     THEME CONTROLLER (shared — every page loads this file)
     ============================================================ */
  function initTheme() {
    var THEME_KEY = "zu_theme";
    var root = document.documentElement;

    function apply(theme) {
      if (theme !== "dark" && theme !== "light") theme = "light";
      root.setAttribute("data-theme", theme);
    }

    function saved() {
      try {
        var v = localStorage.getItem(THEME_KEY);
        return (v === "dark" || v === "light") ? v : null;
      } catch (e) { return null; }
    }

    function toggle() {
      var current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      var next = current === "dark" ? "light" : "dark";
      apply(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    }

    function bind() {
      var s = saved();
      if (s) apply(s);

      document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
        if (btn._themeBound) return;
        btn._themeBound = true;
        btn.addEventListener("click", toggle);
      });
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", bind);
    } else {
      bind();
    }

    /* Cross-tab sync */
    window.addEventListener("storage", function (e) {
      if (e.key === THEME_KEY && e.newValue) apply(e.newValue);
    });
  }

  /* ============================================================
     BOOT
     ============================================================ */
  function boot() {
    initLanguage();
    initTheme();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  /* Public API */
  window.Language = {
    get: get,
    set: set,
    t: function (key) {
      var lang = get();
      return (DICT[lang] && DICT[lang][key]) || DICT.en[key] || key;
    }
  };
})();