document.addEventListener("DOMContentLoaded", () => {
  const backToTop = document.getElementById("backToTop");
  const form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
    });
  }

  if (backToTop) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 420) backToTop.classList.add("visible");
      else backToTop.classList.remove("visible");
    });

    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const marqueeLeft = document.getElementById("marqueeLeft");
  const marqueeRight = document.getElementById("marqueeRight");
  if (marqueeLeft) marqueeLeft.innerHTML += marqueeLeft.innerHTML;
  if (marqueeRight) marqueeRight.innerHTML += marqueeRight.innerHTML;
});
