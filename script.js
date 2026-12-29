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

// Detail Modal Content (My Story + 5 Case Studies)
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
  patrata: {
    eyebrow: "CASE STUDY 01 · LENDING",
    title: "Patrata: loan eligibility in ~90 seconds",
    meta: "Lending Operations · Digital Loan Eligibility & Soft Scrubbing",
    body: `
      <ul>
        <li><strong>Problem:</strong> Eligibility checks relied on manual customer data validation and verification, slowing down loan screening and decisioning.</li>
        <li><strong>My role:</strong> Managed development of the automated customer soft-scrubbing and eligibility assessment platform across lending criteria evaluation.</li>
        <li><strong>Key decision:</strong> Consolidated profile validation and rule-based screening into an automated workflow to reduce manual verification and operational turnaround time.</li>
        <li><strong>Result:</strong> Enabled end-to-end customer eligibility assessment within approximately 90 seconds through automated workflows.</li>
      </ul>
    `,
    tags: ["Lending", "Soft Scrubbing", "~90s TAT", "Automation"],
  },
  ecl: {
    eyebrow: "CASE STUDY 02 · FINANCIAL SERVICES",
    title: "Expected Credit Loss System",
    meta: "Financial Services · Credit Risk Computation & Reporting",
    body: `
      <ul>
        <li><strong>Problem:</strong> Credit loss estimation depended on manual calculations and spreadsheet-based processes.</li>
        <li><strong>My role:</strong> Managed development of the automated ECL platform, integrating historical and forward-looking risk parameters including TTC PD, PIT PD, WIRR, and LGD.</li>
        <li><strong>Result:</strong> Replaced manual spreadsheet dependency with centralized, automated credit risk computation and reporting.</li>
      </ul>
    `,
    tags: ["Credit Risk", "TTC PD", "PIT PD", "WIRR", "LGD"],
  },
  partnership: {
    eyebrow: "CASE STUDY 03 · CO-LENDING",
    title: "Partnership 360",
    meta: "Co-Lending · Partner Lifecycle Management Platform",
    body: `
      <ul>
        <li><strong>Problem:</strong> Lending and co-lending operations required manual intervention across partner onboarding, transactions, and reconciliation.</li>
        <li><strong>My role:</strong> Conceptualized and managed the end-to-end platform covering partner onboarding, configuration, digital lifecycle management, reconciliation, and settlement.</li>
        <li><strong>Result:</strong> Built a centralized, system-driven ecosystem that streamlined operations through end-to-end workflow automation.</li>
      </ul>
    `,
    tags: ["Co-Lending", "Onboarding", "Reconciliation", "Settlement"],
  },
  opd: {
    eyebrow: "CASE STUDY 04 · HEALTHCARE / EHR",
    title: "OPD Management System",
    meta: "Healthcare / EHR · Outpatient Clinic Operations",
    body: `
      <ul>
        <li><strong>Problem:</strong> OPD clinics managed patient registration, appointment scheduling, prescriptions, and records with manual administrative recordkeeping.</li>
        <li><strong>My role:</strong> Developed and managed an integrated solution covering patient registration, digital medical history, appointments, prescriptions, and diagnostic records.</li>
        <li><strong>Result:</strong> Digitized day-to-day OPD operations into a centralized platform for doctors to manage patient journeys and clinical records efficiently.</li>
      </ul>
    `,
    tags: ["Healthcare", "EHR", "Appointments", "Digital Records"],
  },
  rpa: {
    eyebrow: "CASE STUDY 05 · PROCESS AUTOMATION",
    title: "RPA initiatives",
    meta: "Enterprise Operations · Business Process Automation",
    body: `
      <p>Managed and delivered multiple robotic process automation initiatives to eliminate repetitive, rule-based manual workflows across business and operational functions.</p>
      <ul>
        <li>Identified repetitive, rule-based business processes suitable for automation.</li>
        <li>Automated data processing and validation to reduce human intervention.</li>
        <li>Improved operational efficiency, accuracy, and processing turnaround time.</li>
      </ul>
    `,
    tags: ["RPA", "Process Automation", "Data Validation", "Operations"],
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

  document.querySelectorAll(".case-trigger").forEach((card) => {
    card.addEventListener("click", () => openModal(card.getAttribute("data-case")));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(card.getAttribute("data-case"));
      }
    });
  });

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
