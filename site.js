const alternateLanguage = document.querySelector("[data-language-switch]");
if (alternateLanguage) {
  const alternatePage = new URL(alternateLanguage.href);
  const preserveSection = () => {
    alternatePage.hash = location.hash;
    alternateLanguage.href = alternatePage.href;
  };

  preserveSection();
  window.addEventListener("hashchange", preserveSection);
  alternateLanguage.addEventListener("click", preserveSection);
}
