// public/js/navbar.js
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburgerToggle");
  const avatarToggle = document.getElementById("avatarToggle");
  const avatarMenu = document.getElementById("avatarMenu");

  // Hamburger click toggles mobile menu
  hamburger.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  // Avatar click toggles its menu
  avatarToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    avatarMenu.classList.toggle("show");
  });

  // Close both menus if clicking outside
  document.addEventListener("click", (e) => {
    if (!hamburger.contains(e.target)) {
      nav.classList.remove("open");
    }
    if (!avatarToggle.contains(e.target)) {
      avatarMenu.classList.remove("show");
    }
  });
});
