document.addEventListener("DOMContentLoaded", () => {
  // ── Template data ─────────────────────────────────────────────
  const templates = [
    {
      title: "Articulate Storyline Starter Template",
      desc: "A clean, customizable Storyline template with pre-built interactions and quizzes.",
      category: "eLearning",
      icon: "book",
      gradient: "linear-gradient(130deg,#a78bfa,#f472b6)",
      tagClass: "tag-purple",
      format: ".story",
      downloads: "2.4k downloads"
    },
    {
      title: "Corporate eLearning Slide Deck",
      desc: "50 polished PowerPoint slides ready for training content and workshops.",
      category: "Presentation",
      icon: "slides",
      gradient: "linear-gradient(130deg,#f9a8d4,#fb7185)",
      tagClass: "tag-pink",
      format: ".pptx",
      downloads: "3.1k downloads"
    },
    {
      title: "Brand Identity Starter Kit",
      desc: "Canva bundle with logo variations, brand guide, and social profile templates.",
      category: "Graphic Design",
      icon: "palette",
      gradient: "linear-gradient(130deg,#fdba74,#f59e0b)",
      tagClass: "tag-orange",
      format: "Canva",
      downloads: "4.8k downloads"
    },
    {
      title: "Rise 360 Module Template",
      desc: "A pre-structured Rise course layout with lesson blocks and quiz sections.",
      category: "eLearning",
      icon: "layout",
      gradient: "linear-gradient(130deg,#a78bfa,#818cf8)",
      tagClass: "tag-purple",
      format: ".zip",
      downloads: "1.9k downloads"
    },
    {
      title: "Social Media Content Pack",
      desc: "30 editable templates for LinkedIn, Instagram, Facebook, and YouTube assets.",
      category: "Social Media",
      icon: "image",
      gradient: "linear-gradient(130deg,#2dd4bf,#22d3ee)",
      tagClass: "tag-teal",
      format: "Canva",
      downloads: "6.2k downloads"
    },
    {
      title: "eLearning Storyboard Template",
      desc: "Storyboard template with scene, narration, and interaction mapping columns.",
      category: "eLearning",
      icon: "doc",
      gradient: "linear-gradient(130deg,#f0abfc,#ec4899)",
      tagClass: "tag-purple",
      format: ".docx",
      downloads: "1.5k downloads"
    },
    {
      title: "Training Workshop Slide Kit",
      desc: "A 40-slide deck for instructor-led training with activities and timers.",
      category: "Presentation",
      icon: "screen",
      gradient: "linear-gradient(130deg,#34d399,#2dd4bf)",
      tagClass: "tag-pink",
      format: ".pptx",
      downloads: "2.8k downloads"
    },
    {
      title: "YouTube Thumbnail Pack",
      desc: "Bold thumbnail templates designed for tutorial and eLearning channels.",
      category: "Social Media",
      icon: "youtube",
      gradient: "linear-gradient(130deg,#f87171,#fb923c)",
      tagClass: "tag-teal",
      format: "Canva",
      downloads: "5.5k downloads"
    },
    {
      title: "Infographic Design Bundle",
      desc: "8 infographic layouts for timelines, process flows, statistics, and comparisons.",
      category: "Graphic Design",
      icon: "chart",
      gradient: "linear-gradient(130deg,#38bdf8,#3b82f6)",
      tagClass: "tag-orange",
      format: "Canva",
      downloads: "3.7k downloads"
    }
  ];

  const iconMap = {
    book:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v19H6.5A2.5 2.5 0 0 1 4 18.5V4.5A2.5 2.5 0 0 1 6.5 2Z"/></svg>',
    slides:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22a10 10 0 1 1 10-10c0 1.66-1.34 3-3 3h-2a2 2 0 0 0-2 2 5 5 0 0 1-5 5Z"/><circle cx="7.5" cy="10.5" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16.5" cy="10.5" r="1"/></svg>',
    layout:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M9 10h12"/></svg>',
    image:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 15-5-5L5 20"/></svg>',
    doc:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></svg>',
    screen:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2.5" y="6.5" width="19" height="11" rx="3"/><path d="m10 10 5 2-5 2Z"/></svg>',
    chart:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 3v18h18"/><path d="m7 14 3-3 3 2 4-5"/></svg>'
  };

  // ── Grid / filter render ──────────────────────────────────────
  const filtersEl = document.getElementById("templatesFilters");
  const gridEl    = document.getElementById("templatesGrid");
  if (!filtersEl || !gridEl) return;

  const categories = ["All Templates", ...new Set(templates.map((t) => t.category))];
  let activeCategory = "All Templates";

  const renderFilters = () => {
    filtersEl.innerHTML = categories
      .map((c) => `<button class="templates-filter-btn ${c === activeCategory ? "active" : ""}" data-category="${c}">${c}</button>`)
      .join("");
    filtersEl.querySelectorAll(".templates-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category || "All Templates";
        renderFilters();
        renderGrid();
      });
    });
  };

  const renderGrid = () => {
    const filtered = activeCategory === "All Templates"
      ? templates
      : templates.filter((t) => t.category === activeCategory);

    gridEl.innerHTML = filtered.map((t) => `
      <article class="template-card">
        <div class="template-head" style="background:${t.gradient}">
          <span class="template-icon" aria-hidden="true">${iconMap[t.icon] || iconMap.book}</span>
          <span class="template-format">${t.format}</span>
        </div>
        <div class="template-content">
          <span class="template-tag ${t.tagClass}">${t.category}</span>
          <h3>${t.title}</h3>
          <p>${t.desc}</p>
          <div class="template-foot">
            <span class="template-downloads"><i class="fa-solid fa-download" style="font-size:.7rem;margin-right:.3rem;color:#9ca3af"></i>${t.downloads}</span>
            <button class="download-btn" type="button" data-title="${t.title}">
              <i class="fa-solid fa-download"></i> Download Free
            </button>
          </div>
        </div>
      </article>
    `).join("");

    // Attach download buttons to modal opener
    gridEl.querySelectorAll(".download-btn").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.dataset.title));
    });
  };

  renderFilters();
  renderGrid();

  // ── Modal logic ───────────────────────────────────────────────
  const overlay      = document.getElementById("dlOverlay");
  const form         = document.getElementById("dlForm");
  const closeBtn     = document.getElementById("dlClose");
  const successEl    = document.getElementById("dlSuccess");
  const successClose = document.getElementById("dlSuccessClose");
  const titleEl      = document.getElementById("dlModalTitle");
  const nameInput    = document.getElementById("dlName");
  const emailInput   = document.getElementById("dlEmail");
  const phoneInput   = document.getElementById("dlPhone");
  const nameErr      = document.getElementById("dlNameErr");
  const emailErr     = document.getElementById("dlEmailErr");
  const phoneErr     = document.getElementById("dlPhoneErr");

  if (!overlay) return;

  let currentTemplate = "";

  function openModal(title) {
    currentTemplate = title;
    titleEl.textContent = title;

    // Reset form state
    form.hidden = false;
    form.reset();
    successEl.hidden = true;
    clearErrors();

    overlay.hidden = false;
    document.body.style.overflow = "hidden";

    // Focus first field after animation
    setTimeout(() => nameInput && nameInput.focus(), 320);
  }

  function closeModal() {
    overlay.hidden = true;
    document.body.style.overflow = "";
  }

  function clearErrors() {
    [nameErr, emailErr, phoneErr].forEach((el) => { if (el) el.textContent = ""; });
    [nameInput, emailInput, phoneInput].forEach((el) => { if (el) el.classList.remove("is-error"); });
  }

  function validate() {
    let valid = true;
    clearErrors();

    const name  = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();

    if (!name || name.length < 2) {
      nameErr.textContent = "Please enter your full name.";
      nameInput.classList.add("is-error");
      valid = false;
    }

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRe.test(email)) {
      emailErr.textContent = "Please enter a valid email address.";
      emailInput.classList.add("is-error");
      valid = false;
    }

    const phoneRe = /^[+\d][\d\s\-().]{6,19}$/;
    if (!phone || !phoneRe.test(phone)) {
      phoneErr.textContent = "Please enter a valid phone number.";
      phoneInput.classList.add("is-error");
      valid = false;
    }

    return valid;
  }

  // Close triggers
  closeBtn.addEventListener("click", closeModal);
  successClose.addEventListener("click", closeModal);

  // Click outside modal panel
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });

  // ESC key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !overlay.hidden) closeModal();
  });

  // Form submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate()) return;

    const submitBtn = form.querySelector(".dl-submit");
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing…';

    // Simulate short delay (replace with real API call if needed)
    setTimeout(() => {
      form.hidden = true;
      successEl.hidden = false;
      submitBtn.disabled = false;
    }, 900);
  });

  // Live clear error on input
  [nameInput, emailInput, phoneInput].forEach((input, i) => {
    const errEl = [nameErr, emailErr, phoneErr][i];
    input.addEventListener("input", () => {
      input.classList.remove("is-error");
      if (errEl) errEl.textContent = "";
    });
  });
});
