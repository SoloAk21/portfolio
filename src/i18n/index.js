import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./en";
import am from "./am";

const STORAGE_KEY = "soloak-lang";

function initialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "am") return saved;
  } catch {
    /* storage blocked */
  }
  return navigator.language?.toLowerCase().startsWith("am") ? "am" : "en";
}

function syncDocument(lng) {
  const res = i18n.getResourceBundle(lng, "translation");
  document.documentElement.lang = lng;
  if (res?.meta) {
    document.title = res.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", res.meta.description);
  }
}

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, am: { translation: am } },
  lng: initialLanguage(),
  fallbackLng: "en",
  interpolation: { escapeValue: false },
  returnObjects: true,
});

syncDocument(i18n.language);
i18n.on("languageChanged", (lng) => {
  syncDocument(lng);
  try {
    localStorage.setItem(STORAGE_KEY, lng);
  } catch {
    /* storage blocked */
  }
});

export default i18n;
