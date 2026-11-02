const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
const themeButton = document.querySelector(".theme-toggle");

const cvFiles = {
  en: "Viktoriia_Hetman_CV.pdf",
  de: "Viktoriia_Hetman_CV_DE.pdf",
};

const translations = {
  en: {
    "meta.title": "Viktoriia Hetman — Data Analyst",
    "meta.description":
      "Viktoriia Hetman — Data Analyst turning complex data into clear, actionable insights.",
    "header.homeLabel": "Viktoriia Hetman, home",
    "header.navigationLabel": "Main navigation",
    "language.choose": "Choose language",
    "language.english": "English",
    "language.german": "German",
    "theme.switchToDark": "Switch to dark mode",
    "theme.switchToLight": "Switch to light mode",
    "menu.open": "Open navigation",
    "menu.close": "Close navigation",
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.certificates": "Certificates",
    "nav.skills": "Skills",
    "actions.downloadCv": "Download CV",
    "actions.exploreWork": "Explore my work",
    "hero.eyebrow": "DATA ANALYST / BERLIN, GERMANY",
    "hero.intro":
      "I’m Viktoriia — a Data Analyst with 10+ years of experience turning complex data into clear insights and better decisions.",
    "hero.portraitAlt": "Viktoriia Hetman, Data Analyst",
    "hero.scrollCue": "SCROLL TO EXPLORE",
    "about.eyebrow": "01 / ABOUT ME",
    "about.title": "About me",
    "about.profile":
      "Experienced Data Analyst with 10+ years of experience in SQL, Oracle and BI reporting (Oracle BI), including translating business requirements into metrics and reports at the national government level. Completed full-time data analytics training in Germany and built four portfolio projects in Python, Power BI, Tableau and Google Sheets. Experienced in technical documentation and cross-team collaboration; turns large datasets into clear, actionable insights.",
    "about.dataInterest":
      "I enjoy counting, finding patterns, and drawing conclusions that help businesses make decisions. I especially like working with data: cleaning it, organizing it, and turning it into a proper, usable form.",
    "about.hobby":
      "Outside of analytics, I enjoy knitting — the meditative, focused work suits me. I bring the same patience and attention to detail to every dataset.",
    "about.keyInformation": "Key information",
    "about.location": "Location",
    "about.locationValue": "Berlin, Germany",
    "about.status": "Status",
    "about.statusValue": "Open to work (job search)",
    "about.position": "Position",
    "about.positionValue": "Data Analyst",
    "about.education": "Education",
    "about.educationValue":
      "Engineer in Computer Systems, National Aviation University",
    "about.languages": "Languages",
    "about.technicalSkills": "Technical skills",
    "languages.german": "German",
    "languages.english": "English",
    "languages.ukrainian": "Ukrainian",
    "languages.russian": "Russian",
    "languages.native": "Native",
    "projects.eyebrow": "02 / SELECTED WORK",
    "projects.title": "Pet Projects",
    "projects.allRepositories": "All GitHub repositories",
    "projects.gridLabel": "Pet projects",
    "projects.openHint": "Click to open project preview",
    "projects.closePreview": "Close project preview",
    "projects.previewImageAlt": "Project preview image",
    "projects.techStack": "Tech stack",
    "projects.viewGithub": "View on GitHub",
    "projects.moreGithub": "More on GitHub",
    "projects.flightDescription":
      "Built an interactive dashboard to identify causes and patterns of flight delays and cancellations in US air traffic. Visualized key KPIs and added dynamic filters so users can explore the data and support decisions.",
    "projects.flightImageAlt":
      "Tableau airline delay and cancellation analysis dashboard",
    "projects.ecommerceDescription":
      "Developed a BI solution covering sales, logistics, payment processes and customer feedback for an e-commerce company. Designed the data model, defined the KPIs and implemented dynamic filters and navigation for efficient decision support.",
    "projects.ecommerceImageAlt":
      "Power BI e-commerce dashboard showing sales, logistics, payment and customer metrics",
    "projects.dentalDescription":
      "Analyzed key metrics of a newly opened dental practice to build a data-driven profit growth strategy: evaluated customer acquisition, retention, monetization and NPS, and tested hypotheses with forecasts and visualizations.",
    "projects.dentalImageAlt":
      "Dental clinic dashboard with revenue, retention and customer feedback metrics",
    "projects.movieDescription":
      "Created a console application for efficient movie search on the Sakila database, with several search modes and logging of search queries to analyze user behavior.",
    "projects.movieImageAlt": "Movie search application terminal menu",
    "projects.uxUiDesign": "UX/UI design",
    "projects.dataModeling": "Data modeling",
    "projects.formulas": "Formulas",
    "projects.pivotTables": "Pivot tables",
    "projects.charts": "Charts",
    "tools.tableauDesktop": "Tableau Desktop",
    "tools.tableauPublic": "Tableau Public",
    "tools.powerBi": "Power BI",
    "tools.dax": "DAX",
    "tools.powerQuery": "Power Query",
    "tools.googleSheets": "Google Sheets",
    "tools.python": "Python",
    "tools.mysql": "MySQL",
    "tools.mongodb": "MongoDB",
    "experience.eyebrow": "03 / EXPERIENCE",
    "experience.trainingTitle": "Data Analytics · Professional Training",
    "experience.reorientation": "Career reorientation & integration",
    "experience.training1":
      "Completed certified German language courses up to B2 level.",
    "experience.training2":
      "Completed full-time professional further training (Weiterbildung) in Data Analytics and obtained the certificate.",
    "experience.training3": "Preparing to enter the German job market.",
    "experience.seniorRole":
      "Senior IT Specialist · Information Systems Support",
    "experience.officialTitle": "Official title: Chief State Tax Inspector",
    "experience.senior1":
      "Analysed tax debt indicators across 25 regions using large datasets to support national budget monitoring.",
    "experience.senior2":
      "Developed indicators to segment taxpayers by tax debt risk and identify anomalies and unreliable reporting data, supporting risk-based prioritisation and faster decision-making.",
    "experience.senior3":
      "Maintained Oracle database objects and provided technical support for procedures and packages used in data processing, updates and reporting.",
    "experience.senior4":
      "Developed analytical indicators, reports and interactive visualisations using Oracle BI Answers, BI Publisher and AsBase, supporting approximately 20 users in analysing key indicators.",
    "experience.senior5":
      "Translated business requirements into technical specifications, coordinated implementation with developers and collected user feedback to improve analytical solutions.",
    "experience.senior6":
      "Collected and structured feedback from departments after releases to prioritise fixes and improve the quality of analytical tools.",
    "experience.senior7": "Includes parental leave from 2016 to 2018.",
    "experience.itAnalysisRole":
      "IT Specialist · Information and Analytical Tax Administration Systems",
    "experience.electronicServices":
      "Electronic Services and Taxpayer Registration",
    "experience.itAnalysis1":
      "Developed Oracle SQL queries to calculate payment, overpayment and tax debt indicators based on technical specifications from business units.",
    "experience.itAnalysis2":
      "Built multidimensional reports by region, tax type and period (month, quarter, year and cumulative) for flexible monitoring of budget settlements.",
    "experience.itAnalysis3":
      "Integrated SQL queries with Excel templates in the AsBase system so users could generate reports independently without involving IT.",
    "experience.softwareSupportRole": "IT Specialist · Software Support",
    "experience.softwareSupportDepartment": "Software Support Department",
    "experience.softwareSupport1":
      "Classified and systematized user reports of software failures and prepared summary reports to help a higher-level authority prioritize fixes.",
    "experience.softwareSupport2":
      "Exported data from Oracle DB at the request of neighboring departments, giving them data for their own analysis.",
    "locations.germany": "GERMANY",
    "locations.kyiv": "Kyjiw",
    "locations.kyivTitle": "Kyjiw",
    "education.eyebrow": "04 / EDUCATION",
    "education.degree": "Engineer in Computer Systems",
    "education.sqlCourse": "SQL: Querying Oracle Databases",
    "certificates.eyebrow": "05 / CERTIFICATES",
    "certificates.title": "Certificates",
    "certificates.zab": "ZAB certificate",
    "certificates.dataAnalytics":
      "Data Analyst further education certificate (Weiterbildung)",
    "certificates.b2": "German language certificate, level B2 (TELC)",
    "certificates.b1": "German language certificate, level B1 (DTZ)",
    "certificates.sql": "SQL further education certificate (Weiterbildung)",
    "certificates.openPdf": "Open PDF",
    "contact.eyebrow": "HAVE A GOOD QUESTION?",
    "footer.tagline": "Designed with clarity, like the data.",
  },
  de: {
    "meta.title": "Viktoriia Hetman — Datenanalystin",
    "meta.description":
      "Viktoriia Hetman — Datenanalystin. Komplexe Daten verständlich aufbereiten und fundierte Entscheidungen ermöglichen.",
    "header.homeLabel": "Viktoriia Hetman, Startseite",
    "header.navigationLabel": "Hauptnavigation",
    "language.choose": "Sprache auswählen",
    "language.english": "Englisch",
    "language.german": "Deutsch",
    "theme.switchToDark": "Zum dunklen Design wechseln",
    "theme.switchToLight": "Zum hellen Design wechseln",
    "menu.open": "Navigation öffnen",
    "menu.close": "Navigation schließen",
    "nav.about": "Über mich",
    "nav.projects": "Projekte",
    "nav.experience": "Berufserfahrung",
    "nav.certificates": "Zertifikate",
    "nav.skills": "Kompetenzen",
    "actions.downloadCv": "Lebenslauf herunterladen",
    "actions.exploreWork": "Projekte ansehen",
    "hero.eyebrow": "DATENANALYSTIN / BERLIN, DEUTSCHLAND",
    "hero.intro":
      "Ich bin Viktoriia, Datenanalystin mit über zehn Jahren Erfahrung im IT-Bereich. Ich bereite komplexe Daten so auf, dass daraus klare Erkenntnisse und fundierte Entscheidungen entstehen.",
    "hero.portraitAlt": "Viktoriia Hetman, Datenanalystin",
    "hero.scrollCue": "WEITER ENTDECKEN",
    "about.eyebrow": "01 / ÜBER MICH",
    "about.title": "Über mich",
    "about.profile":
      "Ich bin Datenanalystin mit mehr als zehn Jahren Erfahrung mit SQL, Oracle-Datenbanken und Reporting in Oracle BI. In der öffentlichen Verwaltung auf nationaler Ebene habe ich fachliche Anforderungen in Kennzahlen und Berichte übersetzt. In Deutschland habe ich eine Vollzeit-Weiterbildung im Bereich Data Analytics abgeschlossen und vier Portfolio-Projekte mit Python, Power BI, Tableau und Google Sheets umgesetzt. Ich dokumentiere sauber, arbeite bereichsübergreifend und gewinne aus großen Datensätzen klare, handlungsrelevante Erkenntnisse.",
    "about.dataInterest":
      "Ich arbeite gern mit Zahlen, erkenne Muster und leite daraus Erkenntnisse ab, die Unternehmen bei Entscheidungen unterstützen. Besonders schätze ich es, Daten zu bereinigen und zu strukturieren, bis sie verlässlich und nutzbar sind.",
    "about.hobby":
      "In meiner Freizeit stricke ich. Die ruhige, konzentrierte Arbeit liegt mir, und dieselbe Geduld und Genauigkeit bringe ich in die Arbeit mit Daten ein.",
    "about.keyInformation": "Auf einen Blick",
    "about.location": "Standort",
    "about.locationValue": "Berlin, Deutschland",
    "about.status": "Status",
    "about.statusValue": "Offen für neue berufliche Möglichkeiten",
    "about.position": "Position",
    "about.positionValue": "Datenanalystin",
    "about.education": "Ausbildung",
    "about.educationValue":
      "Ingenieurin für Computersysteme, National Aviation University",
    "about.languages": "Sprachen",
    "about.technicalSkills": "Technische Kompetenzen",
    "languages.german": "Deutsch",
    "languages.english": "Englisch",
    "languages.ukrainian": "Ukrainisch",
    "languages.russian": "Russisch",
    "languages.native": "Muttersprache",
    "projects.eyebrow": "02 / AUSGEWÄHLTE PROJEKTE",
    "projects.title": "Pet-Projekte",
    "projects.allRepositories": "Alle GitHub-Repositories",
    "projects.gridLabel": "Pet-Projekte",
    "projects.openHint": "Klicken, um die Projektvorschau zu öffnen",
    "projects.closePreview": "Projektvorschau schließen",
    "projects.previewImageAlt": "Bildvorschau des Projekts",
    "projects.techStack": "Technologien und Tools",
    "projects.viewGithub": "Auf GitHub ansehen",
    "projects.moreGithub": "Weitere Projekte auf GitHub",
    "projects.flightDescription":
      "Ich habe ein interaktives Dashboard entwickelt, das Ursachen und Muster von Flugverspätungen und -ausfällen im US-Luftverkehr sichtbar macht. Es zeigt zentrale Kennzahlen und bietet dynamische Filter, mit denen sich die Daten gezielt untersuchen und Entscheidungen fundieren lassen.",
    "projects.flightImageAlt":
      "Tableau-Dashboard zur Analyse von Flugverspätungen und -ausfällen",
    "projects.ecommerceDescription":
      "Für ein E-Commerce-Unternehmen habe ich eine BI-Lösung zu Umsatz, Logistik, Zahlungsabläufen und Kundenfeedback entwickelt. Ich konzipierte das Datenmodell, definierte die Kennzahlen und richtete dynamische Filter und eine übersichtliche Navigation für fundierte Entscheidungen ein.",
    "projects.ecommerceImageAlt":
      "Power-BI-Dashboard zu Umsatz, Logistik, Zahlungen und Kundenkennzahlen im E-Commerce",
    "projects.dentalDescription":
      "Ich habe die Kennzahlen einer neu eröffneten Zahnarztpraxis analysiert und daraus eine datenbasierte Strategie zur Gewinnsteigerung entwickelt. Dabei untersuchte ich Kundengewinnung, Bindung, Monetarisierung und NPS und prüfte Hypothesen mit Prognosen und Visualisierungen.",
    "projects.dentalImageAlt":
      "Dashboard einer Zahnarztpraxis mit Umsatz-, Bindungs- und Kundenfeedback-Kennzahlen",
    "projects.movieDescription":
      "Ich habe eine Konsolenanwendung entwickelt, mit der sich Filme in der Sakila-Datenbank über verschiedene Suchwege finden lassen. Suchanfragen werden protokolliert, um das Nutzerverhalten auszuwerten.",
    "projects.movieImageAlt": "Konsolenmenü der Filmsuchanwendung",
    "projects.uxUiDesign": "UX/UI-Design",
    "projects.dataModeling": "Datenmodellierung",
    "projects.formulas": "Formeln",
    "projects.pivotTables": "Pivot-Tabellen",
    "projects.charts": "Diagramme",
    "tools.tableauDesktop": "Tableau Desktop",
    "tools.tableauPublic": "Tableau Public",
    "tools.powerBi": "Power BI",
    "tools.dax": "DAX",
    "tools.powerQuery": "Power Query",
    "tools.googleSheets": "Google Sheets",
    "tools.python": "Python",
    "tools.mysql": "MySQL",
    "tools.mongodb": "MongoDB",
    "experience.eyebrow": "03 / BERUFSERFAHRUNG",
    "experience.trainingTitle": "Data Analytics · Berufliche Weiterbildung",
    "experience.reorientation": "Berufliche Neuorientierung und Integration",
    "experience.training1":
      "Deutschkurse bis Niveau B2 erfolgreich abgeschlossen",
    "experience.training2":
      "Vollzeit-Weiterbildung in Data Analytics mit Zertifikat abgeschlossen",
    "experience.training3":
      "Ich bereite meinen Einstieg in den deutschen Arbeitsmarkt vor.",
    "experience.seniorRole":
      "Senior IT-Spezialistin · Betreuung von Informationssystemen",
    // Review: German wording of this official Ukrainian civil-service title may vary by authority.
    "experience.officialTitle":
      "Offizielle Amtsbezeichnung: Leitende staatliche Steuerinspektorin · Staatliche Steuerverwaltung (Finansamt) der Ukraine (Zentrale)",
    "experience.senior1":
      "Steuerschulden-Kennzahlen für 25 Regionen anhand großer Datensätze analysiert, um die Überwachung des Staatshaushalts zu unterstützen.",
    "experience.senior2":
      "Kennzahlen zur Risikosegmentierung von Steuerpflichtigen entwickelt sowie Auffälligkeiten und unzuverlässige Meldedaten identifiziert – als Grundlage für eine risikobasierte Priorisierung und schnellere Entscheidungen.",
    "experience.senior3":
      "Oracle-Datenbankobjekte gepflegt und technischen Support für Prozeduren und Pakete geleistet, die bei Datenverarbeitung, Aktualisierungen und Berichten eingesetzt werden.",
    "experience.senior4":
      "Mit Oracle BI Answers, BI Publisher und AsBase Analysen, Berichte und interaktive Visualisierungen entwickelt, die rund 20 Personen für die Auswertung zentraler Kennzahlen nutzten.",
    "experience.senior5":
      "Fachliche Anforderungen in technische Spezifikationen übersetzt, die Umsetzung mit den Entwicklungsteams abgestimmt und Nutzerfeedback zur Verbesserung der analytischen Lösungen eingeholt.",
    "experience.senior6":
      "Rückmeldungen der Fachabteilungen nach Releases gebündelt und strukturiert, um Korrekturen zu priorisieren und die Qualität der Analysewerkzeuge zu verbessern.",
    "experience.senior7": "Hinweis: Elternzeit von 2016 bis 2018.",
    "experience.itAnalysisRole":
      "IT-Spezialistin · Informations- und Analysesysteme der Steuerverwaltung",
    "experience.electronicServices":
      "Abteilung für elektronische Dienste und Steuerregistrierung · Hauptverwaltung der Staatlichen Steuerverwaltung in der Stadt Kyjiw»",
    "experience.itAnalysis1":
      "Oracle-SQL-Abfragen zur Berechnung von Zahlungs-, Überzahlungs- und Steuerschuldenkennzahlen nach fachlichen Spezifikationen entwickelt.",
    "experience.itAnalysis2":
      "Mehrdimensionale Berichte nach Region, Steuerart und Zeitraum (Monat, Quartal, Jahr und kumuliert) erstellt, um Steuerzahlungen an den Haushalt flexibel zu überwachen.",
    "experience.itAnalysis3":
      "SQL-Abfragen in Excel-Vorlagen des AsBase-Systems eingebunden, damit Fachanwenderinnen und Fachanwender Berichte eigenständig erstellen konnten und damit die Abhängigkeit von der IT-Abteilung reduziert wurde.",
    "experience.softwareSupportRole": "IT-Spezialistin · Softwarebetreuung",
    "experience.softwareSupportDepartment":
      "Abteilung für Softwareunterstützung · Staatliche Steuerinspektion in Kyjiw",
    "experience.softwareSupport1":
      "Fehlermeldungen aus der Nutzung systematisch klassifiziert und zusammengefasst, damit eine übergeordnete Behörde Softwarekorrekturen priorisieren konnte.",
    "experience.softwareSupport2":
      "Auf Anfrage anderer Abteilungen Daten aus der Oracle-Datenbank exportiert, damit diese eigene Analysen durchführen konnten.",
    "locations.germany": "DEUTSCHLAND",
    "locations.kyiv": "Kyjiw",
    "locations.kyivTitle": "Kyjiw",
    "education.eyebrow": "04 / AUSBILDUNG",
    "education.degree": "Ingenieurin für Computersysteme",
    "education.sqlCourse": "SQL: Abfragen in Oracle-Datenbanken",
    "certificates.eyebrow": "05 / ZERTIFIKATE",
    "certificates.title": "Zertifikate",
    "certificates.zab": "ZAB-Zertifikat",
    "certificates.dataAnalytics":
      "Zertifikat über die Weiterbildung zur Data Analystin (Weiterbildung)",
    "certificates.b2": "Deutschzertifikat, Niveau B2 (TELC)",
    "certificates.b1": "Deutschzertifikat, Niveau B1 (DTZ)",
    "certificates.sql": "Zertifikat über die SQL-Weiterbildung (Weiterbildung)",
    "certificates.openPdf": "PDF öffnen",
    "contact.eyebrow": "FRAGEN? ICH FREUE MICH AUF IHRE NACHRICHT.",
    "footer.tagline": "Klar gestaltet – wie gute Daten.",
  },
};

