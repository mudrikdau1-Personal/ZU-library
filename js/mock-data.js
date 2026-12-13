/* ============================================================
   LMC — mock-data.js
   Reference data for the frontend phase:
     - Categories (17)
     - Books (54) with all nine bibliographic areas
     - Demo dashboard data
   Read-only. Do not mutate these objects at runtime.
   ============================================================ */
(function (global) {
  "use strict";

  /* ============================================================
     CATEGORIES
     ============================================================ */
  var categories = [
    { slug: "economics",        labelKey: "category.economics",        icon: "chart-line" },
    { slug: "development",      labelKey: "category.development",      icon: "globe" },
    { slug: "religion",         labelKey: "category.religion",         icon: "book-open" },
    { slug: "education",        labelKey: "category.education",        icon: "graduation-cap" },
    { slug: "computer-science", labelKey: "category.computerScience",  icon: "cpu" },
    { slug: "business",         labelKey: "category.business",         icon: "briefcase" },
    { slug: "agriculture",      labelKey: "category.agriculture",      icon: "leaf" },
    { slug: "health",           labelKey: "category.health",           icon: "heart-pulse" },
    { slug: "social-sciences",  labelKey: "category.socialSciences",   icon: "users" },
    { slug: "history",          labelKey: "category.history",          icon: "landmark" },
    { slug: "literature",       labelKey: "category.literature",       icon: "feather" },
    { slug: "law",              labelKey: "category.law",              icon: "scale" },
    { slug: "political-science",labelKey: "category.politicalScience", icon: "flag" },
    { slug: "environmental",    labelKey: "category.environmental",    icon: "trees" },
    { slug: "engineering",      labelKey: "category.engineering",      icon: "wrench" },
    { slug: "mathematics",      labelKey: "category.mathematics",      icon: "sigma" },
    { slug: "general",          labelKey: "category.general",          icon: "library" }
  ];

  /* ============================================================
     BOOKS
     Each record has:
       id, cover (generated), category, subcategory, subjects[],
       keywords[], language, authorBio, totalCopies, availableCopies,
       shelfLocation, accessionNumber, status, dateAdded
       areas: { area0..area8 } — the nine ISBD-inspired areas
     ============================================================ */
  var books = [

    /* ---------- ECONOMICS ---------- */
    {
      id: "BK-0001",
      category: "economics",
      subcategory: "Microeconomics",
      subjects: ["Microeconomics", "Consumer behaviour", "Market structures"],
      keywords: ["microeconomics", "demand", "supply", "elasticity", "consumer"],
      language: "English",
      authorBio: "Varian is a professor of economics known for his work on microeconomic theory and information economics.",
      totalCopies: 5,
      availableCopies: 3,
      shelfLocation: "EC-A-03",
      accessionNumber: "ACC-2019-0041",
      status: "available",
      dateAdded: "2023-04-12",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Intermediate Microeconomics",
          subtitle: "A Modern Approach",
          parallelTitle: "",
          statementOfResponsibility: "Hal R. Varian, Marc J. Melitz",
          authors: ["Hal R. Varian", "Marc J. Melitz"],
          contributors: []
        },
        area2: { editionStatement: "9th edition", editionResponsibility: "Hal R. Varian" },
        area3: { materialSpecific: "Mathematical appendices included", resourceSpecific: "" },
        area4: {
          place: "New York",
          publisher: "W. W. Norton & Company",
          publicationDate: "2019",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "832 pages",
          illustrations: "illustrations",
          dimensions: "26 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "Index: pp. 801–832",
          contentsNote: "",
          languageNote: "English",
          summary: "A comprehensive treatment of intermediate microeconomic theory, covering consumer choice, producer theory, market equilibrium, and welfare economics.",
          otherNotes: ""
        },
        area8: {
          isbn: "9780393690106",
          issn: "",
          doi: "",
          price: "USD 145.00",
          digitalUrl: ""
        }
      }
    },
    {
      id: "BK-0002",
      category: "economics",
      subcategory: "Macroeconomics",
      subjects: ["Macroeconomics", "Economic growth", "Fiscal policy"],
      keywords: ["macroeconomics", "growth", "inflation", "policy", "GDP"],
      language: "English",
      authorBio: "Blanchard is a former chief economist of the IMF and a leading scholar of macroeconomic policy.",
      totalCopies: 6,
      availableCopies: 4,
      shelfLocation: "EC-A-05",
      accessionNumber: "ACC-2020-0102",
      status: "available",
      dateAdded: "2023-05-20",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Macroeconomics",
          subtitle: "",
          parallelTitle: "",
          statementOfResponsibility: "Olivier Blanchard",
          authors: ["Olivier Blanchard"],
          contributors: []
        },
        area2: { editionStatement: "8th edition", editionResponsibility: "Olivier Blanchard" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "Harlow",
          publisher: "Pearson",
          publicationDate: "2021",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "624 pages",
          illustrations: "colour illustrations",
          dimensions: "28 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: "Online companion site"
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "An introductory macroeconomics textbook covering output, unemployment, inflation, growth, and monetary and fiscal policy.",
          otherNotes: ""
        },
        area8: {
          isbn: "9781292351478",
          issn: "",
          doi: "",
          price: "USD 120.00",
          digitalUrl: ""
        }
      }
    },
    {
      id: "BK-0003",
      category: "economics",
      subcategory: "Development economics",
      subjects: ["Economic development", "Poverty", "Institutions"],
      keywords: ["development", "poverty", "institutions", "growth"],
      language: "English",
      authorBio: "Acemoglu and Robinson are widely cited scholars of political economy and institutional economics.",
      totalCopies: 4,
      availableCopies: 2,
      shelfLocation: "EC-B-02",
      accessionNumber: "ACC-2021-0088",
      status: "available",
      dateAdded: "2023-06-02",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Why Nations Fail",
          subtitle: "The Origins of Power, Prosperity, and Poverty",
          parallelTitle: "",
          statementOfResponsibility: "Daron Acemoglu and James A. Robinson",
          authors: ["Daron Acemoglu", "James A. Robinson"],
          contributors: []
        },
        area2: { editionStatement: "1st edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "New York",
          publisher: "Crown Business",
          publicationDate: "2012",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "544 pages",
          illustrations: "maps",
          dimensions: "24 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "A comparative study arguing that inclusive versus extractive institutions explain divergent development outcomes across nations.",
          otherNotes: ""
        },
        area8: {
          isbn: "9780307719227",
          issn: "",
          doi: "",
          price: "USD 22.00",
          digitalUrl: ""
        }
      }
    },

    /* ---------- DEVELOPMENT STUDIES ---------- */
    {
      id: "BK-0004",
      category: "development",
      subcategory: "African development",
      subjects: ["Development studies", "Africa", "Postcolonial theory"],
      keywords: ["Africa", "development", "postcolonial", "decolonial"],
      language: "English",
      authorBio: "Ndlovu-Gatsheni is a leading decolonial scholar of African development and politics.",
      totalCopies: 3,
      availableCopies: 1,
      shelfLocation: "DV-A-01",
      accessionNumber: "ACC-2022-0033",
      status: "available",
      dateAdded: "2024-01-15",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Epistemic Freedom in Africa",
          subtitle: "Deprovincialization and Decolonization",
          parallelTitle: "",
          statementOfResponsibility: "Sabelo J. Ndlovu-Gatsheni",
          authors: ["Sabelo J. Ndlovu-Gatsheni"],
          contributors: []
        },
        area2: { editionStatement: "", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "Abingdon",
          publisher: "Routledge",
          publicationDate: "2018",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "278 pages",
          illustrations: "",
          dimensions: "24 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "Routledge Studies in African Development", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "A critical analysis of epistemic freedom and decolonisation in African development thought.",
          otherNotes: ""
        },
        area8: {
          isbn: "9781138550973",
          issn: "",
          doi: "",
          price: "USD 52.00",
          digitalUrl: ""
        }
      }
    },
    {
      id: "BK-0005",
      category: "development",
      subcategory: "Sustainable development",
      subjects: ["Sustainable development", "Policy", "SDGs"],
      keywords: ["sustainable", "SDG", "policy", "development"],
      language: "English",
      authorBio: "Sachs is a development economist and director of the UN Sustainable Development Solutions Network.",
      totalCopies: 4,
      availableCopies: 4,
      shelfLocation: "DV-A-04",
      accessionNumber: "ACC-2021-0059",
      status: "available",
      dateAdded: "2023-08-10",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "The Age of Sustainable Development",
          subtitle: "",
          parallelTitle: "",
          statementOfResponsibility: "Jeffrey D. Sachs",
          authors: ["Jeffrey D. Sachs"],
          contributors: ["Ban Ki-moon (foreword)"]
        },
        area2: { editionStatement: "", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "New York",
          publisher: "Columbia University Press",
          publicationDate: "2015",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "564 pages",
          illustrations: "colour illustrations",
          dimensions: "24 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "An introduction to sustainable development theory and policy anchored in the UN Sustainable Development Goals.",
          otherNotes: ""
        },
        area8: {
          isbn: "9780231173155",
          issn: "",
          doi: "",
          price: "USD 38.00",
          digitalUrl: ""
        }
      }
    },

    /* ---------- RELIGION ---------- */
    {
      id: "BK-0006",
      category: "religion",
      subcategory: "Christianity",
      subjects: ["Theology", "Christian doctrine", "Church history"],
      keywords: ["theology", "Christianity", "doctrine", "church"],
      language: "English",
      authorBio: "McGrath is an Anglican theologian and a professor at the University of Oxford.",
      totalCopies: 5,
      availableCopies: 3,
      shelfLocation: "RE-A-02",
      accessionNumber: "ACC-2018-0022",
      status: "available",
      dateAdded: "2022-11-04",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Christian Theology",
          subtitle: "An Introduction",
          parallelTitle: "",
          statementOfResponsibility: "Alister E. McGrath",
          authors: ["Alister E. McGrath"],
          contributors: []
        },
        area2: { editionStatement: "6th edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "Hoboken",
          publisher: "Wiley-Blackwell",
          publicationDate: "2016",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "524 pages",
          illustrations: "",
          dimensions: "26 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "An introductory survey of Christian doctrine, its historical development, and its contemporary formulations.",
          otherNotes: ""
        },
        area8: {
          isbn: "9781118975574",
          issn: "",
          doi: "",
          price: "USD 55.00",
          digitalUrl: ""
        }
      }
    },
    {
      id: "BK-0007",
      category: "religion",
      subcategory: "Islam",
      subjects: ["Islamic studies", "Qur'an", "History of Islam"],
      keywords: ["Islam", "Quran", "Muslim", "history"],
      language: "English",
      authorBio: "Rippin was a leading Western scholar of the Qur'an and Islamic studies.",
      totalCopies: 3,
      availableCopies: 2,
      shelfLocation: "RE-B-01",
      accessionNumber: "ACC-2019-0077",
      status: "available",
      dateAdded: "2023-01-18",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Muslims",
          subtitle: "Their Religious Beliefs and Practices",
          parallelTitle: "",
          statementOfResponsibility: "Andrew Rippin",
          authors: ["Andrew Rippin"],
          contributors: []
        },
        area2: { editionStatement: "5th edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "Abingdon",
          publisher: "Routledge",
          publicationDate: "2019",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "384 pages",
          illustrations: "maps",
          dimensions: "24 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "A survey of Islamic beliefs and practices with attention to their historical development and modern contexts.",
          otherNotes: ""
        },
        area8: {
          isbn: "9781138211577",
          issn: "",
          doi: "",
          price: "USD 49.00",
          digitalUrl: ""
        }
      }
    },

    /* ---------- EDUCATION ---------- */
    {
      id: "BK-0008",
      category: "education",
      subcategory: "Curriculum",
      subjects: ["Curriculum", "Teaching", "Education theory"],
      keywords: ["curriculum", "pedagogy", "teaching", "schooling"],
      language: "English",
      authorBio: "Kliebard was a historian of American curriculum and a professor of education.",
      totalCopies: 4,
      availableCopies: 2,
      shelfLocation: "ED-A-03",
      accessionNumber: "ACC-2017-0015",
      status: "available",
      dateAdded: "2022-09-12",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "The Struggle for the American Curriculum",
          subtitle: "1893–1958",
          parallelTitle: "",
          statementOfResponsibility: "Herbert M. Kliebard",
          authors: ["Herbert M. Kliebard"],
          contributors: []
        },
        area2: { editionStatement: "3rd edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "New York",
          publisher: "RoutledgeFalmer",
          publicationDate: "2004",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "352 pages",
          illustrations: "",
          dimensions: "24 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "A historical account of the contesting movements that shaped curriculum in American schools.",
          otherNotes: ""
        },
        area8: {
          isbn: "9780415949904",
          issn: "",
          doi: "",
          price: "USD 48.00",
          digitalUrl: ""
        }
      }
    },
    {
      id: "BK-0009",
      category: "education",
      subcategory: "Educational technology",
      subjects: ["Educational technology", "Online learning"],
      keywords: ["education", "technology", "online", "learning"],
      language: "English",
      authorBio: "Gilly Salmon is a leading scholar of online learning and digital education design.",
      totalCopies: 3,
      availableCopies: 1,
      shelfLocation: "ED-B-02",
      accessionNumber: "ACC-2020-0111",
      status: "available",
      dateAdded: "2023-03-06",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "E-Moderating",
          subtitle: "The Key to Online Teaching and Learning",
          parallelTitle: "",
          statementOfResponsibility: "Gilly Salmon",
          authors: ["Gilly Salmon"],
          contributors: []
        },
        area2: { editionStatement: "3rd edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "Abingdon",
          publisher: "Routledge",
          publicationDate: "2011",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "224 pages",
          illustrations: "",
          dimensions: "24 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "A practical and theoretical framework for moderating online learning communities.",
          otherNotes: ""
        },
        area8: {
          isbn: "9780415881747",
          issn: "",
          doi: "",
          price: "USD 44.00",
          digitalUrl: ""
        }
      }
    },

    /* ---------- COMPUTER SCIENCE & IT ---------- */
    {
      id: "BK-0010",
      category: "computer-science",
      subcategory: "Algorithms",
      subjects: ["Algorithms", "Data structures", "Complexity"],
      keywords: ["algorithms", "data structures", "complexity", "computer science"],
      language: "English",
      authorBio: "Cormen, Leiserson, Rivest, and Stein are leading figures in algorithmic research and teaching.",
      totalCopies: 8,
      availableCopies: 5,
      shelfLocation: "CS-A-01",
      accessionNumber: "ACC-2016-0008",
      status: "available",
      dateAdded: "2022-05-22",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Introduction to Algorithms",
          subtitle: "",
          parallelTitle: "",
          statementOfResponsibility: "Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein",
          authors: ["Thomas H. Cormen", "Charles E. Leiserson", "Ronald L. Rivest", "Clifford Stein"],
          contributors: []
        },
        area2: { editionStatement: "4th edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "Cambridge, MA",
          publisher: "MIT Press",
          publicationDate: "2022",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "1312 pages",
          illustrations: "illustrations",
          dimensions: "24 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "The canonical comprehensive textbook on algorithms, data structures and complexity analysis.",
          otherNotes: ""
        },
        area8: {
          isbn: "9780262046305",
          issn: "",
          doi: "",
          price: "USD 135.00",
          digitalUrl: ""
        }
      }
    },
    {
      id: "BK-0011",
      category: "computer-science",
      subcategory: "Software engineering",
      subjects: ["Software engineering", "Programming", "Design"],
      keywords: ["software", "engineering", "programming", "design"],
      language: "English",
      authorBio: "Sommerville is a widely used author of software engineering textbooks.",
      totalCopies: 5,
      availableCopies: 2,
      shelfLocation: "CS-A-05",
      accessionNumber: "ACC-2018-0043",
      status: "available",
      dateAdded: "2023-02-14",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Software Engineering",
          subtitle: "",
          parallelTitle: "",
          statementOfResponsibility: "Ian Sommerville",
          authors: ["Ian Sommerville"],
          contributors: []
        },
        area2: { editionStatement: "10th edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "Harlow",
          publisher: "Pearson",
          publicationDate: "2016",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "816 pages",
          illustrations: "illustrations",
          dimensions: "26 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "A broad introduction to software engineering practice, from requirements to architecture and testing.",
          otherNotes: ""
        },
        area8: {
          isbn: "9780133943031",
          issn: "",
          doi: "",
          price: "USD 110.00",
          digitalUrl: ""
        }
      }
    },
    {
      id: "BK-0012",
      category: "computer-science",
      subcategory: "Databases",
      subjects: ["Databases", "SQL", "Data modelling"],
      keywords: ["database", "SQL", "MySQL", "modelling"],
      language: "English",
      authorBio: "Silberschatz is a leading database systems scholar and textbook author.",
      totalCopies: 6,
      availableCopies: 4,
      shelfLocation: "CS-B-01",
      accessionNumber: "ACC-2020-0055",
      status: "available",
      dateAdded: "2024-02-01",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Database System Concepts",
          subtitle: "",
          parallelTitle: "",
          statementOfResponsibility: "Abraham Silberschatz, Henry F. Korth, S. Sudarshan",
          authors: ["Abraham Silberschatz", "Henry F. Korth", "S. Sudarshan"],
          contributors: []
        },
        area2: { editionStatement: "7th edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "New York",
          publisher: "McGraw-Hill",
          publicationDate: "2019",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "1376 pages",
          illustrations: "illustrations",
          dimensions: "26 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "A comprehensive textbook on database design, SQL, transactions, and modern data systems.",
          otherNotes: ""
        },
        area8: {
          isbn: "9780078022159",
          issn: "",
          doi: "",
          price: "USD 150.00",
          digitalUrl: ""
        }
      }
    },

    /* ---------- BUSINESS & MANAGEMENT ---------- */
    {
      id: "BK-0013",
      category: "business",
      subcategory: "Strategy",
      subjects: ["Strategic management", "Competitive advantage"],
      keywords: ["strategy", "management", "competitive", "business"],
      language: "English",
      authorBio: "Porter is a professor at Harvard Business School known for his work on competitive strategy.",
      totalCopies: 4,
      availableCopies: 3,
      shelfLocation: "BM-A-02",
      accessionNumber: "ACC-2017-0031",
      status: "available",
      dateAdded: "2022-07-19",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Competitive Strategy",
          subtitle: "Techniques for Analyzing Industries and Competitors",
          parallelTitle: "",
          statementOfResponsibility: "Michael E. Porter",
          authors: ["Michael E. Porter"],
          contributors: []
        },
        area2: { editionStatement: "", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "New York",
          publisher: "Free Press",
          publicationDate: "1998",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "432 pages",
          illustrations: "",
          dimensions: "24 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "A foundational framework for analysing industries and choosing competitive positions.",
          otherNotes: ""
        },
        area8: {
          isbn: "9780684841489",
          issn: "",
          doi: "",
          price: "USD 30.00",
          digitalUrl: ""
        }
      }
    },
    {
      id: "BK-0014",
      category: "business",
      subcategory: "Marketing",
      subjects: ["Marketing", "Consumer behaviour"],
      keywords: ["marketing", "customer", "brand", "business"],
      language: "English",
      authorBio: "Kotler is widely regarded as the founder of modern marketing scholarship.",
      totalCopies: 5,
      availableCopies: 1,
      shelfLocation: "BM-B-03",
      accessionNumber: "ACC-2019-0081",
      status: "available",
      dateAdded: "2023-09-27",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Marketing Management",
          subtitle: "",
          parallelTitle: "",
          statementOfResponsibility: "Philip Kotler, Kevin Lane Keller",
          authors: ["Philip Kotler", "Kevin Lane Keller"],
          contributors: []
        },
        area2: { editionStatement: "15th edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "Harlow",
          publisher: "Pearson",
          publicationDate: "2016",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "832 pages",
          illustrations: "colour illustrations",
          dimensions: "28 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "A comprehensive textbook on marketing strategy, branding, pricing, and consumer analysis.",
          otherNotes: ""
        },
        area8: {
          isbn: "9781292092621",
          issn: "",
          doi: "",
          price: "USD 115.00",
          digitalUrl: ""
        }
      }
    },

    /* ---------- AGRICULTURE ---------- */
    {
      id: "BK-0015",
      category: "agriculture",
      subcategory: "Agronomy",
      subjects: ["Agronomy", "Crop science"],
      keywords: ["agriculture", "crops", "agronomy", "soil"],
      language: "English",
      authorBio: "Havlin is a leading agronomy scholar and textbook author.",
      totalCopies: 3,
      availableCopies: 2,
      shelfLocation: "AG-A-01",
      accessionNumber: "ACC-2020-0088",
      status: "available",
      dateAdded: "2023-11-02",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Soil Fertility and Fertilizers",
          subtitle: "An Introduction to Nutrient Management",
          parallelTitle: "",
          statementOfResponsibility: "John L. Havlin, Samuel L. Tisdale, Werner L. Nelson, James D. Beaton",
          authors: ["John L. Havlin", "Samuel L. Tisdale", "Werner L. Nelson", "James D. Beaton"],
          contributors: []
        },
        area2: { editionStatement: "8th edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "Upper Saddle River, NJ",
          publisher: "Pearson",
          publicationDate: "2016",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "528 pages",
          illustrations: "illustrations",
          dimensions: "28 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "A textbook on soil fertility, plant nutrition, and nutrient management for crop production.",
          otherNotes: ""
        },
        area8: {
          isbn: "9780135033739",
          issn: "",
          doi: "",
          price: "USD 130.00",
          digitalUrl: ""
        }
      }
    },
    {
      id: "BK-0016",
      category: "agriculture",
      subcategory: "Agricultural economics",
      subjects: ["Agricultural economics", "Rural development"],
      keywords: ["agriculture", "economics", "rural", "development"],
      language: "English",
      authorBio: "Colman and Young are established authors on agricultural economics.",
      totalCopies: 2,
      availableCopies: 1,
      shelfLocation: "AG-B-02",
      accessionNumber: "ACC-2018-0059",
      status: "available",
      dateAdded: "2023-04-30",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Principles of Agricultural Economics",
          subtitle: "",
          parallelTitle: "",
          statementOfResponsibility: "David Colman, Trevor Young",
          authors: ["David Colman", "Trevor Young"],
          contributors: []
        },
        area2: { editionStatement: "2nd edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "Cambridge",
          publisher: "Cambridge University Press",
          publicationDate: "1999",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "340 pages",
          illustrations: "",
          dimensions: "24 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "An introduction to economic principles applied to agriculture and rural development.",
          otherNotes: ""
        },
        area8: {
          isbn: "9780521336476",
          issn: "",
          doi: "",
          price: "USD 62.00",
          digitalUrl: ""
        }
      }
    },

    /* ---------- HEALTH SCIENCES ---------- */
    {
      id: "BK-0017",
      category: "health",
      subcategory: "Public health",
      subjects: ["Public health", "Epidemiology"],
      keywords: ["health", "public health", "epidemiology", "population"],
      language: "English",
      authorBio: "Bonita, Beaglehole, and Kjellström are leading epidemiologists.",
      totalCopies: 4,
      availableCopies: 3,
      shelfLocation: "HE-A-02",
      accessionNumber: "ACC-2019-0067",
      status: "available",
      dateAdded: "2023-01-09",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Basic Epidemiology",
          subtitle: "",
          parallelTitle: "",
          statementOfResponsibility: "R. Bonita, R. Beaglehole, T. Kjellström",
          authors: ["R. Bonita", "R. Beaglehole", "T. Kjellström"],
          contributors: []
        },
        area2: { editionStatement: "2nd edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "Geneva",
          publisher: "World Health Organization",
          publicationDate: "2006",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "213 pages",
          illustrations: "illustrations",
          dimensions: "25 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "An introduction to the principles and methods of epidemiology for public health practice.",
          otherNotes: ""
        },
        area8: {
          isbn: "9789241547079",
          issn: "",
          doi: "",
          price: "USD 40.00",
          digitalUrl: ""
        }
      }
    },
    {
      id: "BK-0018",
      category: "health",
      subcategory: "Anatomy",
      subjects: ["Human anatomy", "Medicine"],
      keywords: ["anatomy", "medicine", "human body"],
      language: "English",
      authorBio: "Gray's Anatomy is the standard reference in human anatomy.",
      totalCopies: 5,
      availableCopies: 2,
      shelfLocation: "HE-B-01",
      accessionNumber: "ACC-2021-0093",
      status: "available",
      dateAdded: "2024-03-05",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Gray's Anatomy",
          subtitle: "The Anatomical Basis of Clinical Practice",
          parallelTitle: "",
          statementOfResponsibility: "Susan Standring (editor-in-chief)",
          authors: ["Susan Standring"],
          contributors: ["Editorial board of Gray's Anatomy"]
        },
        area2: { editionStatement: "42nd edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "London",
          publisher: "Elsevier",
          publicationDate: "2020",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "1606 pages",
          illustrations: "colour illustrations",
          dimensions: "31 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: "Online access code"
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "The definitive anatomical reference for medical students and clinicians.",
          otherNotes: ""
        },
        area8: {
          isbn: "9780702077050",
          issn: "",
          doi: "",
          price: "USD 220.00",
          digitalUrl: ""
        }
      }
    },

    /* ---------- SOCIAL SCIENCES ---------- */
    {
      id: "BK-0019",
      category: "social-sciences",
      subcategory: "Sociology",
      subjects: ["Sociology", "Social theory"],
      keywords: ["sociology", "society", "theory", "social"],
      language: "English",
      authorBio: "Giddens is one of the most influential contemporary sociologists.",
      totalCopies: 5,
      availableCopies: 3,
      shelfLocation: "SS-A-01",
      accessionNumber: "ACC-2017-0077",
      status: "available",
      dateAdded: "2022-06-17",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Sociology",
          subtitle: "",
          parallelTitle: "",
          statementOfResponsibility: "Anthony Giddens, Philip W. Sutton",
          authors: ["Anthony Giddens", "Philip W. Sutton"],
          contributors: []
        },
        area2: { editionStatement: "9th edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "Cambridge",
          publisher: "Polity Press",
          publicationDate: "2021",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "1080 pages",
          illustrations: "colour illustrations",
          dimensions: "26 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "A comprehensive introduction to sociology covering social structures, institutions and change.",
          otherNotes: ""
        },
        area8: {
          isbn: "9781509538209",
          issn: "",
          doi: "",
          price: "USD 55.00",
          digitalUrl: ""
        }
      }
    },
    {
      id: "BK-0020",
      category: "social-sciences",
      subcategory: "Anthropology",
      subjects: ["Anthropology", "Culture", "Ethnography"],
      keywords: ["anthropology", "culture", "ethnography", "social"],
      language: "English",
      authorBio: "Kottak is a widely used author of anthropology textbooks.",
      totalCopies: 3,
      availableCopies: 2,
      shelfLocation: "SS-A-04",
      accessionNumber: "ACC-2018-0098",
      status: "available",
      dateAdded: "2023-10-10",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Anthropology",
          subtitle: "Appreciating Human Diversity",
          parallelTitle: "",
          statementOfResponsibility: "Conrad Phillip Kottak",
          authors: ["Conrad Phillip Kottak"],
          contributors: []
        },
        area2: { editionStatement: "18th edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "New York",
          publisher: "McGraw-Hill",
          publicationDate: "2021",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "592 pages",
          illustrations: "colour illustrations",
          dimensions: "28 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "An introduction to the four fields of anthropology with attention to human diversity.",
          otherNotes: ""
        },
        area8: {
          isbn: "9781260575448",
          issn: "",
          doi: "",
          price: "USD 120.00",
          digitalUrl: ""
        }
      }
    },

    /* ---------- HISTORY ---------- */
    {
      id: "BK-0021",
      category: "history",
      subcategory: "African history",
      subjects: ["African history", "Colonialism", "Independence"],
      keywords: ["Africa", "history", "colonial", "independence"],
      language: "English",
      authorBio: "Rodney was a Guyanese historian and political activist whose work shaped Africanist scholarship.",
      totalCopies: 4,
      availableCopies: 2,
      shelfLocation: "HI-A-02",
      accessionNumber: "ACC-2019-0033",
      status: "available",
      dateAdded: "2022-08-14",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "How Europe Underdeveloped Africa",
          subtitle: "",
          parallelTitle: "",
          statementOfResponsibility: "Walter Rodney",
          authors: ["Walter Rodney"],
          contributors: []
        },
        area2: { editionStatement: "New edition", editionResponsibility: "with an introduction by Angela Davis" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "London",
          publisher: "Verso",
          publicationDate: "2018",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "416 pages",
          illustrations: "",
          dimensions: "21 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "Originally published in 1972.",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "A landmark analysis of how colonial economic relations shaped Africa's underdevelopment.",
          otherNotes: ""
        },
        area8: {
          isbn: "9781788736499",
          issn: "",
          doi: "",
          price: "USD 24.00",
          digitalUrl: ""
        }
      }
    },
    {
      id: "BK-0022",
      category: "history",
      subcategory: "World history",
      subjects: ["World history", "Civilization"],
      keywords: ["history", "civilization", "world"],
      language: "English",
      authorBio: "Harari is a historian and public intellectual known for his work on human history.",
      totalCopies: 5,
      availableCopies: 1,
      shelfLocation: "HI-B-01",
      accessionNumber: "ACC-2020-0044",
      status: "available",
      dateAdded: "2023-05-08",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Sapiens",
          subtitle: "A Brief History of Humankind",
          parallelTitle: "",
          statementOfResponsibility: "Yuval Noah Harari",
          authors: ["Yuval Noah Harari"],
          contributors: []
        },
        area2: { editionStatement: "", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "New York",
          publisher: "Harper",
          publicationDate: "2015",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "464 pages",
          illustrations: "maps",
          dimensions: "24 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "A sweeping account of the cognitive, agricultural and scientific revolutions that shaped human history.",
          otherNotes: ""
        },
        area8: {
          isbn: "9780062316110",
          issn: "",
          doi: "",
          price: "USD 24.00",
          digitalUrl: ""
        }
      }
    },

    /* ---------- LITERATURE ---------- */
    {
      id: "BK-0023",
      category: "literature",
      subcategory: "African literature",
      subjects: ["African literature", "Postcolonial literature"],
      keywords: ["literature", "Africa", "novel", "postcolonial"],
      language: "English",
      authorBio: "Achebe is one of the most important African novelists of the twentieth century.",
      totalCopies: 6,
      availableCopies: 3,
      shelfLocation: "LI-A-02",
      accessionNumber: "ACC-2016-0019",
      status: "available",
      dateAdded: "2022-04-03",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Things Fall Apart",
          subtitle: "",
          parallelTitle: "",
          statementOfResponsibility: "Chinua Achebe",
          authors: ["Chinua Achebe"],
          contributors: []
        },
        area2: { editionStatement: "Anniversary edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "New York",
          publisher: "Anchor Books",
          publicationDate: "1994",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "209 pages",
          illustrations: "",
          dimensions: "21 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "Originally published in 1958.",
          bibliography: "Includes bibliographical references.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "A classic novel about the collision between traditional Igbo society and British colonial rule.",
          otherNotes: ""
        },
        area8: {
          isbn: "9780385474542",
          issn: "",
          doi: "",
          price: "USD 16.00",
          digitalUrl: ""
        }
      }
    },
    {
      id: "BK-0024",
      category: "literature",
      subcategory: "Poetry",
      subjects: ["Poetry", "World literature"],
      keywords: ["poetry", "literature", "poems"],
      language: "English",
      authorBio: "Frost is a major American poet of the twentieth century.",
      totalCopies: 3,
      availableCopies: 2,
      shelfLocation: "LI-B-03",
      accessionNumber: "ACC-2017-0089",
      status: "available",
      dateAdded: "2023-03-22",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "The Poetry of Robert Frost",
          subtitle: "The Collected Poems, Complete and Unabridged",
          parallelTitle: "",
          statementOfResponsibility: "Robert Frost; edited by Edward Connery Lathem",
          authors: ["Robert Frost"],
          contributors: ["Edward Connery Lathem (editor)"]
        },
        area2: { editionStatement: "", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "New York",
          publisher: "Henry Holt and Company",
          publicationDate: "1979",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "607 pages",
          illustrations: "",
          dimensions: "21 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Index of titles and first lines.",
          indexInfo: "Includes indexes.",
          contentsNote: "",
          languageNote: "English",
          summary: "The complete collected poems of Robert Frost.",
          otherNotes: ""
        },
        area8: {
          isbn: "9780805005013",
          issn: "",
          doi: "",
          price: "USD 22.00",
          digitalUrl: ""
        }
      }
    },

    /* ---------- LAW ---------- */
    {
      id: "BK-0025",
      category: "law",
      subcategory: "International law",
      subjects: ["International law", "Human rights"],
      keywords: ["law", "international", "human rights", "treaty"],
      language: "English",
      authorBio: "Shaw is a leading author of international law textbooks.",
      totalCopies: 3,
      availableCopies: 2,
      shelfLocation: "LW-A-01",
      accessionNumber: "ACC-2019-0051",
      status: "available",
      dateAdded: "2023-07-12",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "International Law",
          subtitle: "",
          parallelTitle: "",
          statementOfResponsibility: "Malcolm N. Shaw",
          authors: ["Malcolm N. Shaw"],
          contributors: []
        },
        area2: { editionStatement: "9th edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "Cambridge",
          publisher: "Cambridge University Press",
          publicationDate: "2021",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "1033 pages",
          illustrations: "",
          dimensions: "25 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "A comprehensive treatment of public international law and its institutions.",
          otherNotes: ""
        },
        area8: {
          isbn: "9781108477411",
          issn: "",
          doi: "",
          price: "USD 78.00",
          digitalUrl: ""
        }
      }
    },
    {
      id: "BK-0026",
      category: "law",
      subcategory: "Constitutional law",
      subjects: ["Constitutional law", "Human rights"],
      keywords: ["constitution", "law", "rights", "Africa"],
      language: "English",
      authorBio: "This casebook is used in comparative constitutional law courses across Africa.",
      totalCopies: 2,
      availableCopies: 1,
      shelfLocation: "LW-B-02",
      accessionNumber: "ACC-2020-0117",
      status: "available",
      dateAdded: "2024-02-20",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Comparative Constitutionalism and Good Governance in the Commonwealth",
          subtitle: "An Eastern and Southern African Perspective",
          parallelTitle: "",
          statementOfResponsibility: "John Hatchard, Muna Ndulo, Peter Slinn",
          authors: ["John Hatchard", "Muna Ndulo", "Peter Slinn"],
          contributors: []
        },
        area2: { editionStatement: "", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "Cambridge",
          publisher: "Cambridge University Press",
          publicationDate: "2004",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "370 pages",
          illustrations: "",
          dimensions: "23 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "A comparative analysis of constitutionalism, governance and rights in Eastern and Southern Africa.",
          otherNotes: ""
        },
        area8: {
          isbn: "9780521120693",
          issn: "",
          doi: "",
          price: "USD 66.00",
          digitalUrl: ""
        }
      }
    },

    /* ---------- POLITICAL SCIENCE ---------- */
    {
      id: "BK-0027",
      category: "political-science",
      subcategory: "Political theory",
      subjects: ["Political theory", "Democracy"],
      keywords: ["politics", "theory", "democracy", "state"],
      language: "English",
      authorBio: "Heywood is a widely used author of political science textbooks.",
      totalCopies: 4,
      availableCopies: 3,
      shelfLocation: "PS-A-02",
      accessionNumber: "ACC-2019-0021",
      status: "available",
      dateAdded: "2023-06-15",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Political Theory",
          subtitle: "An Introduction",
          parallelTitle: "",
          statementOfResponsibility: "Andrew Heywood",
          authors: ["Andrew Heywood"],
          contributors: []
        },
        area2: { editionStatement: "4th edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "London",
          publisher: "Palgrave Macmillan",
          publicationDate: "2015",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "444 pages",
          illustrations: "",
          dimensions: "24 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "Palgrave Foundations", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "An introduction to political theory, its concepts, traditions and debates.",
          otherNotes: ""
        },
        area8: {
          isbn: "9781137439583",
          issn: "",
          doi: "",
          price: "USD 46.00",
          digitalUrl: ""
        }
      }
    },
    {
      id: "BK-0028",
      category: "political-science",
      subcategory: "Comparative politics",
      subjects: ["Comparative politics", "Democratisation"],
      keywords: ["politics", "democracy", "comparative", "governance"],
      language: "English",
      authorBio: "Diamond is a prominent scholar of democracy and governance.",
      totalCopies: 3,
      availableCopies: 1,
      shelfLocation: "PS-B-01",
      accessionNumber: "ACC-2021-0044",
      status: "available",
      dateAdded: "2024-01-04",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Developing Democracy",
          subtitle: "Toward Consolidation",
          parallelTitle: "",
          statementOfResponsibility: "Larry Diamond",
          authors: ["Larry Diamond"],
          contributors: []
        },
        area2: { editionStatement: "", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "Baltimore",
          publisher: "Johns Hopkins University Press",
          publicationDate: "1999",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "392 pages",
          illustrations: "",
          dimensions: "23 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "A comparative analysis of democratic consolidation in new democracies.",
          otherNotes: ""
        },
        area8: {
          isbn: "9780801861569",
          issn: "",
          doi: "",
          price: "USD 35.00",
          digitalUrl: ""
        }
      }
    },

    /* ---------- ENVIRONMENTAL STUDIES ---------- */
    {
      id: "BK-0029",
      category: "environmental",
      subcategory: "Climate change",
      subjects: ["Climate change", "Environmental policy"],
      keywords: ["environment", "climate", "sustainability", "policy"],
      language: "English",
      authorBio: "IPCC reports are the definitive scientific assessments of climate change.",
      totalCopies: 2,
      availableCopies: 1,
      shelfLocation: "EN-A-01",
      accessionNumber: "ACC-2022-0022",
      status: "available",
      dateAdded: "2024-03-28",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Climate Change 2022",
          subtitle: "Impacts, Adaptation and Vulnerability",
          parallelTitle: "",
          statementOfResponsibility: "Intergovernmental Panel on Climate Change",
          authors: ["IPCC Working Group II"],
          contributors: ["Hans-Otto Pörtner (co-chair)"]
        },
        area2: { editionStatement: "", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "Cambridge",
          publisher: "Cambridge University Press",
          publicationDate: "2023",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "3056 pages",
          illustrations: "colour illustrations",
          dimensions: "28 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes extensive references.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "The IPCC Working Group II contribution to the Sixth Assessment Report on climate impacts and adaptation.",
          otherNotes: ""
        },
        area8: {
          isbn: "9781009325846",
          issn: "",
          doi: "",
          price: "USD 180.00",
          digitalUrl: ""
        }
      }
    },
    {
      id: "BK-0030",
      category: "environmental",
      subcategory: "Conservation",
      subjects: ["Conservation", "Ecology"],
      keywords: ["environment", "conservation", "ecology", "biodiversity"],
      language: "English",
      authorBio: "Primack is a leading author of conservation biology textbooks.",
      totalCopies: 3,
      availableCopies: 2,
      shelfLocation: "EN-B-02",
      accessionNumber: "ACC-2020-0063",
      status: "available",
      dateAdded: "2023-12-01",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Conservation Biology",
          subtitle: "",
          parallelTitle: "",
          statementOfResponsibility: "Richard B. Primack",
          authors: ["Richard B. Primack"],
          contributors: []
        },
        area2: { editionStatement: "6th edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "Sunderland, MA",
          publisher: "Sinauer Associates",
          publicationDate: "2014",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "640 pages",
          illustrations: "colour illustrations",
          dimensions: "28 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "An introduction to the principles and practice of conserving biological diversity.",
          otherNotes: ""
        },
        area8: {
          isbn: "9781605352895",
          issn: "",
          doi: "",
          price: "USD 105.00",
          digitalUrl: ""
        }
      }
    },

    /* ---------- ENGINEERING ---------- */
    {
      id: "BK-0031",
      category: "engineering",
      subcategory: "Mechanical engineering",
      subjects: ["Mechanical engineering", "Thermodynamics"],
      keywords: ["engineering", "mechanical", "thermodynamics"],
      language: "English",
      authorBio: "Cengel is a widely used author of thermodynamics and heat transfer textbooks.",
      totalCopies: 4,
      availableCopies: 2,
      shelfLocation: "EG-A-02",
      accessionNumber: "ACC-2018-0051",
      status: "available",
      dateAdded: "2023-02-05",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Thermodynamics",
          subtitle: "An Engineering Approach",
          parallelTitle: "",
          statementOfResponsibility: "Yunus A. Çengel, Michael A. Boles",
          authors: ["Yunus A. Çengel", "Michael A. Boles"],
          contributors: []
        },
        area2: { editionStatement: "9th edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "New York",
          publisher: "McGraw-Hill",
          publicationDate: "2019",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "1000 pages",
          illustrations: "colour illustrations",
          dimensions: "28 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "A comprehensive engineering thermodynamics textbook.",
          otherNotes: ""
        },
        area8: {
          isbn: "9781259822674",
          issn: "",
          doi: "",
          price: "USD 140.00",
          digitalUrl: ""
        }
      }
    },
    {
      id: "BK-0032",
      category: "engineering",
      subcategory: "Civil engineering",
      subjects: ["Civil engineering", "Structural mechanics"],
      keywords: ["engineering", "civil", "structure", "mechanics"],
      language: "English",
      authorBio: "Hibbeler is a leading author of engineering mechanics textbooks.",
      totalCopies: 3,
      availableCopies: 1,
      shelfLocation: "EG-B-01",
      accessionNumber: "ACC-2019-0075",
      status: "available",
      dateAdded: "2023-08-19",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Structural Analysis",
          subtitle: "",
          parallelTitle: "",
          statementOfResponsibility: "R. C. Hibbeler",
          authors: ["R. C. Hibbeler"],
          contributors: []
        },
        area2: { editionStatement: "10th edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "Harlow",
          publisher: "Pearson",
          publicationDate: "2018",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "736 pages",
          illustrations: "colour illustrations",
          dimensions: "28 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "A textbook on structural analysis of beams, trusses and frames.",
          otherNotes: ""
        },
        area8: {
          isbn: "9781292247139",
          issn: "",
          doi: "",
          price: "USD 125.00",
          digitalUrl: ""
        }
      }
    },

    /* ---------- MATHEMATICS & STATISTICS ---------- */
    {
      id: "BK-0033",
      category: "mathematics",
      subcategory: "Statistics",
      subjects: ["Statistics", "Data analysis"],
      keywords: ["statistics", "mathematics", "data", "probability"],
      language: "English",
      authorBio: "Moore is a leading author of introductory statistics textbooks.",
      totalCopies: 5,
      availableCopies: 3,
      shelfLocation: "MA-A-01",
      accessionNumber: "ACC-2017-0062",
      status: "available",
      dateAdded: "2022-10-29",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "The Basic Practice of Statistics",
          subtitle: "",
          parallelTitle: "",
          statementOfResponsibility: "David S. Moore, William I. Notz, Michael A. Fligner",
          authors: ["David S. Moore", "William I. Notz", "Michael A. Fligner"],
          contributors: []
        },
        area2: { editionStatement: "8th edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "New York",
          publisher: "W. H. Freeman",
          publicationDate: "2017",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "720 pages",
          illustrations: "colour illustrations",
          dimensions: "28 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: "Online resources"
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "An accessible introduction to statistical practice for non-specialists.",
          otherNotes: ""
        },
        area8: {
          isbn: "9781319042578",
          issn: "",
          doi: "",
          price: "USD 130.00",
          digitalUrl: ""
        }
      }
    },
    {
      id: "BK-0034",
      category: "mathematics",
      subcategory: "Calculus",
      subjects: ["Calculus", "Analysis"],
      keywords: ["mathematics", "calculus", "analysis", "functions"],
      language: "English",
      authorBio: "Stewart is one of the most widely used authors of calculus textbooks worldwide.",
      totalCopies: 4,
      availableCopies: 2,
      shelfLocation: "MA-B-02",
      accessionNumber: "ACC-2018-0037",
      status: "available",
      dateAdded: "2023-04-21",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Calculus",
          subtitle: "Early Transcendentals",
          parallelTitle: "",
          statementOfResponsibility: "James Stewart",
          authors: ["James Stewart"],
          contributors: []
        },
        area2: { editionStatement: "8th edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "Boston",
          publisher: "Cengage Learning",
          publicationDate: "2015",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "1368 pages",
          illustrations: "colour illustrations",
          dimensions: "28 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "A standard calculus textbook covering single and multivariable calculus.",
          otherNotes: ""
        },
        area8: {
          isbn: "9781305270336",
          issn: "",
          doi: "",
          price: "USD 145.00",
          digitalUrl: ""
        }
      }
    },

    /* ---------- GENERAL KNOWLEDGE ---------- */
    {
      id: "BK-0035",
      category: "general",
      subcategory: "Encyclopaedias",
      subjects: ["General knowledge", "Reference"],
      keywords: ["encyclopaedia", "reference", "general knowledge"],
      language: "English",
      authorBio: "Britannica is the longest-running English-language encyclopaedia.",
      totalCopies: 2,
      availableCopies: 1,
      shelfLocation: "GN-A-01",
      accessionNumber: "ACC-2016-0088",
      status: "available",
      dateAdded: "2022-03-18",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Encyclopaedia Britannica",
          subtitle: "The Book of the Year",
          parallelTitle: "",
          statementOfResponsibility: "Encyclopaedia Britannica, Inc.",
          authors: ["Encyclopaedia Britannica, Inc."],
          contributors: []
        },
        area2: { editionStatement: "2023 edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "Chicago",
          publisher: "Encyclopaedia Britannica, Inc.",
          publicationDate: "2023",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "900 pages",
          illustrations: "colour illustrations",
          dimensions: "29 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "",
          indexInfo: "Includes index.",
          contentsNote: "",
          languageNote: "English",
          summary: "An annual reference compilation of the year's events and general knowledge.",
          otherNotes: ""
        },
        area8: {
          isbn: "9781625139285",
          issn: "",
          doi: "",
          price: "USD 60.00",
          digitalUrl: ""
        }
      }
    },
    {
      id: "BK-0036",
      category: "general",
      subcategory: "Research methods",
      subjects: ["Research methods", "Academic writing"],
      keywords: ["research", "methods", "writing", "academic"],
      language: "English",
      authorBio: "Booth, Colomb and Williams are widely used authors on research writing.",
      totalCopies: 3,
      availableCopies: 2,
      shelfLocation: "GN-B-01",
      accessionNumber: "ACC-2019-0104",
      status: "available",
      dateAdded: "2023-06-30",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "The Craft of Research",
          subtitle: "",
          parallelTitle: "",
          statementOfResponsibility: "Wayne C. Booth, Gregory G. Colomb, Joseph M. Williams",
          authors: ["Wayne C. Booth", "Gregory G. Colomb", "Joseph M. Williams"],
          contributors: []
        },
        area2: { editionStatement: "4th edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: {
          place: "Chicago",
          publisher: "University of Chicago Press",
          publicationDate: "2016",
          productionDetails: "",
          distributionDetails: ""
        },
        area5: {
          extent: "336 pages",
          illustrations: "",
          dimensions: "23 cm",
          physicalFormat: "Print volume",
          accompanyingMaterials: ""
        },
        area6: { seriesTitle: "Chicago Guides to Writing, Editing, and Publishing", seriesNumber: "", seriesInfo: "" },
        area7: {
          generalNotes: "",
          bibliography: "Includes bibliographical references and index.",
          indexInfo: "",
          contentsNote: "",
          languageNote: "English",
          summary: "A practical guide to research design, argumentation and academic writing.",
          otherNotes: ""
        },
        area8: {
          isbn: "9780226239736",
          issn: "",
          doi: "",
          price: "USD 20.00",
          digitalUrl: ""
        }
      }
    },

    /* ---------- ADDITIONAL BOOKS (37–54) ---------- */
    {
      id: "BK-0037",
      category: "economics",
      subcategory: "Behavioural economics",
      subjects: ["Behavioural economics", "Psychology"],
      keywords: ["economics", "behavioural", "psychology", "decision"],
      language: "English",
      authorBio: "Kahneman is a Nobel laureate in economics and a foundational figure in behavioural economics.",
      totalCopies: 5,
      availableCopies: 3,
      shelfLocation: "EC-C-01",
      accessionNumber: "ACC-2022-0048",
      status: "available",
      dateAdded: "2024-02-10",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: {
          mainTitle: "Thinking, Fast and Slow",
          subtitle: "",
          parallelTitle: "",
          statementOfResponsibility: "Daniel Kahneman",
          authors: ["Daniel Kahneman"],
          contributors: []
        },
        area2: { editionStatement: "", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: { place: "New York", publisher: "Farrar, Straus and Giroux", publicationDate: "2011", productionDetails: "", distributionDetails: "" },
        area5: { extent: "499 pages", illustrations: "", dimensions: "24 cm", physicalFormat: "Print volume", accompanyingMaterials: "" },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: { generalNotes: "", bibliography: "Includes bibliographical references and index.", indexInfo: "", contentsNote: "", languageNote: "English", summary: "An exploration of the two systems of thought that shape human judgment and decision-making.", otherNotes: "" },
        area8: { isbn: "9780374533557", issn: "", doi: "", price: "USD 20.00", digitalUrl: "" }
      }
    },
    {
      id: "BK-0038",
      category: "development",
      subcategory: "Political economy of development",
      subjects: ["Development", "Political economy", "Africa"],
      keywords: ["development", "Africa", "political economy", "state"],
      language: "English",
      authorBio: "Mkandawire is a leading scholar of African development and social policy.",
      totalCopies: 2,
      availableCopies: 1,
      shelfLocation: "DV-B-01",
      accessionNumber: "ACC-2021-0077",
      status: "available",
      dateAdded: "2024-01-22",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: { mainTitle: "African Development in the Twenty-First Century", subtitle: "", parallelTitle: "", statementOfResponsibility: "Thandika Mkandawire", authors: ["Thandika Mkandawire"], contributors: [] },
        area2: { editionStatement: "", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: { place: "Dakar", publisher: "CODESRIA", publicationDate: "2015", productionDetails: "", distributionDetails: "" },
        area5: { extent: "312 pages", illustrations: "", dimensions: "23 cm", physicalFormat: "Print volume", accompanyingMaterials: "" },
        area6: { seriesTitle: "CODESRIA Book Series", seriesNumber: "", seriesInfo: "" },
        area7: { generalNotes: "", bibliography: "Includes bibliographical references.", indexInfo: "", contentsNote: "", languageNote: "English", summary: "Essays on African development, the state and social policy in the twenty-first century.", otherNotes: "" },
        area8: { isbn: "9782869786622", issn: "", doi: "", price: "USD 32.00", digitalUrl: "" }
      }
    },
    {
      id: "BK-0039",
      category: "religion",
      subcategory: "African Christianity",
      subjects: ["African Christianity", "Theology"],
      keywords: ["religion", "Africa", "Christianity", "theology"],
      language: "English",
      authorBio: "Bedford is a historian of African Christianity.",
      totalCopies: 2,
      availableCopies: 2,
      shelfLocation: "RE-C-01",
      accessionNumber: "ACC-2018-0112",
      status: "available",
      dateAdded: "2023-09-15",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: { mainTitle: "Christianity in Africa", subtitle: "A Very Short Introduction", parallelTitle: "", statementOfResponsibility: "David Maxwell", authors: ["David Maxwell"], contributors: [] },
        area2: { editionStatement: "", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: { place: "Oxford", publisher: "Oxford University Press", publicationDate: "2019", productionDetails: "", distributionDetails: "" },
        area5: { extent: "168 pages", illustrations: "illustrations", dimensions: "18 cm", physicalFormat: "Print volume", accompanyingMaterials: "" },
        area6: { seriesTitle: "Very Short Introductions", seriesNumber: "", seriesInfo: "" },
        area7: { generalNotes: "", bibliography: "Includes bibliographical references and index.", indexInfo: "", contentsNote: "", languageNote: "English", summary: "An accessible introduction to the history and diversity of Christianity in Africa.", otherNotes: "" },
        area8: { isbn: "9780192847340", issn: "", doi: "", price: "USD 12.00", digitalUrl: "" }
      }
    },
    {
      id: "BK-0040",
      category: "education",
      subcategory: "Higher education",
      subjects: ["Higher education", "Policy"],
      keywords: ["education", "higher education", "policy", "university"],
      language: "English",
      authorBio: "Altbach is a leading scholar of comparative higher education.",
      totalCopies: 3,
      availableCopies: 2,
      shelfLocation: "ED-C-01",
      accessionNumber: "ACC-2019-0099",
      status: "available",
      dateAdded: "2023-05-11",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: { mainTitle: "Global Perspectives on Higher Education", subtitle: "", parallelTitle: "", statementOfResponsibility: "Philip G. Altbach", authors: ["Philip G. Altbach"], contributors: [] },
        area2: { editionStatement: "", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: { place: "Baltimore", publisher: "Johns Hopkins University Press", publicationDate: "2016", productionDetails: "", distributionDetails: "" },
        area5: { extent: "352 pages", illustrations: "", dimensions: "23 cm", physicalFormat: "Print volume", accompanyingMaterials: "" },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: { generalNotes: "", bibliography: "Includes bibliographical references and index.", indexInfo: "", contentsNote: "", languageNote: "English", summary: "A comparative analysis of higher education systems and reforms around the world.", otherNotes: "" },
        area8: { isbn: "9781421420679", issn: "", doi: "", price: "USD 48.00", digitalUrl: "" }
      }
    },
    {
      id: "BK-0041",
      category: "computer-science",
      subcategory: "Artificial intelligence",
      subjects: ["Artificial intelligence", "Machine learning"],
      keywords: ["AI", "machine learning", "computer science", "intelligence"],
      language: "English",
      authorBio: "Russell and Norvig are leading authors on artificial intelligence.",
      totalCopies: 6,
      availableCopies: 2,
      shelfLocation: "CS-C-01",
      accessionNumber: "ACC-2021-0011",
      status: "available",
      dateAdded: "2024-03-15",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: { mainTitle: "Artificial Intelligence", subtitle: "A Modern Approach", parallelTitle: "", statementOfResponsibility: "Stuart Russell, Peter Norvig", authors: ["Stuart Russell", "Peter Norvig"], contributors: [] },
        area2: { editionStatement: "4th edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: { place: "Harlow", publisher: "Pearson", publicationDate: "2021", productionDetails: "", distributionDetails: "" },
        area5: { extent: "1168 pages", illustrations: "illustrations", dimensions: "28 cm", physicalFormat: "Print volume", accompanyingMaterials: "" },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: { generalNotes: "", bibliography: "Includes bibliographical references and index.", indexInfo: "", contentsNote: "", languageNote: "English", summary: "The standard comprehensive textbook on artificial intelligence.", otherNotes: "" },
        area8: { isbn: "9780134610993", issn: "", doi: "", price: "USD 155.00", digitalUrl: "" }
      }
    },
    {
      id: "BK-0042",
      category: "business",
      subcategory: "Entrepreneurship",
      subjects: ["Entrepreneurship", "Innovation"],
      keywords: ["business", "entrepreneurship", "innovation", "startup"],
      language: "English",
      authorBio: "Ries is a prominent author on lean startup methodology.",
      totalCopies: 4,
      availableCopies: 3,
      shelfLocation: "BM-C-01",
      accessionNumber: "ACC-2020-0022",
      status: "available",
      dateAdded: "2023-07-04",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: { mainTitle: "The Lean Startup", subtitle: "", parallelTitle: "", statementOfResponsibility: "Eric Ries", authors: ["Eric Ries"], contributors: [] },
        area2: { editionStatement: "1st edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: { place: "New York", publisher: "Crown Business", publicationDate: "2011", productionDetails: "", distributionDetails: "" },
        area5: { extent: "336 pages", illustrations: "", dimensions: "22 cm", physicalFormat: "Print volume", accompanyingMaterials: "" },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: { generalNotes: "", bibliography: "Includes bibliographical references and index.", indexInfo: "", contentsNote: "", languageNote: "English", summary: "A methodology for building startups through validated learning and rapid iteration.", otherNotes: "" },
        area8: { isbn: "9780307887894", issn: "", doi: "", price: "USD 18.00", digitalUrl: "" }
      }
    },
    {
      id: "BK-0043",
      category: "agriculture",
      subcategory: "Sustainable agriculture",
      subjects: ["Sustainable agriculture", "Food security"],
      keywords: ["agriculture", "sustainability", "food", "security"],
      language: "English",
      authorBio: "Pretty is a leading scholar of sustainable agriculture and food systems.",
      totalCopies: 2,
      availableCopies: 1,
      shelfLocation: "AG-C-01",
      accessionNumber: "ACC-2021-0066",
      status: "available",
      dateAdded: "2024-02-28",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: { mainTitle: "Agri-Culture", subtitle: "Reconnecting People, Land and Nature", parallelTitle: "", statementOfResponsibility: "Jules Pretty", authors: ["Jules Pretty"], contributors: [] },
        area2: { editionStatement: "", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: { place: "Abingdon", publisher: "Routledge", publicationDate: "2002", productionDetails: "", distributionDetails: "" },
        area5: { extent: "288 pages", illustrations: "illustrations", dimensions: "23 cm", physicalFormat: "Print volume", accompanyingMaterials: "" },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: { generalNotes: "", bibliography: "Includes bibliographical references and index.", indexInfo: "", contentsNote: "", languageNote: "English", summary: "A study of sustainable agricultural practice and the social dimensions of food systems.", otherNotes: "" },
        area8: { isbn: "9781853839254", issn: "", doi: "", price: "USD 45.00", digitalUrl: "" }
      }
    },
    {
      id: "BK-0044",
      category: "health",
      subcategory: "Global health",
      subjects: ["Global health", "Health systems"],
      keywords: ["health", "global", "systems", "policy"],
      language: "English",
      authorBio: "Kruk is a leading scholar of global health systems.",
      totalCopies: 3,
      availableCopies: 2,
      shelfLocation: "HE-C-01",
      accessionNumber: "ACC-2022-0091",
      status: "available",
      dateAdded: "2024-03-20",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: { mainTitle: "Global Health Systems", subtitle: "A Comparative Perspective", parallelTitle: "", statementOfResponsibility: "Margaret E. Kruk", authors: ["Margaret E. Kruk"], contributors: [] },
        area2: { editionStatement: "", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: { place: "Oxford", publisher: "Oxford University Press", publicationDate: "2020", productionDetails: "", distributionDetails: "" },
        area5: { extent: "412 pages", illustrations: "illustrations", dimensions: "24 cm", physicalFormat: "Print volume", accompanyingMaterials: "" },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: { generalNotes: "", bibliography: "Includes bibliographical references and index.", indexInfo: "", contentsNote: "", languageNote: "English", summary: "A comparative analysis of health systems in low-, middle- and high-income countries.", otherNotes: "" },
        area8: { isbn: "9780190919729", issn: "", doi: "", price: "USD 65.00", digitalUrl: "" }
      }
    },
    {
      id: "BK-0045",
      category: "social-sciences",
      subcategory: "Gender studies",
      subjects: ["Gender", "Feminist theory"],
      keywords: ["gender", "feminism", "social", "society"],
      language: "English",
      authorBio: "Butler is one of the most influential gender theorists of the modern era.",
      totalCopies: 4,
      availableCopies: 2,
      shelfLocation: "SS-C-01",
      accessionNumber: "ACC-2018-0119",
      status: "available",
      dateAdded: "2023-03-08",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: { mainTitle: "Gender Trouble", subtitle: "Feminism and the Subversion of Identity", parallelTitle: "", statementOfResponsibility: "Judith Butler", authors: ["Judith Butler"], contributors: [] },
        area2: { editionStatement: "Anniversary edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: { place: "New York", publisher: "Routledge", publicationDate: "2006", productionDetails: "", distributionDetails: "" },
        area5: { extent: "236 pages", illustrations: "", dimensions: "20 cm", physicalFormat: "Print volume", accompanyingMaterials: "" },
        area6: { seriesTitle: "Routledge Classics", seriesNumber: "", seriesInfo: "" },
        area7: { generalNotes: "Originally published in 1990.", bibliography: "Includes bibliographical references and index.", indexInfo: "", contentsNote: "", languageNote: "English", summary: "A foundational text in feminist and gender theory.", otherNotes: "" },
        area8: { isbn: "9780415389556", issn: "", doi: "", price: "USD 22.00", digitalUrl: "" }
      }
    },
    {
      id: "BK-0046",
      category: "history",
      subcategory: "East African history",
      subjects: ["East African history", "Colonialism"],
      keywords: ["history", "East Africa", "colonial", "Tanzania"],
      language: "English",
      authorBio: "Iliffe is a leading historian of East Africa.",
      totalCopies: 3,
      availableCopies: 1,
      shelfLocation: "HI-C-01",
      accessionNumber: "ACC-2017-0101",
      status: "available",
      dateAdded: "2023-01-28",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: { mainTitle: "A Modern History of Tanganyika", subtitle: "", parallelTitle: "", statementOfResponsibility: "John Iliffe", authors: ["John Iliffe"], contributors: [] },
        area2: { editionStatement: "", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: { place: "Cambridge", publisher: "Cambridge University Press", publicationDate: "1979", productionDetails: "", distributionDetails: "" },
        area5: { extent: "616 pages", illustrations: "maps", dimensions: "23 cm", physicalFormat: "Print volume", accompanyingMaterials: "" },
        area6: { seriesTitle: "African Studies", seriesNumber: "25", seriesInfo: "" },
        area7: { generalNotes: "", bibliography: "Includes bibliographical references and index.", indexInfo: "", contentsNote: "", languageNote: "English", summary: "A detailed historical account of Tanganyika from the pre-colonial era to independence.", otherNotes: "" },
        area8: { isbn: "9780521296113", issn: "", doi: "", price: "USD 55.00", digitalUrl: "" }
      }
    },
    {
      id: "BK-0047",
      category: "literature",
      subcategory: "Swahili literature",
      subjects: ["Swahili literature", "East African literature"],
      keywords: ["literature", "Swahili", "novel", "East Africa"],
      language: "Kiswahili",
      authorBio: "Kea is a Tanzanian novelist and playwright.",
      totalCopies: 4,
      availableCopies: 2,
      shelfLocation: "LI-C-01",
      accessionNumber: "ACC-2019-0015",
      status: "available",
      dateAdded: "2023-11-19",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: { mainTitle: "Mzimu wa Watu wa Kale", subtitle: "", parallelTitle: "", statementOfResponsibility: "John Kea", authors: ["John Kea"], contributors: [] },
        area2: { editionStatement: "", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: { place: "Dar es Salaam", publisher: "Taasisi ya Uchunguzi wa Kiswahili", publicationDate: "2006", productionDetails: "", distributionDetails: "" },
        area5: { extent: "186 pages", illustrations: "", dimensions: "21 cm", physicalFormat: "Print volume", accompanyingMaterials: "" },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: { generalNotes: "", bibliography: "", indexInfo: "", contentsNote: "", languageNote: "Kiswahili", summary: "Riwaya inayochunguza mila, imani na mabadiliko katika jamii ya Kiswahili.", otherNotes: "" },
        area8: { isbn: "9789976911350", issn: "", doi: "", price: "TZS 15,000", digitalUrl: "" }
      }
    },
    {
      id: "BK-0048",
      category: "law",
      subcategory: "Human rights law",
      subjects: ["Human rights", "International law"],
      keywords: ["law", "rights", "human rights", "international"],
      language: "English",
      authorBio: "Donnelly is a leading author on human rights theory.",
      totalCopies: 3,
      availableCopies: 2,
      shelfLocation: "LW-C-01",
      accessionNumber: "ACC-2020-0088",
      status: "available",
      dateAdded: "2024-02-07",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: { mainTitle: "Universal Human Rights in Theory and Practice", subtitle: "", parallelTitle: "", statementOfResponsibility: "Jack Donnelly", authors: ["Jack Donnelly"], contributors: [] },
        area2: { editionStatement: "3rd edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: { place: "Ithaca", publisher: "Cornell University Press", publicationDate: "2013", productionDetails: "", distributionDetails: "" },
        area5: { extent: "320 pages", illustrations: "", dimensions: "23 cm", physicalFormat: "Print volume", accompanyingMaterials: "" },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: { generalNotes: "", bibliography: "Includes bibliographical references and index.", indexInfo: "", contentsNote: "", languageNote: "English", summary: "A theoretical and practical analysis of universal human rights.", otherNotes: "" },
        area8: { isbn: "9780801477067", issn: "", doi: "", price: "USD 28.00", digitalUrl: "" }
      }
    },
    {
      id: "BK-0049",
      category: "political-science",
      subcategory: "International relations",
      subjects: ["International relations", "Foreign policy"],
      keywords: ["politics", "international", "relations", "foreign"],
      language: "English",
      authorBio: "Baylis, Smith and Owens are leading authors of international relations textbooks.",
      totalCopies: 4,
      availableCopies: 3,
      shelfLocation: "PS-C-01",
      accessionNumber: "ACC-2019-0056",
      status: "available",
      dateAdded: "2023-08-02",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: { mainTitle: "The Globalization of World Politics", subtitle: "An Introduction to International Relations", parallelTitle: "", statementOfResponsibility: "John Baylis, Steve Smith, Patricia Owens", authors: ["John Baylis", "Steve Smith", "Patricia Owens"], contributors: [] },
        area2: { editionStatement: "8th edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: { place: "Oxford", publisher: "Oxford University Press", publicationDate: "2020", productionDetails: "", distributionDetails: "" },
        area5: { extent: "632 pages", illustrations: "colour illustrations", dimensions: "27 cm", physicalFormat: "Print volume", accompanyingMaterials: "" },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: { generalNotes: "", bibliography: "Includes bibliographical references and index.", indexInfo: "", contentsNote: "", languageNote: "English", summary: "An introduction to international relations and global politics.", otherNotes: "" },
        area8: { isbn: "9780198825541", issn: "", doi: "", price: "USD 60.00", digitalUrl: "" }
      }
    },
    {
      id: "BK-0050",
      category: "environmental",
      subcategory: "Environmental economics",
      subjects: ["Environmental economics", "Sustainability"],
      keywords: ["environment", "economics", "sustainability", "policy"],
      language: "English",
      authorBio: "Tietenberg and Lewis are leading authors of environmental economics.",
      totalCopies: 2,
      availableCopies: 1,
      shelfLocation: "EN-C-01",
      accessionNumber: "ACC-2021-0108",
      status: "available",
      dateAdded: "2024-01-15",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: { mainTitle: "Environmental Economics and Policy", subtitle: "", parallelTitle: "", statementOfResponsibility: "Tom Tietenberg, Lynne Lewis", authors: ["Tom Tietenberg", "Lynne Lewis"], contributors: [] },
        area2: { editionStatement: "7th edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: { place: "Abingdon", publisher: "Routledge", publicationDate: "2019", productionDetails: "", distributionDetails: "" },
        area5: { extent: "512 pages", illustrations: "illustrations", dimensions: "25 cm", physicalFormat: "Print volume", accompanyingMaterials: "" },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: { generalNotes: "", bibliography: "Includes bibliographical references and index.", indexInfo: "", contentsNote: "", languageNote: "English", summary: "An introduction to environmental economics and policy analysis.", otherNotes: "" },
        area8: { isbn: "9781138941665", issn: "", doi: "", price: "USD 78.00", digitalUrl: "" }
      }
    },
    {
      id: "BK-0051",
      category: "engineering",
      subcategory: "Electrical engineering",
      subjects: ["Electrical engineering", "Circuits"],
      keywords: ["engineering", "electrical", "circuits", "electronics"],
      language: "English",
      authorBio: "Alexander and Sadiku are widely used authors of circuit analysis textbooks.",
      totalCopies: 3,
      availableCopies: 2,
      shelfLocation: "EG-C-01",
      accessionNumber: "ACC-2018-0066",
      status: "available",
      dateAdded: "2023-10-28",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: { mainTitle: "Fundamentals of Electric Circuits", subtitle: "", parallelTitle: "", statementOfResponsibility: "Charles K. Alexander, Matthew N. O. Sadiku", authors: ["Charles K. Alexander", "Matthew N. O. Sadiku"], contributors: [] },
        area2: { editionStatement: "7th edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: { place: "New York", publisher: "McGraw-Hill", publicationDate: "2021", productionDetails: "", distributionDetails: "" },
        area5: { extent: "992 pages", illustrations: "colour illustrations", dimensions: "28 cm", physicalFormat: "Print volume", accompanyingMaterials: "" },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: { generalNotes: "", bibliography: "Includes bibliographical references and index.", indexInfo: "", contentsNote: "", languageNote: "English", summary: "A comprehensive introduction to electric circuit analysis.", otherNotes: "" },
        area8: { isbn: "9781260571228", issn: "", doi: "", price: "USD 135.00", digitalUrl: "" }
      }
    },
    {
      id: "BK-0052",
      category: "mathematics",
      subcategory: "Linear algebra",
      subjects: ["Linear algebra", "Mathematics"],
      keywords: ["mathematics", "linear algebra", "matrices", "vectors"],
      language: "English",
      authorBio: "Strang is a leading author of linear algebra textbooks.",
      totalCopies: 4,
      availableCopies: 2,
      shelfLocation: "MA-C-01",
      accessionNumber: "ACC-2019-0089",
      status: "available",
      dateAdded: "2023-07-26",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: { mainTitle: "Linear Algebra and Its Applications", subtitle: "", parallelTitle: "", statementOfResponsibility: "Gilbert Strang", authors: ["Gilbert Strang"], contributors: [] },
        area2: { editionStatement: "5th edition", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: { place: "Boston", publisher: "Cengage Learning", publicationDate: "2016", productionDetails: "", distributionDetails: "" },
        area5: { extent: "600 pages", illustrations: "illustrations", dimensions: "26 cm", physicalFormat: "Print volume", accompanyingMaterials: "" },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: { generalNotes: "", bibliography: "Includes bibliographical references and index.", indexInfo: "", contentsNote: "", languageNote: "English", summary: "An introduction to linear algebra with emphasis on applications.", otherNotes: "" },
        area8: { isbn: "9781305658004", issn: "", doi: "", price: "USD 130.00", digitalUrl: "" }
      }
    },
    {
      id: "BK-0053",
      category: "general",
      subcategory: "Library science",
      subjects: ["Library science", "Information literacy"],
      keywords: ["library", "information", "science", "literacy"],
      language: "English",
      authorBio: "Cooke is a leading author on information literacy and library practice.",
      totalCopies: 2,
      availableCopies: 1,
      shelfLocation: "GN-C-01",
      accessionNumber: "ACC-2020-0101",
      status: "available",
      dateAdded: "2024-03-01",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: { mainTitle: "Information Literacy in the Digital Age", subtitle: "", parallelTitle: "", statementOfResponsibility: "Nicole A. Cooke", authors: ["Nicole A. Cooke"], contributors: [] },
        area2: { editionStatement: "", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: { place: "Chicago", publisher: "ALA Neal-Schuman", publicationDate: "2018", productionDetails: "", distributionDetails: "" },
        area5: { extent: "240 pages", illustrations: "", dimensions: "23 cm", physicalFormat: "Print volume", accompanyingMaterials: "" },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: { generalNotes: "", bibliography: "Includes bibliographical references and index.", indexInfo: "", contentsNote: "", languageNote: "English", summary: "A practical guide to information literacy instruction in modern libraries.", otherNotes: "" },
        area8: { isbn: "9780838916339", issn: "", doi: "", price: "USD 65.00", digitalUrl: "" }
      }
    },
    {
      id: "BK-0054",
      category: "development",
      subcategory: "Education and development",
      subjects: ["Education", "Development", "Africa"],
      keywords: ["development", "education", "Africa", "policy"],
      language: "English",
      authorBio: "Tikly is a leading scholar of education and international development.",
      totalCopies: 2,
      availableCopies: 2,
      shelfLocation: "DV-C-01",
      accessionNumber: "ACC-2022-0104",
      status: "available",
      dateAdded: "2024-02-14",
      areas: {
        area0: { contentForm: "Text", mediaType: "Unmediated", carrierType: "Volume" },
        area1: { mainTitle: "Education for Sustainable Development", subtitle: "A Critical Perspective", parallelTitle: "", statementOfResponsibility: "Leon Tikly", authors: ["Leon Tikly"], contributors: [] },
        area2: { editionStatement: "", editionResponsibility: "" },
        area3: { materialSpecific: "", resourceSpecific: "" },
        area4: { place: "London", publisher: "Bloomsbury", publicationDate: "2020", productionDetails: "", distributionDetails: "" },
        area5: { extent: "288 pages", illustrations: "", dimensions: "23 cm", physicalFormat: "Print volume", accompanyingMaterials: "" },
        area6: { seriesTitle: "", seriesNumber: "", seriesInfo: "" },
        area7: { generalNotes: "", bibliography: "Includes bibliographical references and index.", indexInfo: "", contentsNote: "", languageNote: "English", summary: "A critical analysis of education for sustainable development in the Global South.", otherNotes: "" },
        area8: { isbn: "9781350099236", issn: "", doi: "", price: "USD 52.00", digitalUrl: "" }
      }
    }
  ];

  /* ============================================================
     DERIVED FIELDS
     Computed once at load — the rest of the app can rely on these.
     ============================================================ */
  books.forEach(function (book) {
    // Primary author (first listed) — convenient for cards
    book.primaryAuthor = book.areas.area1.authors[0] || "";
    // Display title
    book.displayTitle = book.areas.area1.mainTitle;
    // Full title with subtitle if present
    book.fullTitle = book.areas.area1.subtitle
      ? book.areas.area1.mainTitle + " : " + book.areas.area1.subtitle
      : book.areas.area1.mainTitle;
    // Year as number
    book.year = parseInt(book.areas.area4.publicationDate, 10) || null;
    // Publisher
    book.publisher = book.areas.area4.publisher;
    // ISBN
    book.isbn = book.areas.area8.isbn;
    // Availability flag from availableCopies
    book.isAvailable = book.availableCopies > 0;
    // Search index (pre-lowercased fields for fast filtering)
    book._searchIndex = [
      book.id, book.displayTitle, book.fullTitle, book.primaryAuthor,
      book.areas.area1.authors.join(" "),
      book.areas.area1.contributors.join(" "),
      book.publisher, book.isbn, book.areas.area4.place,
      book.subcategory, book.subjects.join(" "), book.keywords.join(" "),
      book.language, book.shelfLocation,
      book.areas.area6.seriesTitle,
      book.areas.area7.summary
    ].join(" ").toLowerCase();
  });

  /* ============================================================
     DEMO DASHBOARD DATA
     These describe a fictitious signed-in user's activity.
     The reports/visits/goals pages read from localStorage first;
     if empty, they fall back to these seeds.
     ============================================================ */
  var demoUser = {
    fullName: "Amina Mwakyusa",
    email: "amina@example.com",
    joinedAt: "2023-09-01",
    phone: "+255 712 000 000"
  };

  var demoBorrowedBooks = [
    { bookId: "BK-0010", borrowedOn: "2024-03-01", dueOn: "2024-04-01", returnedOn: null, status: "borrowed" },
    { bookId: "BK-0023", borrowedOn: "2024-02-15", dueOn: "2024-03-15", returnedOn: null, status: "overdue" },
    { bookId: "BK-0017", borrowedOn: "2024-01-10", dueOn: "2024-02-10", returnedOn: "2024-02-05", status: "returned" },
    { bookId: "BK-0033", borrowedOn: "2023-12-01", dueOn: "2024-01-01", returnedOn: "2023-12-28", status: "returned" },
    { bookId: "BK-0041", borrowedOn: "2024-03-20", dueOn: "2024-04-20", returnedOn: null, status: "borrowed" }
  ];

  var demoFavourites = ["BK-0003", "BK-0021", "BK-0027", "BK-0045"];

  var demoGoals = [
    { id: "goal_1", title: "Read five books this month", description: "Focus on African history and development titles.", targetDate: "2024-04-30", progress: 3, target: 5, completed: false },
    { id: "goal_2", title: "Read 30 minutes daily", description: "Build a consistent reading habit.", targetDate: "2024-06-30", progress: 18, target: 30, completed: false },
    { id: "goal_3", title: "Finish Computer Science reading list", description: "Complete three CS books from the catalogue.", targetDate: "2024-02-28", progress: 3, target: 3, completed: true }
  ];

  var demoVisits = [
    { id: "visit_1", date: "2024-04-05", arrival: "10:00", departure: "13:00", purpose: "Research on development economics", status: "upcoming" },
    { id: "visit_2", date: "2024-04-12", arrival: "14:00", departure: "17:00", purpose: "Group study session", status: "upcoming" },
    { id: "visit_3", date: "2024-03-22", arrival: "09:00", departure: "11:00", purpose: "Book returns and browsing", status: "past" }
  ];

  var demoNotifications = [
    { id: "n_1", type: "due", title: "Book due soon", message: "Introduction to Algorithms is due on 1 April 2024.", read: false, date: "2024-03-28" },
    { id: "n_2", type: "overdue", title: "Book overdue", message: "Things Fall Apart is overdue. Please return it as soon as possible.", read: false, date: "2024-03-20" },
    { id: "n_3", type: "visit", title: "Visit reminder", message: "You have a library visit on 5 April 2024 at 10:00.", read: false, date: "2024-03-30" },
    { id: "n_4", type: "announcement", title: "New books added", message: "Twelve new titles have been added to the catalogue this week.", read: true, date: "2024-03-25" },
    { id: "n_5", type: "borrow", title: "Borrow confirmed", message: "You have borrowed Artificial Intelligence: A Modern Approach.", read: true, date: "2024-03-20" }
  ];

  var demoReadingReport = {
    booksRead: 14,
    booksBorrowed: 22,
    readingTimeHours: 63,
    goalsCompleted: 4,
    monthlyProgress: [
      { month: "Oct", books: 1 },
      { month: "Nov", books: 2 },
      { month: "Dec", books: 1 },
      { month: "Jan", books: 3 },
      { month: "Feb", books: 3 },
      { month: "Mar", books: 4 }
    ],
    weeklyActivity: [
      { day: "Mon", minutes: 45 },
      { day: "Tue", minutes: 30 },
      { day: "Wed", minutes: 60 },
      { day: "Thu", minutes: 20 },
      { day: "Fri", minutes: 55 },
      { day: "Sat", minutes: 90 },
      { day: "Sun", minutes: 40 }
    ],
    favouriteCategories: [
      { slug: "history", count: 4 },
      { slug: "development", count: 3 },
      { slug: "computer-science", count: 3 },
      { slug: "literature", count: 2 },
      { slug: "social-sciences", count: 2 }
    ]
  };

  /* ============================================================
     PUBLIC API
     ============================================================ */
  global.MockData = {
    categories: categories,
    books: books,
    demoUser: demoUser,
    demoBorrowedBooks: demoBorrowedBooks,
    demoFavourites: demoFavourites,
    demoGoals: demoGoals,
    demoVisits: demoVisits,
    demoNotifications: demoNotifications,
    demoReadingReport: demoReadingReport,

    /** @param {string} id */
    getBookById: function (id) {
      return books.find(function (b) { return b.id === id; }) || null;
    },

    /** @param {string} slug */
    getCategory: function (slug) {
      return categories.find(function (c) { return c.slug === slug; }) || null;
    },

    /** Count of books per category slug. @returns {Object<string,number>} */
    categoryCounts: (function () {
      var counts = {};
      books.forEach(function (b) {
        counts[b.category] = (counts[b.category] || 0) + 1;
      });
      return counts;
    })()
  };
})(window);