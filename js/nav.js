document.addEventListener("DOMContentLoaded", () => {
  const toggle     = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  if (!toggle || !mobileMenu) return;

  const spans = toggle.querySelectorAll("span");

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    mobileMenu.hidden = !open;
    // Hamburger → X animation
    if (spans.length === 3) {
      spans[0].style.transform = open ? "translateY(6px) rotate(45deg)"  : "";
      spans[1].style.opacity   = open ? "0"                               : "";
      spans[2].style.transform = open ? "translateY(-6px) rotate(-45deg)" : "";
    }
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  // Close on outside click
  document.addEventListener("click", (e) => {
    if (!toggle.contains(e.target) && !mobileMenu.contains(e.target)) {
      setOpen(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1100) setOpen(false);
  });
});