const translationKeys = Object.keys(translations.en);
if (translationKeys.some((key) => !(key in translations.de))) {
  throw new Error("Every translation key must exist in English and German.");
}

function translate(key, language = currentLanguage) {
  return translations[language][key] ?? translations.en[key] ?? key;
}

function loadPreferredLanguage() {
  try {
    return localStorage.getItem("portfolio-language") === "de" ? "de" : "en";
  } catch {
    return "en";
  }
}

let currentLanguage = loadPreferredLanguage();

function applyTranslations(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  updateCvDownloadLinks(language);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (key) {
      element.textContent = translate(key, language);
    }
  });

  document
    .querySelectorAll(
      "[data-i18n-aria-label], [data-i18n-title], [data-i18n-alt], [data-i18n-attr]",
    )
    .forEach((element) => {
      for (const [attribute, dataKey] of [
        ["aria-label", "i18nAriaLabel"],
        ["title", "i18nTitle"],
        ["alt", "i18nAlt"],
      ]) {
        const key = element.dataset[dataKey];
        if (key) {
          element.setAttribute(attribute, translate(key, language));
        }
      }

      const attributeEntries = element.dataset.i18nAttr?.split(",") ?? [];
      attributeEntries.forEach((entry) => {
        const [attribute, key] = entry.split(":");
        if (attribute && key) {
          element.setAttribute(attribute, translate(key, language));
        }
      });
    });

  document.querySelectorAll(".language-option").forEach((button) => {
    const active = button.dataset.language === language;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  document.title = translate("meta.title", language);
  updateThemeLabel();
  updateMenuLabel();
  updateProjectPreviewLanguage();
}

function updateCvDownloadLinks(language) {
  const file = cvFiles[language];
  if (!file) {
    throw new Error(`CV file is not configured for "${language}".`);
  }

  document.querySelectorAll("[data-cv-download]").forEach((link) => {
    if (!(link instanceof HTMLAnchorElement)) {
      throw new Error("CV download control must be a link.");
    }

    link.href = file;
    link.download = file;
  });
}

function updateThemeLabel() {
  if (!themeButton) {
    return;
  }

  const isDark = document.documentElement.dataset.theme === "dark";
  const key = isDark ? "theme.switchToLight" : "theme.switchToDark";
  themeButton.setAttribute("aria-label", translate(key));
  themeButton.setAttribute("title", translate(key));
}

function updateMenuLabel() {
  if (!menuButton) {
    return;
  }

  const key =
    menuButton.getAttribute("aria-expanded") === "true"
      ? "menu.close"
      : "menu.open";
  menuButton.setAttribute("aria-label", translate(key));
}

document.documentElement.classList.add("js");

if (themeButton) {
  themeButton.addEventListener("click", () => {
    const isDark = document.documentElement.dataset.theme !== "dark";
    const nextTheme = isDark ? "dark" : "light";

    document.documentElement.dataset.theme = nextTheme;
    themeButton.setAttribute("aria-pressed", String(isDark));
    updateThemeLabel();

    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.content = isDark ? "#142536" : "#E9F1FA";
    }
  });
}

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    updateMenuLabel();
    navigation.classList.toggle("is-open", !isExpanded);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      updateMenuLabel();
      navigation.classList.remove("is-open");
    }
  });
}

