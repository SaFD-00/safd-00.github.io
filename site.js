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

const menuToggle = document.querySelector(".section-menu-toggle");
const sectionNav = document.querySelector("#section-nav");
if (menuToggle && sectionNav) {
  const setMenuOpen = (open) => menuToggle.setAttribute("aria-expanded", String(open));
  document.documentElement.classList.add("has-mobile-menu");

  menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") === "false");
  });
  sectionNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });
  matchMedia("(max-width: 660px)").addEventListener("change", () => setMenuOpen(false));
}
