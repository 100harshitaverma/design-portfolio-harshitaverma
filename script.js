const RECIPIENT_EMAIL = "100harshitaverma@gmail.com";
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;

/* =========================================
   PROJECT DATA (from Figma PROJECTS 39:6)
   ========================================= */
const PROJECTS = {
  frietsync: {
    id: "frietsync",
    number: "PROJECT / 01",
    type: "UI/UX DESIGN",
    name: "Frietsync",
    description:
      "A project management and issue tracking website that brings tasks, teams and communication together in one workspace.",
    thumb: "assets/images/frietsync-card-thumb.png",
    embedUrl: "https://www.behance.net/embed/project/257837741?ilo0=1",
    behanceUrl: "https://www.behance.net/gallery/257837741/Frietsync-UIUX-case-study",
    role: "End-to-end UI/UX Design, Workspace Architecture & Design System",
    tools: ["Figma", "UI Design", "UX Design", "Prototyping"],
    rotation: { x: -16, y: -22 },
  },
  quorum: {
    id: "quorum",
    number: "PROJECT / 03",
    type: "PRODUCT DESIGN / UI/UX",
    name: "Quorum",
    description:
      "A team collaboration app designed to streamline communication, coordination and teamwork.",
    thumb: "assets/images/quorum-card-thumb.png",
    role: "Product Design, Visual Identity & Real-time Collaboration Flows",
    tools: ["Figma", "FigJam", "Interaction Design", "Brand Identity"],
    rotation: { x: -16, y: -112 },
  },
  pigpen: {
    id: "pigpen",
    number: "PROJECT / 02",
    type: "CREATIVE TECHNOLOGY / GAME DESIGN",
    name: "Pigpen",
    description:
      "An ongoing PS1-inspired psychological horror game project exploring atmospheric environments, visual storytelling, and retro-inspired design.",
    thumb: "assets/images/pigpen-card-thumb.png",
    role: "3D Environment Design, Low-Poly Modeling, Lighting & Visual Direction",
    tools: ["Blender", "3D Design", "Visual Storytelling", "Photoshop"],
  },
  experiments: {
    id: "experiments",
    number: "PROJECT / 04",
    type: "CREATIVE / VISUAL DESIGN",
    name: "Creative & Visual Experiments",
    description:
      "A collection of experimental visual explorations across graphic design, photography, 3D modelling, and visual storytelling.",
    thumb: "assets/images/skills/creative-3d.jpg",
    role: "Graphic Design, Architectural Photography, 3D Studies & Visual Research",
    tools: ["Blender", "Typography", "Photography", "Digital Art"],
  },
};

let activeProjectId = "quorum";
let lastModalTrigger = null;

/* =========================================
   MOBILE NAVIGATION
   ========================================= */
const navToggle = document.getElementById("nav-toggle");
const mobileMenu = document.getElementById("mobile-menu");

function setMobileMenu(expanded) {
  if (!navToggle || !mobileMenu) return;
  navToggle.setAttribute("aria-expanded", String(expanded));
  mobileMenu.hidden = !expanded;
}

navToggle?.addEventListener("click", () => {
  const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
  setMobileMenu(!isExpanded);
});

document.querySelectorAll(".mobile-menu__link").forEach((link) => {
  link.addEventListener("click", () => setMobileMenu(false));
});

/* Active nav link on scroll */
const navLinks = document.querySelectorAll(".hero-figma__nav-link");
const sections = ["projects", "skills", "about", "contact"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

function updateActiveNav() {
  const scrollPos = window.scrollY + 140;
  let currentId = "projects";
  for (const sec of sections) {
    if (sec.offsetTop <= scrollPos) currentId = sec.id;
  }
  navLinks.forEach((link) => {
    const hrefId = link.getAttribute("href")?.slice(1);
    link.classList.toggle("is-active", hrefId === currentId);
  });
}

window.addEventListener("scroll", updateActiveNav, { passive: true });

/* Hero TV shortcuts that pre-select a project */
document.querySelectorAll("[data-select-project]").forEach((el) => {
  el.addEventListener("click", () => {
    const targetProject = el.getAttribute("data-select-project");
    if (targetProject) selectProject(targetProject, true);
  });
});

/* =========================================
   COPY EMAIL TOAST
   ========================================= */
const copyBtn = document.querySelector(".copy-email-btn");
const copyToast = document.querySelector(".copy-toast");
const emailText = document.querySelector(".email-diagram__text");
let toastTimer;

function showCopiedToast() {
  if (!copyToast) return;
  copyToast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    copyToast.hidden = true;
  }, 2000);
}

async function copyEmail(email) {
  if (!navigator.clipboard) return;
  try {
    await navigator.clipboard.writeText(email);
    showCopiedToast();
  } catch {
    // Clipboard access may be restricted in non-HTTPS contexts
  }
}

copyBtn?.addEventListener("click", () => {
  copyEmail(copyBtn.dataset.email || RECIPIENT_EMAIL);
});

emailText?.addEventListener("click", (event) => {
  if (event.target.closest("a")) return;
  copyEmail(RECIPIENT_EMAIL);
});

