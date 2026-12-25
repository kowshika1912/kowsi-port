/* =====================================================================
   KOWSI PORTFOLIO — Interactions, Case Study Modal & Frontend Form
   ===================================================================== */

const PROJECTS = [
  {
    num: "01",
    title: "STUDENT ATTENDANCE SYSTEM",
    subtitle: "Digital student attendance tracking & automated reports",
    category: "Software Application · Full-Stack",
    color: "#3D6EC9",
    role: "Software Developer",
    timeline: "Academic Project",
    tools: "Frontend, Backend, Python / DB",
    challenge:
      "Manual paper registers slow down classrooms, make historical tracking error-prone, and consume hours when generating monthly attendance summaries.",
    solution:
      "Built a clean digital attendance management application enabling teachers to record, manage, and monitor student attendance and generate instant reports effortlessly.",
    outcomes: [
      { value: "Digital", label: "Record Keeping" },
      { value: "Instant", label: "Report Generation" },
      { value: "Easy", label: "Teacher Workflow" },
    ],
  },
  {
    num: "02",
    title: "ONLINE FOOD ORDERING",
    subtitle: "Browse menus, place orders & track deliveries online",
    category: "Web & Mobile App · Full-Stack",
    color: "#C4B196",
    role: "Frontend & Backend Developer",
    timeline: "Academic Project",
    tools: "HTML/CSS, JavaScript, Backend",
    challenge:
      "Traditional phone-based ordering creates miscommunication, wait times, and zero live visibility for both customers and restaurant teams.",
    solution:
      "Developed an intuitive web/mobile ordering experience where customers browse menus, place food orders online, and track delivery status in real time.",
    outcomes: [
      { value: "Live", label: "Order Tracking" },
      { value: "Simple", label: "Menu Browsing" },
      { value: "2-Way", label: "Customer & Kitchen" },
    ],
  },
  {
    num: "03",
    title: "HOSPITAL MANAGEMENT",
    subtitle: "Patient records, appointments, billing & doctor schedules",
    category: "Management System · Full-Stack",
    color: "#8CAE5E",
    role: "Software Developer",
    timeline: "Academic Project",
    tools: "Web Frontend, Backend, Database",
    challenge:
      "Hospitals dealing with scattered paper records face slow patient check-ins, scheduling conflicts, and billing delays.",
    solution:
      "Created a centralized software platform organizing patient records, appointment bookings, billing workflows, and doctor schedules to reduce paperwork.",
    outcomes: [
      { value: "Unified", label: "Patient Records" },
      { value: "Less", label: "Paperwork" },
      { value: "Smooth", label: "Doctor Scheduling" },
    ],
  },
  {
    num: "04",
    title: "IoT SMART MONITORING",
    subtitle: "Sensor interfacing, wireless & cloud device monitoring",
    category: "Internship · Techvolt Software",
    color: "#F15950",
    role: "IoT Intern (2 Weeks)",
    timeline: "Techvolt Software Pvt. Ltd.",
    tools: "IoT Architecture, Sensors, Cloud",
    challenge:
      "Connecting physical environmental sensors reliably to wireless networks and cloud dashboards requires careful architecture and real-time handling.",
    solution:
      "Gained hands-on experience designing IoT architecture, interfacing sensors, configuring wireless communication, and monitoring smart devices via the cloud.",
    outcomes: [
      { value: "2 Wks", label: "Intensive Hands-On" },
      { value: "Cloud", label: "Device Connectivity" },
      { value: "Live", label: "Sensor Telemetry" },
    ],
  },
  {
    num: "05",
    title: "EMBEDDED SYSTEMS LAB",
    subtitle: "Microcontroller programming, hardware & circuit design",
    category: "Internship · Enthu Technology",
    color: "#7B9CE6",
    role: "Embedded Systems Intern (2 Weeks)",
    timeline: "Enthu Technology Solutions",
    tools: "Microcontrollers, Circuits, Hardware",
    challenge:
      "Real-time embedded applications demand precise firmware control, clean circuit design, and reliable hardware-software interfacing.",
    solution:
      "Completed practical training in microcontroller programming, embedded hardware interfacing, circuit design, and real-time embedded application development.",
    outcomes: [
      { value: "2 Wks", label: "Practical Training" },
      { value: "HW+SW", label: "Interfacing Skills" },
      { value: "Real-Time", label: "Embedded Apps" },
    ],
  },
];

// Continuous Left-to-Right Walking Video Loop (resets to left side cleanly)
const walkLane = document.getElementById("walkLane");
const walkVideo = document.getElementById("walkVideo");

