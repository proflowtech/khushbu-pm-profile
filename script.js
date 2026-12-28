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

// Detail Modal Content (grounded in Khushbu Pathak's resume)
const CASE_DETAILS = {
  story: {
    eyebrow: "MY STORY",
    title: "From business processes & quality rigor to AI Product Management",
    meta: "9+ Years · FinTech · HealthTech · Enterprise Software",
    body: `
      <p>My career started in understanding how complex enterprises actually run — identifying process inefficiencies at TCS, managing multi-stakeholder analysis teams at Lantern Techlabs, and building client portfolio workflows at Subhagi Investment.</p>
      <p>At IntegriChain, I deepened my foundation in regulated US healthcare and pharmaceutical software: leading compliance assessments, automating manual workflows, and later mentoring QA teams delivering high-reliability releases.</p>
      <p>After completing the <strong>Executive Programme in Technology Product Management at IIT Delhi (Jan 2026)</strong>, I transitioned fully into product leadership — now serving as a Tech Product Manager at Tata Capital, with a dedicated focus on <strong>AI-enabled products and intelligent enterprise automation</strong>.</p>
    `,
    tags: ["Product Strategy", "FinTech", "HealthTech", "IIT Delhi Tech PM", "AI Automation"],
  },
  "tata-capital": {
    eyebrow: "SELECTED IMPACT · FINTECH",
    title: "Tata Capital — Tech Product Manager",
    meta: "Jan 2026 – Present · Through Ethos HR Management",
    body: `
      <p>Driving cross-functional delivery for technology initiatives across business, engineering, and QA teams in a fast-moving financial services environment.</p>
      <ul>
        <li>Partner closely with stakeholders to align product roadmaps and technical initiatives with core business goals.</li>
        <li>Translate complex business requirements into crisp, actionable epics and user stories.</li>
        <li>Support backlog prioritization, sprint execution, and continuous improvement using data insights and user research.</li>
      </ul>
    `,
    tags: ["Agile & Scrum", "Epics & User Stories", "Prioritization", "Data Insights", "FinTech"],
  },
  integrichain: {
    eyebrow: "SELECTED IMPACT · HEALTHTECH",
    title: "IntegriChain — QA Leadership & Compliance Analytics",
    meta: "Jun 2022 – Apr 2025 · US Pharmaceutical & Healthcare Clients",
    body: `
      <p>Progressed from Consultant – Compliance & Analytics to Senior Software Quality Engineer, owning both regulatory workflow precision and software quality.</p>
      <ul>
        <li>Led compliance assessments for state healthcare reporting and validated manufacturer reports for accuracy.</li>
        <li>Analyzed pricing strategies and drove automation of manual workflows to improve operational efficiency.</li>
        <li>Mentored QA teams across functional, regression, usability, and performance testing while managing defect resolution in Jira.</li>
        <li>Served as DEI Council Member and POSH Internal Committee Member.</li>
      </ul>
    `,
    tags: ["Compliance Reporting", "Workflow Automation", "QA Leadership", "Jira", "US Pharma"],
  },
  "ai-lab": {
    eyebrow: "DEVELOPMENT FOCUS · AI PM",
    title: "Enterprise AI Product & Automation Framework",
    meta: "Generative AI · LLMs · RAG · Agents · Human-in-the-Loop",
    body: `
      <p>Applying structured product discovery and quality-engineering rigor to the emerging AI stack — focusing on reliability, measurability, and practical ROI over hype.</p>
      <ul>
        <li><strong>Use-Case Discovery:</strong> Identifying high-value repetitive workflows where AI genuinely reduces friction.</li>
        <li><strong>System Design:</strong> Mapping end-to-end pipelines from user query and RAG retrieval to LLM synthesis and automated action.</li>
        <li><strong>Evaluation &amp; Governance:</strong> Defining model evaluation checks, prompt reliability, and responsible human-in-the-loop review gates.</li>
      </ul>
    `,
    tags: ["ChatGPT", "Claude", "Google Gemini", "Microsoft Copilot", "Perplexity", "n8n"],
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

  document.querySelectorAll(".showcase-trigger").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.getAttribute("data-case")));
  });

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