const projectData = {
  "flight-delays": {
    name: "Flight Delay and Cancellation Dashboard",
    descriptionKey: "projects.flightDescription",
    imageAltKey: "projects.flightImageAlt",
    image: "assets/projects/flight-delays.png",
    width: 1166,
    height: 768,
    toolKeys: [
      "tools.tableauDesktop",
      "tools.tableauPublic",
      "projects.uxUiDesign",
    ],
    github:
      "https://github.com/hetman07/Flight-Delay-Cancellation-Tableau-Dashboard",
  },
  ecommerce: {
    name: "E-Commerce Performance Dashboard",
    descriptionKey: "projects.ecommerceDescription",
    imageAltKey: "projects.ecommerceImageAlt",
    image: "assets/projects/ecommerce.png",
    width: 1372,
    height: 768,
    toolKeys: [
      "tools.powerBi",
      "tools.dax",
      "tools.powerQuery",
      "projects.dataModeling",
      "projects.uxUiDesign",
    ],
    github: "https://github.com/hetman07/Ecommerce-PowerBI-Dashboard",
  },
  "dental-clinic": {
    name: "Business Analysis of a Dental Practice",
    descriptionKey: "projects.dentalDescription",
    imageAltKey: "projects.dentalImageAlt",
    image: "assets/projects/dental-clinic.png",
    width: 1161,
    height: 768,
    toolKeys: [
      "tools.googleSheets",
      "projects.formulas",
      "projects.pivotTables",
      "projects.charts",
    ],
    github: "https://github.com/hetman07/Dental-Clinic-Doctor-Performance",
  },
  "movie-search": {
    name: "Movie Search Application with Database Integration",
    descriptionKey: "projects.movieDescription",
    imageAltKey: "projects.movieImageAlt",
    image: "assets/projects/movie-search.png",
    width: 844,
    height: 496,
    toolKeys: ["tools.python", "tools.mysql", "tools.mongodb"],
    github: "https://github.com/hetman07/movie-search-app",
  },
};

