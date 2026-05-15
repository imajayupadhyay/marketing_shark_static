document.addEventListener("DOMContentLoaded", () => {
  const posts = window.BLOG_POSTS || [];
  if (!posts.length) return;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("post");
  const post = posts.find((item) => item.slug === slug) || posts[0];

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  setText("detailCategory", post.category);
  setText("detailTitle", post.title);
  setText("detailAuthor", post.author);
  setText("detailReadTime", post.readTime);
  setText("detailDate", post.date);
  setText("detailIntro", post.excerpt);
  setText("detailQuote", post.quote);
  setText("detailClosing", post.closing);

  const detailCover = document.getElementById("detailCover");
  if (detailCover) detailCover.style.background = post.gradient;

  const pointsEl = document.getElementById("detailPoints");
  if (pointsEl) {
    pointsEl.innerHTML = post.points.map((point) => `<li>${point}</li>`).join("");
  }

  const stepsEl = document.getElementById("detailSteps");
  if (stepsEl) {
    stepsEl.innerHTML = post.steps.map((step) => `<li>${step}</li>`).join("");
  }

  const relatedEl = document.getElementById("relatedPosts");
  if (relatedEl) {
    relatedEl.innerHTML = posts
      .filter((item) => item.slug !== post.slug)
      .slice(0, 4)
      .map(
        (item) => `
          <a class="related-post" href="./blog-detail.html?post=${item.slug}">
            <p>${item.category}</p>
            <h4>${item.title}</h4>
          </a>
        `
      )
      .join("");
  }

  document.title = `${post.title} | Sark G Creation`;
});