if (walkLane && walkVideo) {
  function updateWalkPosition() {
    const laneW = walkLane.clientWidth;
    const vidW = walkVideo.getBoundingClientRect().width || 336;
    const dur = walkVideo.duration;
    if (dur && Number.isFinite(dur) && dur > 0) {
      const progress = Math.min(1, Math.max(0, walkVideo.currentTime / dur));
      const startX = -vidW * 0.45;
      const endX = laneW + vidW * 0.1;
      const x = startX + (endX - startX) * progress;
      walkVideo.style.transform = `translate3d(${x}px, 0, 0)`;
    }
    requestAnimationFrame(updateWalkPosition);
  }

  walkVideo.addEventListener("ended", () => {
    walkVideo.currentTime = 0;
    walkVideo.play().catch(() => {});
  });

  walkVideo.play().catch(() => {});
  requestAnimationFrame(updateWalkPosition);
}

// Set dynamic footer year
const yearEl = document.getElementById("footerYear");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Sticky nav shadow & active section highlighting
const siteNav = document.getElementById("siteNav");
const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

function updateScrollUI() {
  if (siteNav) {
    const heroSection = document.getElementById("hero");
    const threshold = heroSection ? Math.max(64, heroSection.offsetHeight - 64) : 120;
    siteNav.classList.toggle("scrolled", window.scrollY > threshold);
  }
  const scrollPos = window.scrollY + 140;
  let currentId = sections[0]?.id || "";
  for (const sec of sections) {
    if (sec.offsetTop <= scrollPos) currentId = sec.id;
  }
  navLinks.forEach((a) => {
    a.classList.toggle("active", a.dataset.section === currentId);
  });
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

// Mobile menu toggle
const navToggle = document.getElementById("navToggle");
const mobileMenu = document.getElementById("mobileMenu");

if (navToggle && mobileMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.setAttribute("aria-hidden", String(!isOpen));
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      mobileMenu.setAttribute("aria-hidden", "true");
    });
  });
}

// Scroll reveal animation
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((el, idx) => {
  if (el.classList.contains("project-strip")) {
    el.style.transitionDelay = `${(idx % 5) * 65}ms`;
  }
  revealObserver.observe(el);
});

// Subtle hero cursor parallax (desktop pointer devices only)
const heroStage = document.getElementById("heroStage");
const parallaxItems = Array.from(document.querySelectorAll("[data-parallax]"));

if (heroStage && window.matchMedia("(pointer: fine)").matches) {
  heroStage.addEventListener("mousemove", (e) => {
    const rect = heroStage.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    parallaxItems.forEach((item) => {
      const factor = parseFloat(item.dataset.parallax) || 0;
      item.style.transform = `translate3d(${dx * factor}px, ${dy * factor}px, 0)`;
    });
  });
  heroStage.addEventListener("mouseleave", () => {
    parallaxItems.forEach((item) => {
      item.style.transform = "";
    });
  });
}

// Interactive hanging lanyard tilt on hover
const lanyard = document.getElementById("lanyardAssembly");
if (lanyard && window.matchMedia("(pointer: fine)").matches) {
  lanyard.addEventListener("mousemove", (e) => {
    const rect = lanyard.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    lanyard.style.transform = `rotate(${xPct * -14}deg)`;
  });
  lanyard.addEventListener("mouseleave", () => {
    lanyard.style.transform = "";
  });
}

// Toast helper
const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

// Copy email button
const copyEmailBtn = document.getElementById("copyEmailBtn");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = "kowshika1912@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = "Copied!";
      showToast("Email copied: " + email);
      setTimeout(() => (copyEmailBtn.textContent = "Copy"), 1800);
    } catch {
      showToast("Email: " + email);
    }
  });
}

// Case Study Modal Logic
const modal = document.getElementById("projectModal");

// Resume Viewer Modal Logic
const resumeModal = document.getElementById("resumeModal");
const resumeModalClose = document.getElementById("resumeModalClose");

function openResumeModal() {
  if (!resumeModal) return;
  resumeModal.hidden = false;
  document.body.style.overflow = "hidden";
  resumeModalClose?.focus();
}

function closeResumeModal() {
  if (!resumeModal) return;
  resumeModal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-resume-open]").forEach((btn) => {
  btn.addEventListener("click", openResumeModal);
});
resumeModalClose?.addEventListener("click", closeResumeModal);
resumeModal?.addEventListener("click", (e) => {
  if (e.target === resumeModal) closeResumeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && resumeModal && !resumeModal.hidden) {
    closeResumeModal();
  }
});
const modalBanner = document.getElementById("modalBanner");
const modalNum = document.getElementById("modalNum");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalSubtitle = document.getElementById("modalSubtitle");
const modalRole = document.getElementById("modalRole");
const modalTimeline = document.getElementById("modalTimeline");
const modalTools = document.getElementById("modalTools");
const modalChallenge = document.getElementById("modalChallenge");
const modalSolution = document.getElementById("modalSolution");
const modalOutcomes = document.getElementById("modalOutcomes");
const modalClose = document.getElementById("modalClose");
const modalPrev = document.getElementById("modalPrev");
const modalNext = document.getElementById("modalNext");