/* =========================================
   PROJECT FOLDER FILTERS & INTERACTION
   ========================================= */
const projectFilterBtns = document.querySelectorAll(".project-filter-btn");
const projectFolders = document.querySelectorAll(".proj-folder");

projectFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.projectFilter;
    projectFilterBtns.forEach((b) => {
      const selected = b === btn;
      b.classList.toggle("is-selected", selected);
      b.setAttribute("aria-pressed", String(selected));
    });
    projectFolders.forEach((folder) => {
      folder.hidden = filter !== "all" && folder.dataset.projectCat !== filter;
    });
  });
});

function selectProject(projectId) {
  if (PROJECTS[projectId]) activeProjectId = projectId;
}

projectFolders.forEach((folder) => {
  folder.querySelectorAll(".scrap-shot").forEach((shot) => {
    shot.style.cursor = "pointer";
    shot.addEventListener("click", () => {
      const id = folder.dataset.projectId;
      if (id === "frietsync") {
        window.location.href = "projects/frietsync.html";
        return;
      }
      if (id) openProjectModal(id, folder.querySelector(".proj-folder__arrow-btn"));
    });
  });
});

/* =========================================
   PROJECT DETAIL MODAL
   ========================================= */
const projectModal = document.getElementById("project-modal");
const closeProjectModalBtn = document.getElementById("close-project-modal");
const projectModalMeta = document.getElementById("project-modal-meta");
const projectModalTitle = document.getElementById("project-modal-title");
const projectModalMedia = document.getElementById("project-modal-media");
const projectModalDesc = document.getElementById("project-modal-desc");
const projectModalRole = document.getElementById("project-modal-role");
const projectModalTools = document.getElementById("project-modal-tools");
const projectModalBehance = document.getElementById("project-modal-behance");
const projectModalDiscussBtn = document.getElementById("project-modal-discuss");

function openProjectModal(projectId, triggerEl = null) {
  const project = PROJECTS[projectId];
  if (!project || !projectModal) return;
  activeProjectId = projectId;
  lastModalTrigger = triggerEl || document.getElementById("open-contact-modal");

  if (projectModalMeta) projectModalMeta.textContent = `${project.number} · ${project.type}`;
  if (projectModalTitle) projectModalTitle.textContent = project.name;
  if (projectModalMedia) {
    if (project.embedUrl) {
      projectModalMedia.classList.add("has-embed");
      projectModalMedia.innerHTML = `<iframe src="${project.embedUrl}" height="316" width="404" allowfullscreen loading="lazy" frameborder="0" allow="clipboard-write" referrerpolicy="strict-origin-when-cross-origin" title="${project.name} Behance case study"></iframe>`;
    } else {
      projectModalMedia.classList.remove("has-embed");
      projectModalMedia.innerHTML = `<img id="project-modal-img" src="${project.thumb}" alt="${project.name} preview" />`;
    }
  }
  if (projectModalBehance) {
    projectModalBehance.href = project.behanceUrl || "https://www.behance.net/100harshitaverma";
    projectModalBehance.textContent = "View more on Behance";
  }
  if (projectModalDesc) projectModalDesc.textContent = project.description;
  if (projectModalRole) projectModalRole.textContent = project.role;
  if (projectModalTools) {
    projectModalTools.innerHTML = project.tools
      .map((tool) => `<span class="tag">${tool}</span>`)
      .join("");
  }

  projectModal.hidden = false;
  document.body.style.overflow = "hidden";
  closeProjectModalBtn?.focus();
}

function closeProjectModal() {
  if (!projectModal || projectModal.hidden) return;
  projectModal.hidden = true;
  if (projectModalMedia) {
    projectModalMedia.classList.remove("has-embed");
    projectModalMedia.innerHTML = "";
  }
  document.body.style.overflow = "";
  lastModalTrigger?.focus();
}

closeProjectModalBtn?.addEventListener("click", closeProjectModal);
projectModal?.addEventListener("click", (event) => {
  if (event.target === projectModal) closeProjectModal();
});

projectModalDiscussBtn?.addEventListener("click", () => {
  const project = PROJECTS[activeProjectId];
  closeProjectModal();
  openModal(lastModalTrigger);
  if (subjectInput && project) {
    subjectInput.value = `Project Inquiry: ${project.name}`;
    updateMailtoFallback();
  }
});

/* =========================================
   SKILLS CATEGORY FILTER, EXPAND & HIGHLIGHTED WORK
   ========================================= */
const skillFilterBtns = document.querySelectorAll(".skill-filter-btn");
const skillFolders = document.querySelectorAll(".skill-folder");

skillFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    skillFilterBtns.forEach((b) => {
      const selected = b === btn;
      b.classList.toggle("is-selected", selected);
      b.setAttribute("aria-pressed", String(selected));
    });
    skillFolders.forEach((folder) => {
      folder.hidden = filter !== "all" && folder.dataset.category !== filter;
    });
  });
});