const projectPreview = document.querySelector("#project-preview");
const previewImage = projectPreview?.querySelector(".preview-image");
const previewTitle = projectPreview?.querySelector(".preview-title");
const previewDescription = projectPreview?.querySelector(
  ".preview-description",
);
const previewTools = projectPreview?.querySelector(".preview-tools");
const previewLink = projectPreview?.querySelector(".preview-link");
const previewClose = projectPreview?.querySelector(".preview-close");
let activeProjectId;

function renderProjectPreview(projectId) {
  const project = projectData[projectId];
  if (
    !project ||
    !(previewImage instanceof HTMLImageElement) ||
    !(previewTitle instanceof HTMLElement) ||
    !(previewDescription instanceof HTMLElement) ||
    !(previewTools instanceof HTMLUListElement) ||
    !(previewLink instanceof HTMLAnchorElement)
  ) {
    return;
  }

  previewImage.src = project.image;
  previewImage.alt = translate(project.imageAltKey);
  previewImage.width = project.width;
  previewImage.height = project.height;
  previewTitle.textContent = project.name;
  previewDescription.textContent = translate(project.descriptionKey);
  previewTools.replaceChildren(
    ...project.toolKeys.map((toolKey) => {
      const item = document.createElement("li");
      item.textContent = translate(toolKey);
      return item;
    }),
  );
  previewLink.href = project.github;
}

