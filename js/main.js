const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    menuButton.textContent = open ? "×" : "☰";
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      menuButton.textContent = "☰";
    });
  });
}

// Re-run the name reveal on each fresh page visit; CSS handles reduced-motion preferences.
const animatedName = document.getElementById("animated-name");
if (animatedName && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  animatedName.addEventListener("animationend", () => {
    animatedName.classList.add("name-shown");
  }, { once: true });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