document.querySelectorAll(".skill-folder__cta").forEach((cta) => {
  cta.addEventListener("click", () => {
    const targetId = cta.getAttribute("aria-controls");
    const pillList = targetId ? document.getElementById(targetId) : null;
    if (!pillList) return;
    const expanded = cta.getAttribute("aria-expanded") === "true";
    cta.setAttribute("aria-expanded", String(!expanded));
    pillList.hidden = expanded;
    const label = cta.querySelector("span");
    if (label) label.textContent = expanded ? "VIEW SKILLS" : "HIDE SKILLS";
  });
});

document.querySelectorAll("[data-open-project]").forEach((cardBtn) => {
  cardBtn.addEventListener("click", () => {
    const projectId = cardBtn.getAttribute("data-open-project");
    if (!projectId) return;
    if (projectId === "frietsync") {
      window.location.href = "projects/frietsync.html";
      return;
    }
    selectProject(projectId, true);
    openProjectModal(projectId, cardBtn);
  });
});

/* =========================================
   CONTACT MODAL LOGIC
   ========================================= */
const openModalBtns = document.querySelectorAll(
  "#open-contact-modal, #open-contact-modal-hero, #open-contact-modal-tagline, #open-contact-modal-mobile"
);
const closeModalBtn = document.getElementById("close-contact-modal");
const modalBackdrop = document.getElementById("contact-modal");
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("contact-name");
const emailInput = document.getElementById("contact-email");
const subjectInput = document.getElementById("contact-subject");
const messageInput = document.getElementById("contact-message");
const submitBtn = document.getElementById("contact-submit");
const formStatus = document.getElementById("form-status");
const mailtoFallback = document.getElementById("mailto-fallback");

function setStatus(type, text) {
  if (!formStatus) return;
  formStatus.hidden = false;
  formStatus.textContent = text;
  formStatus.className = `form-status form-status--${type}`;
}

function clearStatus() {
  if (!formStatus) return;
  formStatus.hidden = true;
  formStatus.textContent = "";
  formStatus.className = "form-status";
}

function updateMailtoFallback() {
  if (!mailtoFallback) return;
  const subject = subjectInput?.value.trim() || "Got an idea!";
  const name = nameInput?.value.trim();
  const senderEmail = emailInput?.value.trim();
  const message = messageInput?.value.trim();

  const bodyLines = [];
  if (message) bodyLines.push(message);
  if (name || senderEmail) {
    bodyLines.push("", `— ${[name, senderEmail].filter(Boolean).join(" • ")}`);
  }

  const params = new URLSearchParams({
    subject,
    body: bodyLines.join("\n"),
  });
  mailtoFallback.href = `mailto:${RECIPIENT_EMAIL}?${params.toString()}`;
}

function openModal(triggerEl = null) {
  if (!modalBackdrop) return;
  setMobileMenu(false);
  lastModalTrigger = triggerEl instanceof HTMLElement ? triggerEl : document.getElementById("open-contact-modal");
  modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
  clearStatus();
  updateMailtoFallback();
  nameInput?.focus();
}

function closeModal() {
  if (!modalBackdrop || modalBackdrop.hidden) return;
  modalBackdrop.hidden = true;
  document.body.style.overflow = "";
  lastModalTrigger?.focus();
}

openModalBtns.forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn));
});

closeModalBtn?.addEventListener("click", closeModal);
modalBackdrop?.addEventListener("click", (event) => {
  if (event.target === modalBackdrop) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (modalBackdrop && !modalBackdrop.hidden) closeModal();
  if (projectModal && !projectModal.hidden) closeProjectModal();
});

[nameInput, emailInput, subjectInput, messageInput].forEach((field) => {
  field?.addEventListener("input", updateMailtoFallback);
});

contactForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearStatus();

  const name = nameInput?.value.trim() || "";
  const email = emailInput?.value.trim() || "";
  const subject = subjectInput?.value.trim() || "Got an idea! — Portfolio Inquiry";
  const message = messageInput?.value.trim() || "";
  const honey = contactForm.querySelector('input[name="_honey"]')?.value || "";

  if (honey) return;

  if (!name || !email || !message) {
    setStatus("error", "Please fill in your name, email address, and message.");
    return;
  }

  if (emailInput && !emailInput.checkValidity()) {
    setStatus("error", "Please enter a valid email address.");
    emailInput.focus();
    return;
  }

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.querySelector("span").textContent = "Sending...";
  }

  try {
    const response = await fetch(FORMSUBMIT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        _replyto: email,
        _subject: `[Portfolio] ${subject}`,
        _template: "table",
        message,
      }),
    });

    const data = await response.json().catch(() => ({}));
    const succeeded = response.ok && (data.success === "true" || data.success === true);

    if (!succeeded) {
      throw new Error(data.message || "Unable to deliver right now.");
    }

    setStatus("success", "Message sent! Harshita will receive it in her mailbox shortly.");
    contactForm.reset();
    updateMailtoFallback();
  } catch {
    setStatus(
      "error",
      `Direct send couldn't connect right now. Use "Open in email app" to send to ${RECIPIENT_EMAIL}.`
    );
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.querySelector("span").textContent = "Send message";
    }
  }
});