let activeProjectIdx = 0;

function renderProject(idx) {
  const p = PROJECTS[idx];
  if (!p) return;
  activeProjectIdx = idx;
  modalBanner.style.background = `linear-gradient(135deg, ${p.color}, #1e1e1e 165%)`;
  modalNum.textContent = p.num;
  modalCategory.textContent = p.category;
  modalTitle.textContent = p.title;
  modalSubtitle.textContent = p.subtitle;
  modalRole.textContent = p.role;
  modalTimeline.textContent = p.timeline;
  modalTools.textContent = p.tools;
  modalChallenge.textContent = p.challenge;
  modalSolution.textContent = p.solution;
  modalOutcomes.innerHTML = p.outcomes
    .map(
      (o) => `<div class="outcome-box"><strong>${o.value}</strong><span>${o.label}</span></div>`
    )
    .join("");
}

function openProjectModal(idx) {
  renderProject(idx);
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modalClose?.focus();
}

function closeProjectModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-project-open]").forEach((trigger) => {
  const openHandler = () => {
    const idx = parseInt(trigger.getAttribute("data-project-open"), 10);
    if (!Number.isNaN(idx)) openProjectModal(idx);
  };
  trigger.addEventListener("click", openHandler);
  trigger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openHandler();
    }
  });
});

modalClose?.addEventListener("click", closeProjectModal);
modal?.addEventListener("click", (e) => {
  if (e.target === modal) closeProjectModal();
});
modalPrev?.addEventListener("click", () => {
  renderProject((activeProjectIdx - 1 + PROJECTS.length) % PROJECTS.length);
});
modalNext?.addEventListener("click", () => {
  renderProject((activeProjectIdx + 1) % PROJECTS.length);
});

document.addEventListener("keydown", (e) => {
  if (!modal || modal.hidden) return;
  if (e.key === "Escape") closeProjectModal();
  if (e.key === "ArrowLeft") renderProject((activeProjectIdx - 1 + PROJECTS.length) % PROJECTS.length);
  if (e.key === "ArrowRight") renderProject((activeProjectIdx + 1) % PROJECTS.length);
});

// Topic Pills
let selectedTopic = "Embedded / IoT";
document.querySelectorAll(".topic-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".topic-pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    selectedTopic = pill.dataset.topic || "General";
  });
});

// Frontend-only Contact Form Validation & Confirmation
const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");
const successText = document.getElementById("successText");
const resetFormBtn = document.getElementById("resetFormBtn");
const submitBtn = document.getElementById("submitBtn");

function setFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  if (!input || !error) return;
  error.textContent = message;
  input.closest(".form-field")?.classList.toggle("has-error", Boolean(message));
}

contactForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("senderName").value.trim();
  const email = document.getElementById("senderEmail").value.trim();
  const message = document.getElementById("senderMessage").value.trim();

  let valid = true;
  if (name.length < 2) {
    setFieldError("senderName", "nameError", "Please enter your name.");
    valid = false;
  } else {
    setFieldError("senderName", "nameError", "");
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    setFieldError("senderEmail", "emailError", "Please enter a valid email address.");
    valid = false;
  } else {
    setFieldError("senderEmail", "emailError", "");
  }

  if (message.length < 10) {
    setFieldError("senderMessage", "messageError", "Please share at least 10 characters.");
    valid = false;
  } else {
    setFieldError("senderMessage", "messageError", "");
  }

  if (!valid) return;

  const waMessage =
    `Hi Kowshika!%0A` +
    `*Name:* ${encodeURIComponent(name)}%0A` +
    `*Email:* ${encodeURIComponent(email)}%0A` +
    `*Topic:* ${encodeURIComponent(selectedTopic)}%0A%0A` +
    `*Message:*%0A${encodeURIComponent(message)}`;
  const waUrl = `https://wa.me/919342806195?text=${waMessage}`;

  const openWaLink = document.getElementById("openWhatsAppLink");
  if (openWaLink) openWaLink.href = waUrl;

  // Open synchronously on user submit so browsers don't block the popup
  window.open(waUrl, "_blank", "noopener,noreferrer");

  contactForm.hidden = true;
  formSuccess.hidden = false;
  successText.textContent = `Thanks, ${name}! Your "${selectedTopic}" message is ready on WhatsApp (+91 93428 06195). If it didn't open automatically, tap the green button below.`;
  showToast("Opening WhatsApp...");
});

resetFormBtn?.addEventListener("click", () => {
  contactForm.reset();
  formSuccess.hidden = true;
  contactForm.hidden = false;
  setFieldError("senderName", "nameError", "");
  setFieldError("senderEmail", "emailError", "");
  setFieldError("senderMessage", "messageError", "");
});
