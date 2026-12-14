/* Reads the data from content.js and injects it into the shells in
   index.html. Add content by editing content.js only. */

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function link(text, href, className) {
  const a = el("a", className, text);
  a.href = href;
  if (/^https?:/.test(href) || href.endsWith(".pdf")) {
    a.target = "_blank";
    a.rel = "noopener";
  }
  return a;
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function renderHero() {
  document.getElementById("hero-name").textContent = HERO.name;
  document.getElementById("hero-role").textContent = HERO.role;
  document.getElementById("hero-thesis").textContent = HERO.thesis;

  const stats = document.getElementById("hero-stats");
  HERO.stats.forEach(({ value, label }) => {
    const item = el("div", "stat");
    item.appendChild(el("dt", null, value));
    item.appendChild(el("dd", null, label));
    stats.appendChild(item);
  });

  document.getElementById("hero-email").href = `mailto:${LINKS.email}`;
  document.getElementById("hero-linkedin").href = LINKS.linkedin;
}

function typePrompt() {
  const target = document.getElementById("typed");
  const text = target.dataset.text;
  if (reducedMotion) {
    target.textContent = text;
    return;
  }
  let i = 0;
  const tick = () => {
    target.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(tick, 90);
  };
  setTimeout(tick, 400);
}

function renderWork() {
  const list = document.getElementById("work-list");
  WORK.forEach(({ key, text }) => {
    const li = el("li");
    li.appendChild(el("span", "work-key", key));
    li.appendChild(el("span", "work-text", text));
    list.appendChild(li);
  });
}

function renderProjects() {
  const wrap = document.getElementById("projects");
  PROJECTS.forEach((p) => {
    const card = el("article", "project");

    if (p.image) {
      const frame = el("div", "project-frame");
      const img = el("img");
      img.src = p.image;
      img.alt = p.imageAlt || "";
      img.loading = "lazy";
      frame.appendChild(img);
      card.appendChild(frame);
    }

    const body = el("div", "project-body");
    body.appendChild(el("h3", null, p.name));
    body.appendChild(el("p", "project-summary", p.summary));
    body.appendChild(el("p", "project-outcome", p.outcome));

    const meta = el("div", "project-meta");
    meta.appendChild(el("span", "stack", p.stack.join(" / ")));
    const links = el("span", "project-links");
    if (p.liveUrl) links.appendChild(link("live ↗", p.liveUrl));
    if (p.repoUrl) links.appendChild(link("code ↗", p.repoUrl));
    meta.appendChild(links);
    body.appendChild(meta);

    if (p.accessNote) body.appendChild(el("p", "access-note", p.accessNote));

    card.appendChild(body);
    wrap.appendChild(card);
  });
}

function renderWriting() {
  const list = document.getElementById("writing-list");
  WRITING.forEach((post) => {
    const li = el("li");
    li.appendChild(link(post.title, post.url));
    list.appendChild(li);
  });
}

function renderTimeline() {
  const list = document.getElementById("timeline");
  TIMELINE.forEach(({ years, title, text }) => {
    const li = el("li");
    li.appendChild(el("span", "years", years));
    const body = el("div");
    body.appendChild(el("strong", null, title));
    body.appendChild(el("p", null, text));
    li.appendChild(body);
    list.appendChild(li);
  });
  document.getElementById("languages").textContent = `// speaks ${LANGUAGES}`;
}

function renderLinks() {
  ["nav-resume", "footer-resume"].forEach((id) => {
    document.getElementById(id).href = LINKS.resume;
  });
  const email = document.getElementById("footer-email");
  email.href = `mailto:${LINKS.email}`;
  email.textContent = LINKS.email;
  document.getElementById("footer-linkedin").href = LINKS.linkedin;
}

function revealOnScroll() {
  const nodes = document.querySelectorAll(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    nodes.forEach((n) => n.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  nodes.forEach((n) => io.observe(n));
}

renderHero();
typePrompt();
renderWork();
renderProjects();
renderWriting();
renderTimeline();
renderLinks();
revealOnScroll();
