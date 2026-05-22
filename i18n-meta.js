// Soma — legal pages
// Locale metadata and shared UI strings (topbar, footer, common labels).

window.LEGAL_LOCALES = [
  { code: "en",      name: "English",         flag: "🇬🇧" },
  { code: "uk",      name: "Українська",      flag: "🇺🇦" },
  { code: "es",      name: "Español",         flag: "🇪🇸" },
  { code: "fr",      name: "Français",        flag: "🇫🇷" },
  { code: "de",      name: "Deutsch",         flag: "🇩🇪" },
  { code: "it",      name: "Italiano",        flag: "🇮🇹" },
  { code: "pt-BR",   name: "Português (BR)",  flag: "🇧🇷" },
  { code: "pl",      name: "Polski",          flag: "🇵🇱" },
  { code: "tr",      name: "Türkçe",          flag: "🇹🇷" },
  { code: "ja",      name: "日本語",            flag: "🇯🇵" },
  { code: "ko",      name: "한국어",           flag: "🇰🇷" },
  { code: "zh-Hans", name: "简体中文",         flag: "🇨🇳" },
];

// Topbar / footer / common labels — keyed by data-i18n attr
window.LEGAL_UI = {
  "en":      { "crumb-privacy":"Legal · Privacy Policy",  "crumb-terms":"Legal · Terms of Use",  "tab-privacy":"Privacy",     "tab-terms":"Terms",        "footer-terms":"Terms of Use",    "footer-privacy":"Privacy Policy",  "footer-version":"Version 1.0 · May 22, 2026",  "effective":"Effective",          "updated":"Last updated",         "version":"Version",           "contact-h":"Questions or requests?",   "tldr-h":"In one paragraph" },
  "uk":      { "crumb-privacy":"Юридичне · Політика приватності", "crumb-terms":"Юридичне · Умови використання", "tab-privacy":"Приватність","tab-terms":"Умови",       "footer-terms":"Умови використання","footer-privacy":"Політика приватності","footer-version":"Версія 1.0 · 22 травня 2026", "effective":"Чинна з",            "updated":"Оновлено",             "version":"Версія",            "contact-h":"Питання чи запити?",       "tldr-h":"Якщо коротко" },
  "es":      { "crumb-privacy":"Legal · Política de privacidad","crumb-terms":"Legal · Condiciones de uso","tab-privacy":"Privacidad","tab-terms":"Condiciones","footer-terms":"Condiciones de uso","footer-privacy":"Política de privacidad","footer-version":"Versión 1.0 · 22 de mayo de 2026","effective":"En vigor desde",      "updated":"Última actualización", "version":"Versión",           "contact-h":"¿Preguntas o solicitudes?","tldr-h":"En un párrafo" },
  "fr":      { "crumb-privacy":"Mentions légales · Politique de confidentialité","crumb-terms":"Mentions légales · Conditions d'utilisation","tab-privacy":"Confidentialité","tab-terms":"Conditions","footer-terms":"Conditions d'utilisation","footer-privacy":"Politique de confidentialité","footer-version":"Version 1.0 · 22 mai 2026","effective":"En vigueur le",      "updated":"Dernière mise à jour", "version":"Version",           "contact-h":"Questions ou demandes ?",  "tldr-h":"En un paragraphe" },
  "de":      { "crumb-privacy":"Rechtliches · Datenschutzerklärung","crumb-terms":"Rechtliches · Nutzungsbedingungen","tab-privacy":"Datenschutz","tab-terms":"Nutzung",      "footer-terms":"Nutzungsbedingungen","footer-privacy":"Datenschutzerklärung","footer-version":"Version 1.0 · 22. Mai 2026","effective":"Gültig ab",          "updated":"Zuletzt aktualisiert", "version":"Version",           "contact-h":"Fragen oder Anliegen?",    "tldr-h":"Kurz gesagt" },
  "it":      { "crumb-privacy":"Note legali · Informativa privacy","crumb-terms":"Note legali · Condizioni d'uso","tab-privacy":"Privacy",    "tab-terms":"Condizioni",  "footer-terms":"Condizioni d'uso", "footer-privacy":"Informativa privacy","footer-version":"Versione 1.0 · 22 maggio 2026","effective":"In vigore dal",     "updated":"Ultimo aggiornamento", "version":"Versione",          "contact-h":"Domande o richieste?",     "tldr-h":"In sintesi" },
  "pt-BR":   { "crumb-privacy":"Jurídico · Política de privacidade","crumb-terms":"Jurídico · Termos de uso","tab-privacy":"Privacidade", "tab-terms":"Termos",      "footer-terms":"Termos de uso",    "footer-privacy":"Política de privacidade","footer-version":"Versão 1.0 · 22 de maio de 2026","effective":"Vigência desde",    "updated":"Atualizado em",        "version":"Versão",            "contact-h":"Dúvidas ou solicitações?", "tldr-h":"Resumindo" },
  "pl":      { "crumb-privacy":"Informacje prawne · Polityka prywatności","crumb-terms":"Informacje prawne · Warunki użytkowania","tab-privacy":"Prywatność","tab-terms":"Warunki",   "footer-terms":"Warunki użytkowania","footer-privacy":"Polityka prywatności","footer-version":"Wersja 1.0 · 22 maja 2026","effective":"Obowiązuje od",      "updated":"Ostatnia aktualizacja","version":"Wersja",            "contact-h":"Pytania lub wnioski?",     "tldr-h":"W skrócie" },
  "tr":      { "crumb-privacy":"Yasal · Gizlilik Politikası","crumb-terms":"Yasal · Kullanım Koşulları","tab-privacy":"Gizlilik",    "tab-terms":"Koşullar",    "footer-terms":"Kullanım Koşulları","footer-privacy":"Gizlilik Politikası","footer-version":"Sürüm 1.0 · 22 Mayıs 2026","effective":"Yürürlük tarihi",     "updated":"Son güncelleme",       "version":"Sürüm",             "contact-h":"Soru veya talep mi var?",  "tldr-h":"Kısaca" },
  "ja":      { "crumb-privacy":"法的事項 · プライバシーポリシー","crumb-terms":"法的事項 · 利用規約","tab-privacy":"プライバシー","tab-terms":"利用規約","footer-terms":"利用規約",      "footer-privacy":"プライバシーポリシー","footer-version":"バージョン 1.0 · 2026年5月22日","effective":"発効日",            "updated":"最終更新",            "version":"バージョン",         "contact-h":"ご質問・ご要望",            "tldr-h":"要約" },
  "ko":      { "crumb-privacy":"법적 정보 · 개인정보 처리방침","crumb-terms":"법적 정보 · 이용약관","tab-privacy":"개인정보",   "tab-terms":"이용약관",     "footer-terms":"이용약관",       "footer-privacy":"개인정보 처리방침","footer-version":"버전 1.0 · 2026년 5월 22일","effective":"시행일",            "updated":"최종 수정일",         "version":"버전",              "contact-h":"문의 및 요청",             "tldr-h":"요약" },
  "zh-Hans": { "crumb-privacy":"法律 · 隐私政策",      "crumb-terms":"法律 · 使用条款",    "tab-privacy":"隐私",         "tab-terms":"条款",         "footer-terms":"使用条款",         "footer-privacy":"隐私政策",       "footer-version":"版本 1.0 · 2026年5月22日","effective":"生效日期",          "updated":"最近更新",            "version":"版本",              "contact-h":"如有问题或请求",            "tldr-h":"一句话总结" },
};

// Browser language detection helper
window.detectLegalLocale = function () {
  const stored = localStorage.getItem("legal:lang");
  if (stored && window.LEGAL_LOCALES.some(l => l.code === stored)) return stored;

  const navLangs = (navigator.languages && navigator.languages.length)
    ? navigator.languages
    : [navigator.language || "en"];
  const codes = window.LEGAL_LOCALES.map(l => l.code);

  for (const raw of navLangs) {
    const tag = raw || "";
    // exact match (pt-BR, zh-Hans)
    if (codes.includes(tag)) return tag;
    // pt -> pt-BR; zh -> zh-Hans
    if (tag.startsWith("pt")) return "pt-BR";
    if (tag.startsWith("zh")) return "zh-Hans";
    if (tag.startsWith("uk")) return "uk";
    // generic 2-letter
    const base = tag.split("-")[0];
    if (codes.includes(base)) return base;
  }
  return "en";
};
