document.addEventListener("DOMContentLoaded", () => {
  const posts = window.BLOG_POSTS || [];
  const featuredEl = document.getElementById("featuredPost");
  const filtersEl = document.getElementById("categoryFilters");
  const gridEl = document.getElementById("blogGrid");
  const loadMoreBtn = document.getElementById("loadMoreBtn");

  if (!posts.length || !featuredEl || !filtersEl || !gridEl) return;

  const categories = ["All Posts", ...new Set(posts.map((post) => post.category))];
  let activeCategory = "All Posts";
  let visibleCount = 6;

  const cardHtml = (post) => `
    <article class="blog-card" data-category="${post.category}">
      <a href="./blog-detail.html?post=${post.slug}" aria-label="Read ${post.title}">
        <div class="blog-thumb" style="background:${post.gradient}"></div>
        <div class="blog-content">
          <span class="blog-tag ${post.tagClass}">${post.category}</span>
          <h3>${post.title}</h3>
          <p>${post.excerpt}</p>
          <div class="blog-meta">
            <span>${post.readTime}</span>
            <span>${post.date}</span>
          </div>
        </div>
      </a>
    </article>
  `;

  const renderFeatured = () => {
    const featured = posts[0];
    featuredEl.innerHTML = `
      <div class="featured-cover" style="background:${featured.gradient}">Featured</div>
      <div class="featured-content">
        <span class="cat">${featured.category}</span>
        <h2>${featured.title}</h2>
        <p>${featured.excerpt}</p>
        <div class="featured-meta">
          <span>${featured.author}</span>
          <span>${featured.readTime}</span>
          <span>${featured.date}</span>
        </div>
        <a class="read-link" href="./blog-detail.html?post=${featured.slug}">Read Article <i class="fa-solid fa-arrow-right"></i></a>
      </div>
    `;
  };

  const renderFilters = () => {
    filtersEl.innerHTML = categories
      .map(
        (category) =>
          `<button class="filter-btn ${category === activeCategory ? "active" : ""}" data-category="${category}">${category}</button>`
      )
      .join("");

    filtersEl.querySelectorAll(".filter-btn").forEach((button) => {
      button.addEventListener("click", () => {
        activeCategory = button.getAttribute("data-category") || "All Posts";
        visibleCount = 6;
        renderFilters();
        renderGrid();
      });
    });
  };

  const renderGrid = () => {
    const filtered =
      activeCategory === "All Posts"
        ? posts
        : posts.filter((post) => post.category === activeCategory);

    const visiblePosts = filtered.slice(0, visibleCount);
    gridEl.innerHTML = visiblePosts.map(cardHtml).join("");

    if (!loadMoreBtn) return;
    if (visibleCount >= filtered.length) {
      loadMoreBtn.style.display = "none";
    } else {
      loadMoreBtn.style.display = "inline-flex";
    }
  };

  renderFeatured();
  renderFilters();
  renderGrid();

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", () => {
      visibleCount += 3;
      renderGrid();
    });
  }

  const newsletterForm = document.getElementById("newsletterForm");
  const newsletterNote = document.getElementById("newsletterNote");
  if (newsletterForm && newsletterNote) {
    newsletterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      newsletterNote.textContent = "Thanks, you are subscribed to the updates.";
      newsletterForm.reset();
    });
  }
});
