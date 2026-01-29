(function () {
  const overlay = document.getElementById("menuOverlay");
  const btn = document.querySelector(".menu-btn");

  if (!overlay || !btn) return;

  // Start closed
  overlay.hidden = true;
  btn.setAttribute("aria-expanded", "false");

  function toggleMenu() {
    const willOpen = overlay.hidden; // if hidden now, we open
    overlay.hidden = !willOpen;
    btn.setAttribute("aria-expanded", String(willOpen));
    document.body.classList.toggle("menu-open", willOpen);
  }

  btn.addEventListener("click", (e) => {
    e.preventDefault();
    toggleMenu();
  });

  // Close when clicking a link
  overlay.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      overlay.hidden = true;
      btn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    });
  });

  // ESC closes
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !overlay.hidden) toggleMenu();
  });
})();
