document.addEventListener("DOMContentLoaded", () => {
  const videos = [
    {
      id: "dQw4w9WgXcQ",
      title: "How to Build Your First Articulate Storyline Module",
      desc: "A complete beginner walkthrough from blank file to published SCORM module.",
      duration: "44:12",
      views: "18k views",
      category: "eLearning Tutorial",
      tagClass: "tag-purple",
      gradient: "linear-gradient(130deg,#c084fc,#f472b6)"
    },
    {
      id: "dQw4w9WgXcQ",
      title: "5 Graphic Design Principles Every eLearning Designer Must Know",
      desc: "Master contrast, hierarchy, alignment, color theory, and whitespace.",
      duration: "22:35",
      views: "12k views",
      category: "Design Tips",
      tagClass: "tag-pink",
      gradient: "linear-gradient(130deg,#f9a8d4,#fb7185)"
    },
    {
      id: "dQw4w9WgXcQ",
      title: "Branding for eLearning: Creating a Cohesive Course Identity",
      desc: "Apply colors, fonts, and visual style consistently across interactions.",
      duration: "18:50",
      views: "9.4k views",
      category: "Branding",
      tagClass: "tag-orange",
      gradient: "linear-gradient(130deg,#fdba74,#f59e0b)"
    },
    {
      id: "dQw4w9WgXcQ",
      title: "Rise 360 vs Storyline 360: Which Should You Use?",
      desc: "Head-to-head comparison with practical scenarios and recommendations.",
      duration: "28:17",
      views: "23k views",
      category: "eLearning Tutorial",
      tagClass: "tag-purple",
      gradient: "linear-gradient(130deg,#a78bfa,#818cf8)"
    },
    {
      id: "dQw4w9WgXcQ",
      title: "Designing Game-Based Learning in Storyline",
      desc: "Build points, badges, and challenge loops with practical templates.",
      duration: "35:04",
      views: "14k views",
      category: "Advanced",
      tagClass: "tag-teal",
      gradient: "linear-gradient(130deg,#2dd4bf,#34d399)"
    },
    {
      id: "dQw4w9WgXcQ",
      title: "Free Template Walkthrough: Corporate eLearning Slide Kit",
      desc: "Use our free template pack and customize quickly for your brand.",
      duration: "15:22",
      views: "7.8k views",
      category: "Free Resources",
      tagClass: "tag-indigo",
      gradient: "linear-gradient(130deg,#f0abfc,#ec4899)"
    },
    {
      id: "dQw4w9WgXcQ",
      title: "Building WCAG-Accessible eLearning Modules",
      desc: "A practical guide to WCAG 2.1 accessible interactions and media.",
      duration: "31:08",
      views: "6.2k views",
      category: "Accessibility",
      tagClass: "tag-green",
      gradient: "linear-gradient(130deg,#4ade80,#14b8a6)"
    },
    {
      id: "dQw4w9WgXcQ",
      title: "Microlearning Module Design: Short, Sharp & Effective",
      desc: "Break complex topics into focused modules with high completion rates.",
      duration: "19:45",
      views: "10.1k views",
      category: "Instructional Design",
      tagClass: "tag-sky",
      gradient: "linear-gradient(130deg,#38bdf8,#3b82f6)"
    },
    {
      id: "dQw4w9WgXcQ",
      title: "Captivate vs Storyline: Full Feature Comparison 2026",
      desc: "Compare functionality, learning curve, output quality, and deployment.",
      duration: "40:22",
      views: "19.3k views",
      category: "Tools & Tech",
      tagClass: "tag-indigo",
      gradient: "linear-gradient(130deg,#818cf8,#a78bfa)"
    }
  ];

  const filtersEl = document.getElementById("learnFilters");
  const gridEl = document.getElementById("videosGrid");
  if (!filtersEl || !gridEl) return;

  const categories = ["All Topics", ...new Set(videos.map((video) => video.category))];
  let activeCategory = "All Topics";

  const renderFilters = () => {
    filtersEl.innerHTML = categories
      .map(
        (category) =>
          `<button class="learn-filter-btn ${category === activeCategory ? "active" : ""}" data-category="${category}">${category}</button>`
      )
      .join("");

    filtersEl.querySelectorAll(".learn-filter-btn").forEach((button) => {
      button.addEventListener("click", () => {
        activeCategory = button.getAttribute("data-category") || "All Topics";
        renderFilters();
        renderGrid();
      });
    });
  };

  const renderGrid = () => {
    const filtered =
      activeCategory === "All Topics"
        ? videos
        : videos.filter((video) => video.category === activeCategory);

    gridEl.innerHTML = filtered
      .map(
        (video) => `
          <article class="video-card">
            <div class="video-thumb">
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

  renderFilters();
  renderGrid();
});
