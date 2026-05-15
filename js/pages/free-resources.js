document.addEventListener("DOMContentLoaded", () => {
  const templates = [
    { title: "Articulate Storyline Starter Template", desc: "Customizable Storyline template with interactions and quizzes.", category: "eLearning", icon: "book", gradient: "linear-gradient(130deg,#a78bfa,#f472b6)", tagClass: "tag-purple", format: ".story", downloads: "2.4k downloads" },
    { title: "Corporate eLearning Slide Deck", desc: "50 polished PPT slides for training content and workshops.", category: "Presentation", icon: "slides", gradient: "linear-gradient(130deg,#f9a8d4,#fb7185)", tagClass: "tag-pink", format: ".pptx", downloads: "3.1k downloads" },
    { title: "Brand Identity Starter Kit", desc: "Canva kit with logo variants, style guide, and social templates.", category: "Graphic Design", icon: "palette", gradient: "linear-gradient(130deg,#fdba74,#f59e0b)", tagClass: "tag-orange", format: "Canva", downloads: "4.8k downloads" },
    { title: "Rise 360 Module Template", desc: "Pre-structured Rise layout with lessons, assessments, and blocks.", category: "eLearning", icon: "layout", gradient: "linear-gradient(130deg,#a78bfa,#818cf8)", tagClass: "tag-purple", format: ".zip", downloads: "1.9k downloads" },
    { title: "Social Media Content Pack", desc: "30 editable templates for LinkedIn, Instagram, and YouTube assets.", category: "Social Media", icon: "image", gradient: "linear-gradient(130deg,#2dd4bf,#22d3ee)", tagClass: "tag-teal", format: "Canva", downloads: "6.2k downloads" },
    { title: "eLearning Storyboard Template", desc: "Storyboard template with narration and interaction mapping columns.", category: "eLearning", icon: "doc", gradient: "linear-gradient(130deg,#f0abfc,#ec4899)", tagClass: "tag-purple", format: ".docx", downloads: "1.5k downloads" }
  ];

  const videos = [
    { id: "dQw4w9WgXcQ", title: "How to Build Your First Articulate Storyline Module", desc: "A practical beginner walkthrough from blank file to deployed module.", duration: "44:12", views: "18k views", category: "eLearning Tutorial", tagClass: "tag-purple", gradient: "linear-gradient(130deg,#c084fc,#f472b6)" },
    { id: "dQw4w9WgXcQ", title: "5 Graphic Design Principles Every eLearning Designer Must Know", desc: "Use hierarchy, contrast, and spacing to improve clarity and impact.", duration: "22:35", views: "12k views", category: "Design Tips", tagClass: "tag-pink", gradient: "linear-gradient(130deg,#f9a8d4,#fb7185)" },
    { id: "dQw4w9WgXcQ", title: "Branding for eLearning: Creating a Cohesive Course Identity", desc: "Build consistent visual systems across modules and interactions.", duration: "18:50", views: "9.4k views", category: "Branding", tagClass: "tag-orange", gradient: "linear-gradient(130deg,#fdba74,#f59e0b)" },
    { id: "dQw4w9WgXcQ", title: "Rise 360 vs Storyline 360: Which Should You Use?", desc: "Tool comparison with practical use-cases and recommendations.", duration: "28:17", views: "23k views", category: "eLearning Tutorial", tagClass: "tag-purple", gradient: "linear-gradient(130deg,#a78bfa,#818cf8)" },
    { id: "dQw4w9WgXcQ", title: "Designing Game-Based Learning in Storyline", desc: "Build engaging points-based game mechanics without complexity.", duration: "35:04", views: "14k views", category: "Advanced", tagClass: "tag-teal", gradient: "linear-gradient(130deg,#2dd4bf,#10b981)" },
    { id: "dQw4w9WgXcQ", title: "Free Template Walkthrough: Corporate eLearning Slide Kit", desc: "Customize our free deck quickly for your own brand and audience.", duration: "15:22", views: "7.8k views", category: "Free Resources", tagClass: "tag-fuchsia", gradient: "linear-gradient(130deg,#f0abfc,#ec4899)" }
  ];

  const iconMap = {
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v19H6.5A2.5 2.5 0 0 1 4 18.5V4.5A2.5 2.5 0 0 1 6.5 2Z"/></svg>',
    slides: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22a10 10 0 1 1 10-10c0 1.66-1.34 3-3 3h-2a2 2 0 0 0-2 2 5 5 0 0 1-5 5Z"/><circle cx="7.5" cy="10.5" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16.5" cy="10.5" r="1"/></svg>',
    layout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M9 10h12"/></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 15-5-5L5 20"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></svg>'
  };

  const templateFiltersEl = document.getElementById("resourceTemplateFilters");
  const templateGridEl = document.getElementById("resourceTemplateGrid");
  const videoGridEl = document.getElementById("resourceVideoGrid");
  if (!templateFiltersEl || !templateGridEl || !videoGridEl) return;

  const categories = ["All Templates", ...new Set(templates.map((item) => item.category))];
  let activeCategory = "All Templates";

  const renderTemplateFilters = () => {
    templateFiltersEl.innerHTML = categories
      .map(
        (category) =>
          `<button class="resources-filter-btn ${category === activeCategory ? "active" : ""}" data-category="${category}">${category}</button>`
      )
      .join("");

    templateFiltersEl.querySelectorAll(".resources-filter-btn").forEach((button) => {
      button.addEventListener("click", () => {
        activeCategory = button.getAttribute("data-category") || "All Templates";
        renderTemplateFilters();
        renderTemplateGrid();
      });
    });
  };

  const renderTemplateGrid = () => {
    const filtered =
      activeCategory === "All Templates"
        ? templates
        : templates.filter((item) => item.category === activeCategory);

    templateGridEl.innerHTML = filtered
      .map(
        (template) => `
          <article class="resource-card">
            <div class="resource-card-head" style="background:${template.gradient}">
              <span class="resource-icon">${iconMap[template.icon] || iconMap.book}</span>
              <span class="resource-format">${template.format}</span>
            </div>
            <div class="resource-content">
              <span class="resource-tag ${template.tagClass}">${template.category}</span>
              <h3>${template.title}</h3>
              <p>${template.desc}</p>
              <div class="resource-foot">
                <span class="resource-downloads">${template.downloads}</span>
                <button class="download-btn" type="button" data-title="${template.title}">
                  <i class="fa-solid fa-download"></i> Download Free
                </button>
              </div>
            </div>
          </article>
        `
      )
      .join("");
  };

  const renderVideoGrid = () => {
    videoGridEl.innerHTML = videos
      .map(
        (video) => `
          <article class="resource-video-card">
            <div class="resource-video-thumb">
              <div class="video-bg" style="background:${video.gradient}"></div>
              <img src="https://img.youtube.com/vi/${video.id}/maxresdefault.jpg" alt="${video.title}" loading="lazy" />
              <div class="video-play"><i class="fa-solid fa-play"></i></div>
              <span class="video-duration">${video.duration}</span>
            </div>
            <div class="video-content">
              <span class="video-tag ${video.tagClass}">${video.category}</span>
              <h3>${video.title}</h3>
              <p>${video.desc}</p>
              <div class="video-meta">
                <span class="video-views">${video.views}</span>
                <a class="video-link" href="https://youtube.com/watch?v=${video.id}" target="_blank" rel="noopener noreferrer">Watch Now <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
              </div>
            </div>
          </article>
        `
      )
      .join("");
  };

  renderTemplateFilters();
  renderTemplateGrid();
  renderVideoGrid();

  // ── Download modal ────────────────────────────────────────────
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

  function openModal(title) {
    titleEl.textContent = title;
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
    if (!name || name.length < 2) { nameErr.textContent = "Please enter your full name."; nameInput.classList.add("is-error"); valid = false; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { emailErr.textContent = "Please enter a valid email address."; emailInput.classList.add("is-error"); valid = false; }
    if (!phone || !/^[+\d][\d\s\-().]{6,19}$/.test(phone)) { phoneErr.textContent = "Please enter a valid phone number."; phoneInput.classList.add("is-error"); valid = false; }
    return valid;
  }

  // Event delegation — handles buttons after every re-render
  templateGridEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".download-btn[data-title]");
    if (btn) openModal(btn.dataset.title);
  });

  closeBtn.addEventListener("click", closeModal);
  successClose.addEventListener("click", closeModal);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !overlay.hidden) closeModal(); });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate()) return;
    const submitBtn = form.querySelector(".dl-submit");
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing…';
    setTimeout(() => {
      form.hidden = true;
      successEl.hidden = false;
      submitBtn.disabled = false;
    }, 900);
  });

  [nameInput, emailInput, phoneInput].forEach((input, i) => {
    const errEl = [nameErr, emailErr, phoneErr][i];
    input.addEventListener("input", () => {
      input.classList.remove("is-error");
      if (errEl) errEl.textContent = "";
    });
  });
});
