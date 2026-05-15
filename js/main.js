document.addEventListener("DOMContentLoaded", () => {

  // ── Year ──────────────────────────────────────────────────────
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // ── Smooth scroll for anchor links ────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });

  // ── Back-to-top ───────────────────────────────────────────────
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    window.addEventListener("scroll", () => {
      backToTop.classList.toggle("visible", window.scrollY > 420);
    }, { passive: true });
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ── Navbar scroll shadow ──────────────────────────────────────
  const header = document.querySelector(".site-header");
  if (header) {
    window.addEventListener("scroll", () => {
      header.classList.toggle("is-scrolled", window.scrollY > 20);
    }, { passive: true });
  }

  // ── Active nav link highlight ─────────────────────────────────
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a[href^='#']");
  if (sections.length && navLinks.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((l) => l.classList.remove("active"));
          const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
          if (active) active.classList.add("active");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach((s) => sectionObserver.observe(s));
  }

  // ── Scroll-reveal (fade-up) ───────────────────────────────────
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const delay = Number(entry.target.dataset.delay) || 0;
      setTimeout(() => entry.target.classList.add("in-view"), delay);
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  document.querySelectorAll("[data-animate]").forEach((el) => revealObserver.observe(el));

  // ── Counter animation ─────────────────────────────────────────
  function animateCounter(el) {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    if (!target) return;
    const duration = 1600;
    const start = performance.now();
    const tick = (now) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (elapsed < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll("h2[data-count]").forEach((el) => counterObserver.observe(el));

  // ── Marquee duplication ───────────────────────────────────────
  const marqueeLeft  = document.getElementById("marqueeLeft");
  const marqueeRight = document.getElementById("marqueeRight");
  if (marqueeLeft)  marqueeLeft.innerHTML  += marqueeLeft.innerHTML;
  if (marqueeRight) marqueeRight.innerHTML += marqueeRight.innerHTML;

  // ── Contact form (homepage) ───────────────────────────────────
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector("button[type=submit]");
      if (!btn) return;
      btn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Message Sent!';
      btn.disabled = true;
      setTimeout(() => {
        btn.innerHTML = "Send Message";
        btn.disabled = false;
        contactForm.reset();
      }, 3500);
    });
  }

  // ── Book a Call modal (global) ────────────────────────────────
  injectBookModal();

});

