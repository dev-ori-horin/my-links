// Mock data.
// In a real application, getLinks() will fetch the links from a server,
// which reads them from a database. The rest of the code must read links
// only through getLinks(), so swapping this file for a real fetch changes nothing else.

export const mockLinks = [
  // לימוד
  {
    title: "MDN Web Docs",
    url: "https://developer.mozilla.org/he/",
    category: "לימוד",
    description: "התיעוד המלא של HTML, CSS ו-JavaScript.",
  },
  {
    title: "JavaScript.info",
    url: "https://javascript.info/",
    category: "לימוד",
    description: "מדריך מודרני ומעמיק ל-JavaScript מהיסוד.",
  },
  {
    title: "freeCodeCamp",
    url: "https://www.freecodecamp.org/",
    category: "לימוד",
    description: "קורסים ותרגול חינמיים בפיתוח web.",
  },

  // כלים
  {
    title: "Can I use",
    url: "https://caniuse.com/",
    category: "כלים",
    description: "בדיקת תמיכת דפדפנים בתכונות web.",
  },
  {
    title: "Excalidraw",
    url: "https://excalidraw.com/",
    category: "כלים",
    description: "לוח שרטוט מהיר לדיאגרמות ותרשימים.",
  },
  {
    title: "Regex101",
    url: "https://regex101.com/",
    category: "כלים",
    description: "בדיקה והסבר של ביטויים רגולריים.",
  },

  // קהילה
  {
    title: "Stack Overflow",
    url: "https://stackoverflow.com/",
    category: "קהילה",
    description: "שאלות ותשובות בתכנות.",
  },
  {
    title: "GitHub",
    url: "https://github.com/",
    category: "קהילה",
    description: "אירוח קוד, שיתוף פעולה ופרויקטי קוד פתוח.",
  },
  {
    title: "DEV Community",
    url: "https://dev.to/",
    category: "קהילה",
    description: "מאמרים ודיונים של מפתחים ומפתחות.",
  },

  // אישי
  {
    title: "האתר הראשון שלי",
    url: "https://dev-ori-horin.github.io/my-first-site/",
    category: "אישי",
    description: "קורות חיים וקשרים מקצועיים.",
  },
  {
    title: "הפרופיל שלי ב-GitHub",
    url: "https://github.com/dev-ori-horin",
    category: "אישי",
    description: "רשומות על מה שאני לומד ובונה.",
  },
  {
    title: "קוד המקור של דף הקישורים",
    url: "https://github.com/dev-ori-horin/my-links",
    category: "אישי",
    description: "הדרך הכי מהירה להגיע אליי.",
  },
];

export async function getLinks() {
  return mockLinks;
}
