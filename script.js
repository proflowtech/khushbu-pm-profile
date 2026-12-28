// Theme Toggle (light/dark with localStorage persistence)
(function () {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const saved = localStorage.getItem("khushbu-theme");
  if (saved === "dark" || saved === "light") {
    root.setAttribute("data-theme", saved);
  } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    root.setAttribute("data-theme", "dark");
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("khushbu-theme", next);
    });
  }
})();

// Scroll Reveal Observer
(function () {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in-view"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
  );

  items.forEach((el) => observer.observe(el));
})();

// Detail Modal Content (My Story)
const CASE_DETAILS = {
  story: {
    eyebrow: "MY STORY",
    title: "From process analysis & QA rigor to Technical PM",
    meta: "9+ Years · Financial Services · US Healthcare",
    body: `
      <p>I started in process analysis at TCS, then led business analysis at Lantern Techlabs and built client portfolio tools at Subhagi Investment.</p>
      <p>At IntegriChain, I worked on US healthcare compliance and later led QA teams. That taught me how software fails when accuracy matters.</p>
      <p>I moved into product in 2025 with Redpluto Analytics, completed IIT Delhi&rsquo;s executive programme, and joined Tata Capital as a Tech Product Manager in January 2026.</p>
    `,
    tags: ["Tata Capital", "IntegriChain", "Redpluto Analytics", "IIT Delhi", "TCS"],
  },
};

(function () {
  const modal = document.getElementById("detail-modal");
  const closeBtn = document.getElementById("modal-close");
  const eyebrow = document.getElementById("modal-eyebrow");
  const title = document.getElementById("modal-title");
  const meta = document.getElementById("modal-meta");
  const body = document.getElementById("modal-body");
  const tags = document.getElementById("modal-tags");

  function openModal(key) {
    const data = CASE_DETAILS[key];
    if (!data || !modal) return;
    eyebrow.textContent = data.eyebrow;
    title.textContent = data.title;
    meta.textContent = data.meta;
    body.innerHTML = data.body;
    tags.innerHTML = data.tags.map((t) => `<span class="tool-tag">${t}</span>`).join("");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  const storyBtn = document.getElementById("open-story-btn");
  if (storyBtn) {
    storyBtn.addEventListener("click", () => openModal("story"));
  }

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("open")) {
      closeModal();
    }
  });
})();

// Copy Email with Toast Notification
(function () {
  const copyBtn = document.getElementById("copy-email-btn");
  const toast = document.getElementById("toast");
  const email = "khushbupathak2807@gmail.com";
  let timer;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(email);
        showToast("Email copied to clipboard");
      } catch {
        showToast(email);
      }
    });
  }
})();

// Active Navigation Link Highlight on Scroll
(function () {
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!sections.length) return;

  window.addEventListener(
    "scroll",
    () => {
      const scrollPos = window.scrollY + 160;
      const atBottom =
        window.innerHeight + Math.round(window.scrollY) >=
        document.documentElement.scrollHeight - 40;
      let currentId = "";
      if (atBottom && sections.length) {
        currentId = `#${sections[sections.length - 1].id}`;
      } else {
        for (const sec of sections) {
          if (sec.offsetTop <= scrollPos) {
            currentId = `#${sec.id}`;
          }
        }
      }
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === currentId);
      });
    },
    { passive: true }
  );
})();
