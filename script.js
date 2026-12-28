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
  "proj-opd": {
    eyebrow: "PROJECT 01 · HEALTHCARE / EHR",
    title: "OPD Management System",
    meta: "Digitizing outpatient clinical operations & patient journeys",
    body: `
      <p>Developed and managed an integrated healthcare management solution designed specifically for OPD doctors and clinics to streamline day-to-day clinical operations.</p>
      <ul>
        <li>Patient registration and digital medical history management.</li>
        <li>Doctor appointment scheduling and management.</li>
        <li>Centralized patient records and consultation history.</li>
        <li>Management of medical reports, prescriptions, and diagnostic records.</li>
        <li>Digital storage and retrieval of patient information.</li>
        <li>Streamlined OPD workflows to reduce administrative workload and manual recordkeeping.</li>
      </ul>
      <p><strong>Product Objective:</strong> Digitize OPD operations and provide doctors with a centralized platform to manage patient journeys, clinical records, and appointments efficiently.</p>
    `,
    tags: ["Healthcare", "EHR", "Clinical Workflows", "Appointment Scheduling", "Digital Records"],
  },
  "proj-ecl": {
    eyebrow: "PROJECT 02 · FINANCIAL SERVICES",
    title: "ECL — Expected Credit Loss Management System",
    meta: "Automated credit risk computation & loss estimation",
    body: `
      <p>Managed the development of an automated Expected Credit Loss (ECL) calculation and estimation platform for financial services.</p>
      <ul>
        <li>Automated Expected Credit Loss calculations based on historical and forward-looking credit risk data.</li>
        <li>Implementation of credit risk assessment methodologies.</li>
        <li>Integration of key risk parameters, including <strong>TTC PD</strong>, <strong>PIT PD</strong>, <strong>WIRR</strong>, and <strong>LGD</strong>.</li>
        <li>Automated calculations and estimation of potential credit losses.</li>
        <li>Reduced dependency on manual calculations and spreadsheet-based processes.</li>
        <li>Centralized credit risk computation and reporting.</li>
      </ul>
      <p><strong>Product Objective:</strong> Automate complex credit risk calculations, improve accuracy, and enable financial institutions to estimate potential credit losses using historical and projected risk parameters.</p>
    `,
    tags: ["Credit Risk", "TTC PD", "PIT PD", "WIRR", "LGD", "Financial Services"],
  },
  "proj-partnership": {
    eyebrow: "PROJECT 03 · CO-LENDING PLATFORM",
    title: "Partnership 360 — Co-Lending & Partner Management",
    meta: "Centralized partner lifecycle from onboarding to settlement",
    body: `
      <p>Conceptualized and managed an end-to-end partnership management platform for lending and co-lending business operations.</p>
      <ul>
        <li>End-to-end partner onboarding and configuration.</li>
        <li>Digital partner lifecycle management.</li>
        <li>Integration of lending and co-lending operational workflows.</li>
        <li>Automated reconciliation and settlement processes.</li>
        <li>Management of partner transactions and operational activities.</li>
        <li>Workflow automation across the partnership ecosystem.</li>
        <li>Reduced manual intervention through system-driven processes.</li>
      </ul>
      <p><strong>Product Objective:</strong> Build a centralized ecosystem to manage the complete partner lifecycle, from onboarding to reconciliation, while enabling seamless operations through end-to-end automation.</p>
    `,
    tags: ["Co-Lending", "Partner Onboarding", "Reconciliation", "Settlement", "Automation"],
  },
  "proj-patrata": {
    eyebrow: "PROJECT 04 · LENDING AUTOMATION",
    title: "Patrata — Digital Loan Eligibility & Soft Scrubbing",
    meta: "Key Achievement: End-to-end assessment in ~90 seconds",
    body: `
      <p>Managed the development of an automated customer eligibility assessment and soft-scrubbing solution for lending operations.</p>
      <ul>
        <li>Automated customer soft-scrubbing and eligibility assessment.</li>
        <li>Customer data validation and verification.</li>
        <li>Evaluation of customer profiles against predefined loan eligibility criteria.</li>
        <li>Automated processing of customer information.</li>
        <li>Generation of eligibility results to support lending decisions.</li>
        <li>Reduced manual verification and operational turnaround time.</li>
      </ul>
      <p><strong>Product Objective:</strong> Accelerate customer screening and eligibility assessment while improving operational efficiency and reducing turnaround time for loan processing.</p>
    `,
    tags: ["FinTech", "Soft Scrubbing", "Loan Eligibility", "~90s TAT", "Workflow Automation"],
  },
  "proj-rpa": {
    eyebrow: "PROJECT 05 · PROCESS AUTOMATION",
    title: "Robotic Process Automation (RPA) Initiatives",
    meta: "Transforming repetitive manual processes into scalable workflows",
    body: `
      <p>Managed and delivered multiple robotic process automation initiatives to eliminate repetitive manual activities across business and operational functions.</p>
      <ul>
        <li>Identification of repetitive and rule-based business processes.</li>
        <li>Automation of manual operational workflows.</li>
        <li>Implementation of automated data processing and validation.</li>
        <li>Reduction of human intervention in routine business activities.</li>
        <li>Improved operational efficiency, accuracy, and processing turnaround time.</li>
        <li>Streamlining of business processes through automation.</li>
      </ul>
      <p><strong>Product Objective:</strong> Drive operational excellence by transforming manual business processes into automated, scalable, and efficient workflows.</p>
    `,
    tags: ["RPA", "Process Automation", "Data Validation", "Operational Efficiency", "Enterprise"],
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
