// public/js/navbar.js
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburgerToggle");
  const avatarToggle = document.getElementById("avatarToggle");
  const avatarMenu = document.getElementById("avatarMenu");

  // Hamburger toggle
  hamburger?.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  // Avatar menu toggle
  avatarToggle?.addEventListener("click", (e) => {
    e.stopPropagation();
    avatarMenu.classList.toggle("show");
  });

  // Logout
  document
    .querySelector(".avatar-logout")
    .addEventListener("click", async (e) => {
      e.preventDefault();
      await fetch("/logout", { method: "POST", credentials: "include" });
      localStorage.removeItem("token");
      window.location.href = "/login";
    });

  // Close on outside click
  document.addEventListener("click", (e) => {
    if (!hamburger?.contains(e.target)) nav.classList.remove("open");
    if (!avatarToggle?.contains(e.target)) avatarMenu.classList.remove("show");
  });
});
