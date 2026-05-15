document.addEventListener("DOMContentLoaded", () => {
  const services = [
    {
      icon: "pen-tool",
      title: "Logo & Brand Identity",
      desc: "Distinctive, memorable logos and complete brand identity systems that communicate your values at a glance.",
      features: ["Logo design (all formats)", "Brand style guide", "Color palette & typography", "Business card & letterhead"],
      topGradient: "linear-gradient(90deg,#f43f5e,#db2777)",
      iconBg: "icon-bg-rose",
      iconColor: "icon-color-rose"
    },
    {
      icon: "palette",
      title: "Digital Illustration",
      desc: "Custom hand-crafted illustrations — character design, scene illustrations, icons, and infographic artwork.",
      features: ["Character design", "Scene & environment art", "Custom icon sets", "Infographic illustrations"],
      topGradient: "linear-gradient(90deg,#fbbf24,#f97316)",
      iconBg: "icon-bg-amber",
      iconColor: "icon-color-amber"
    },
    {
      icon: "share-2",
      title: "Social Media Graphics",
      desc: "Eye-catching, on-brand content for LinkedIn, Instagram, Facebook and more — templates and one-off campaign sets.",
      features: ["Post & story templates", "Campaign visual sets", "Profile & banner design", "Animated posts (GIF/MP4)"],
      topGradient: "linear-gradient(90deg,#38bdf8,#3b82f6)",
      iconBg: "icon-bg-sky",
      iconColor: "icon-color-sky"
    },
    {
      icon: "printer",
      title: "Print & Marketing Design",
      desc: "Professional print-ready designs for brochures, flyers, banners, posters, merchandise, and event collateral.",
      features: ["Brochures & flyers", "Roll-up banners & posters", "Packaging & merchandise", "Annual reports"],
      topGradient: "linear-gradient(90deg,#84cc16,#22c55e)",
      iconBg: "icon-bg-lime",
      iconColor: "icon-color-lime"
    },
    {
      icon: "brush",
      title: "Presentation Design",
      desc: "Compelling PowerPoint and Google Slides decks that tell your story with visual clarity and professional polish.",
      features: ["PowerPoint & Google Slides", "Pitch deck design", "Training slide templates", "Data visualization slides"],
      topGradient: "linear-gradient(90deg,#e879f9,#a855f7)",
      iconBg: "icon-bg-fuchsia",
      iconColor: "icon-color-fuchsia"
    },
    {
      icon: "wand",
      title: "Motion Graphics & Animation",
      desc: "Animated logos, intro sequences, explainer animations, and kinetic typography that make your brand come alive.",
      features: ["Logo animation", "Intro/outro sequences", "Animated explainers", "Kinetic typography"],
      topGradient: "linear-gradient(90deg,#f87171,#f43f5e)",
      iconBg: "icon-bg-red",
      iconColor: "icon-color-red"
    },
    {
      icon: "image",
      title: "UI/UX & Web Graphics",
      desc: "Visually stunning web and app design assets — landing page mockups, icon libraries, and branded UI components.",
      features: ["Landing page design", "App screen design", "Icon & asset libraries", "Brand UI kit"],
      topGradient: "linear-gradient(90deg,#22d3ee,#14b8a6)",
      iconBg: "icon-bg-cyan",
      iconColor: "icon-color-cyan"
    },
    {
      icon: "megaphone",
      title: "Marketing Collateral",
      desc: "Cohesive marketing asset packages for campaigns — digital ads, email headers, thumbnails, and beyond.",
      features: ["Digital ad banners", "Email newsletter templates", "YouTube thumbnails", "Course cover art"],
      topGradient: "linear-gradient(90deg,#f97316,#f87171)",
      iconBg: "icon-bg-orange",
      iconColor: "icon-color-orange"
    },
    {
      icon: "file-badge",
      title: "eLearning Visual Design",
      desc: "Custom character avatars, scene backgrounds, interactive graphic templates and UI assets specifically for eLearning.",
      features: ["Character & avatar design", "Course background scenes", "Graphic interaction templates", "Slide visual redesign"],
      topGradient: "linear-gradient(90deg,#a78bfa,#6366f1)",
      iconBg: "icon-bg-violet",
      iconColor: "icon-color-violet"
    }
  ];

  const portfolio = [
    { title: "Brand Identity — EduSpark", category: "Branding", gradient: "linear-gradient(130deg,#c084fc,#f472b6)" },
    { title: "Motion Logo — TechCorp", category: "Animation", gradient: "linear-gradient(130deg,#f472b6,#fb923c)" },
    { title: "Social Campaign — RetailPlus", category: "Social Media", gradient: "linear-gradient(130deg,#2dd4bf,#22d3ee)" },
    { title: "Print Collateral — Nexus", category: "Print Design", gradient: "linear-gradient(130deg,#fdba74,#f59e0b)" },
    { title: "Course Visual Kit — FinancePro", category: "eLearning Design", gradient: "linear-gradient(130deg,#a78bfa,#818cf8)" },
    { title: "Infographic Series — GlobalCorp", category: "Illustration", gradient: "linear-gradient(130deg,#fb7185,#ec4899)" }
  ];

  const clients = [
    { name: "TechCorp", initials: "TC", gradient: "linear-gradient(130deg,#a78bfa,#7c3aed)" },
    { name: "InnovateEd", initials: "IE", gradient: "linear-gradient(130deg,#f472b6,#fb7185)" },
    { name: "Nexus Global", initials: "NG", gradient: "linear-gradient(130deg,#fb923c,#f59e0b)" },
    { name: "FinancePro", initials: "FP", gradient: "linear-gradient(130deg,#2dd4bf,#10b981)" },
    { name: "EduSpark", initials: "ES", gradient: "linear-gradient(130deg,#818cf8,#8b5cf6)" },
    { name: "RetailPlus", initials: "RP", gradient: "linear-gradient(130deg,#38bdf8,#3b82f6)" },
    { name: "GlobalCorp", initials: "GC", gradient: "linear-gradient(130deg,#fb7185,#ec4899)" },
    { name: "ScaleTech", initials: "ST", gradient: "linear-gradient(130deg,#4ade80,#22c55e)" }
  ];

  const testimonials = [
    {
      quote: "The brand identity they built for us is absolutely stunning. Every element communicates exactly what we stand for.",
      author: "Priya Mehta",
      role: "CEO, EduSpark"
    },
    {
      quote: "Our social media engagement tripled after their redesign. Sharp, modern, and instantly recognizable.",
      author: "Marcus Chen",
      role: "Founder, InnovateEd"
    },
    {
      quote: "The motion logo animation quality feels like top-tier studio work. Fast turnaround and excellent polish.",
      author: "David Kimani",
      role: "Head of Marketing, TechCorp"
    }
  ];

  const serviceEl = document.getElementById("cornerServicesGrid");
  const portfolioEl = document.getElementById("portfolioGrid");
  const clientsEl = document.getElementById("clientsGrid");
  const testimonialEl = document.getElementById("cornerTestimonials");

  const iconMap = {
    "pen-tool": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="m12 19 7-7 2 2-7 7-4 1 1-4Z"/><path d="M15 8 7 16"/><path d="m2 22 7-7"/></svg>',
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 22a10 10 0 1 1 10-10c0 1.7-1.3 3-3 3h-2a2 2 0 0 0-2 2 5 5 0 0 1-5 5Z"/><circle cx="7.5" cy="10.5" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16.5" cy="10.5" r="1"/></svg>',
    "share-2": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.7 6.8-3.4M8.6 13.3l6.8 3.4"/></svg>',
    printer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M6 9V3h12v6"/><path d="M6 18h12v3H6z"/><rect x="3" y="9" width="18" height="9" rx="2"/><path d="M17 13h.01"/></svg>',
    brush: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M9 11 3 17a4 4 0 0 0 0 6"/><path d="m15 5 4 4"/><path d="M11 9 19 1l4 4-8 8"/><path d="M7 19c1 1 3 1 4 0"/></svg>',
    wand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="m7 21 10-10"/><path d="m3 3 2 2M19 5l2-2M5 19l-2 2M12 3v3M21 12h-3M3 12H0"/></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 15-5-5L5 20"/></svg>',
    megaphone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 11v2a1 1 0 0 0 1 1h2l5 5V5L6 10H4a1 1 0 0 0-1 1Z"/><path d="M14 8a6 6 0 0 1 0 8"/><path d="M17 5a10 10 0 0 1 0 14"/></svg>',
    "file-badge": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><circle cx="12" cy="15" r="2.5"/><path d="m12 17.5 1 .9 1.4-.5.4-1.5 1.1-1.1-.4-1.5-1.4-.5-1-.8-1 .8-1.4.5-.4 1.5-1.1 1.1.4 1.5 1.4.5Z"/></svg>'
  };
  const checkIcon =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.2 2.2 4.8-4.8"/></svg>';

  if (serviceEl) {
    serviceEl.innerHTML = services
      .map(
        (service) => `
          <article class="corner-service-card">
            <div class="corner-service-top" style="background:${service.topGradient}"></div>
            <span class="corner-icon-wrap ${service.iconBg}">
              <span class="corner-icon-svg ${service.iconColor}" aria-hidden="true">${iconMap[service.icon] || iconMap["pen-tool"]}</span>
            </span>
            <h3>${service.title}</h3>
            <p>${service.desc}</p>
            <ul>${service.features
              .map(
                (feature) =>
                  `<li><span class="corner-check ${service.iconColor}" aria-hidden="true">${checkIcon}</span>${feature}</li>`
              )
              .join("")}</ul>
          </article>
        `
      )
      .join("");
  }

  if (portfolioEl) {
    portfolioEl.innerHTML = portfolio
      .map(
        (item) => `
          <article class="portfolio-card">
            <div class="portfolio-thumb" style="background:${item.gradient}"></div>
            <p>${item.category}</p>
            <h3>${item.title}</h3>
          </article>
        `
      )
      .join("");
  }

  if (clientsEl) {
    clientsEl.innerHTML = clients
      .map(
        (client) => `
          <article class="client-card">
            <span class="client-badge" style="background:${client.gradient}">${client.initials}</span>
            <h3 class="client-name">${client.name}</h3>
          </article>
        `
      )
      .join("");
  }

  if (testimonialEl) {
    testimonialEl.innerHTML = testimonials
      .map(
        (testimonial) => `
          <article class="corner-testimonial-card">
            <p class="stars">★★★★★</p>
            <blockquote>"${testimonial.quote}"</blockquote>
            <h4>${testimonial.author}</h4>
            <p>${testimonial.role}</p>
          </article>
        `
      )
      .join("");
  }
});