/* ── Modal injection + logic ────────────────────────────────── */
function injectBookModal() {
  // Inject HTML once into every page
  const modalHTML = `
    <div class="bk-overlay" id="bkOverlay" role="dialog" aria-modal="true"
         aria-labelledby="bkHeading" hidden>
      <div class="bk-modal">

        <div class="bk-banner">
          <button class="bk-close" id="bkClose" aria-label="Close modal">
            <i class="fa-solid fa-xmark"></i>
          </button>
          <div class="bk-banner-icon">
            <i class="fa-solid fa-phone-volume"></i>
          </div>
          <h2 id="bkHeading">Book a Discovery Call</h2>
          <p>Tell us about your project and we'll be in touch within 24 hours.</p>
        </div>

        <form class="bk-body" id="bkForm" novalidate>
          <div class="bk-field">
            <label for="bkName"><i class="fa-solid fa-user"></i> Full Name</label>
            <input id="bkName" name="name" type="text"
                   placeholder="e.g. Sarah Jenkins" autocomplete="name" required />
            <span class="bk-err" id="bkNameErr"></span>
          </div>

          <div class="bk-field">
            <label for="bkEmail"><i class="fa-regular fa-envelope"></i> Work Email</label>
            <input id="bkEmail" name="email" type="email"
                   placeholder="e.g. sarah@company.com" autocomplete="email" required />
            <span class="bk-err" id="bkEmailErr"></span>
          </div>

          <div class="bk-field">
            <label for="bkPhone"><i class="fa-solid fa-phone"></i> Phone Number</label>
            <input id="bkPhone" name="phone" type="tel"
                   placeholder="e.g. +1 234 567 8900" autocomplete="tel" required />
            <span class="bk-err" id="bkPhoneErr"></span>
          </div>

          <button class="bk-submit" type="submit">
            <i class="fa-solid fa-calendar-check"></i>
            <span>Book My Call</span>
          </button>

          <p class="bk-privacy">
            <i class="fa-solid fa-lock"></i>
            Your details are private. No spam, ever.
          </p>
        </form>

        <div class="bk-success" id="bkSuccess" hidden>
          <div class="bk-success-icon"><i class="fa-solid fa-circle-check"></i></div>
          <h3>Call Booked!</h3>
          <p>Thanks! We'll reach out within 24 hours to confirm your discovery call slot.</p>
          <button class="bk-success-close" id="bkSuccessClose">
            <i class="fa-solid fa-xmark"></i> Close
          </button>
        </div>

      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", modalHTML);

  // ── References ───────────────────────────────────────────────
  const overlay      = document.getElementById("bkOverlay");
  const form         = document.getElementById("bkForm");
  const closeBtn     = document.getElementById("bkClose");
  const successEl    = document.getElementById("bkSuccess");
  const successClose = document.getElementById("bkSuccessClose");

  const nameInput = document.getElementById("bkName");
  const emailInput = document.getElementById("bkEmail");
  const phoneInput = document.getElementById("bkPhone");
  const nameErr   = document.getElementById("bkNameErr");
  const emailErr  = document.getElementById("bkEmailErr");
  const phoneErr  = document.getElementById("bkPhoneErr");

  // ── Open / close ─────────────────────────────────────────────
  function openModal() {
    form.hidden = false;
    form.reset();
    successEl.hidden = true;
    clearErrors();
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    setTimeout(() => nameInput && nameInput.focus(), 320);
  }

  function closeModal() {
    overlay.hidden = true;
    document.body.style.overflow = "";
  }

  // ── Trigger: every [data-book-modal] element ─────────────────
  document.querySelectorAll("[data-book-modal]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      // Close mobile nav if open
      const mobileMenu = document.getElementById("mobileMenu");
      const menuToggle = document.getElementById("menuToggle");
      if (mobileMenu && !mobileMenu.hidden) {
        mobileMenu.hidden = true;
        if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
        // Reset hamburger spans
        document.querySelectorAll(".menu-toggle span").forEach((s, i) => {
          s.style.transform = "";
          s.style.opacity = "";
        });
        document.body.style.overflow = "";
      }
      openModal();
    });
  });

  // ── Close triggers ────────────────────────────────────────────
  closeBtn.addEventListener("click", closeModal);
  successClose.addEventListener("click", closeModal);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !overlay.hidden) closeModal();
  });

  // ── Validation ───────────────────────────────────────────────
  function clearErrors() {
    [nameErr, emailErr, phoneErr].forEach((el) => { if (el) el.textContent = ""; });
    [nameInput, emailInput, phoneInput].forEach((el) => { if (el) el.classList.remove("is-error"); });
  }

  function validate() {
    clearErrors();
    let valid = true;

    const name  = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();

    if (name.length < 2) {
      nameErr.textContent = "Please enter your full name.";
      nameInput.classList.add("is-error");
      valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailErr.textContent = "Please enter a valid email address.";
      emailInput.classList.add("is-error");
      valid = false;
    }

    if (!/^[+\d][\d\s\-().]{6,19}$/.test(phone)) {
      phoneErr.textContent = "Please enter a valid phone number.";
      phoneInput.classList.add("is-error");
      valid = false;
    }

    return valid;
  }

  // ── Submit ───────────────────────────────────────────────────
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate()) return;

    const submitBtn = form.querySelector(".bk-submit");
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Booking…';

    // Replace with a real API / form service call if needed
    setTimeout(() => {
      form.hidden = true;
      successEl.hidden = false;
      submitBtn.disabled = false;
    }, 900);
  });

  // Live-clear errors on input
  [[nameInput, nameErr], [emailInput, emailErr], [phoneInput, phoneErr]].forEach(([inp, err]) => {
    inp.addEventListener("input", () => {
      inp.classList.remove("is-error");
      err.textContent = "";
    });
  });
}