function updateProjectPreviewLanguage() {
  if (
    activeProjectId &&
    projectPreview instanceof HTMLDialogElement &&
    projectPreview.open
  ) {
    renderProjectPreview(activeProjectId);
  }
}

if (
  projectPreview instanceof HTMLDialogElement &&
  previewImage instanceof HTMLImageElement &&
  previewTitle instanceof HTMLElement &&
  previewDescription instanceof HTMLElement &&
  previewTools instanceof HTMLUListElement &&
  previewLink instanceof HTMLAnchorElement &&
  previewClose instanceof HTMLButtonElement
) {
  document.querySelectorAll(".project-select").forEach((button) => {
    if (!(button instanceof HTMLButtonElement)) {
      return;
    }

    button.addEventListener("click", () => {
      const projectId = button.dataset.project;
      const project = projectId ? projectData[projectId] : undefined;
      if (!project) {
        throw new Error(
          `Project data is missing for "${projectId ?? "unknown"}".`,
        );
      }

      document.querySelectorAll(".project-select").forEach((projectButton) => {
        projectButton.setAttribute("aria-expanded", "false");
      });

      activeProjectId = projectId;
      button.setAttribute("aria-expanded", "true");
      renderProjectPreview(projectId);

      if (!projectPreview.open) {
        projectPreview.showModal();
        previewClose.focus();
      }
    });
  });

  previewClose.addEventListener("click", () => projectPreview.close());
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && projectPreview.open) {
      event.preventDefault();
      projectPreview.close();
    }
  });
  projectPreview.addEventListener("click", (event) => {
    if (event.target === projectPreview) {
      projectPreview.close();
    }
  });
  projectPreview.addEventListener("close", () => {
    document.querySelectorAll(".project-select").forEach((button) => {
      button.setAttribute("aria-expanded", "false");
    });
    activeProjectId = undefined;
  });
}

document.querySelectorAll(".language-option").forEach((button) => {
  button.addEventListener("click", () => {
    const language = button.dataset.language === "de" ? "de" : "en";
    try {
      localStorage.setItem("portfolio-language", language);
      applyTranslations(language);
    } catch {
      applyTranslations("en");
    }
  });
});

applyTranslations(currentLanguage);

const revealElements = document.querySelectorAll(
  ".hero-copy, .hero-art, .section, .project-card, .timeline-item, .education-row, .contact-inner",
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const yearElement = document.querySelector("#current-year");
if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}
