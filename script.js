const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

const projects = [
  {
    title: "Analytics Workspace",
    type: "web",
    label: "Web application",
    description: "A responsive analytics experience for turning complex product data into clear decisions.",
    tags: ["JavaScript", "UI Engineering", "Data Visualization"],
    preview: "preview-one"
  },
  {
    title: "Mobile Companion",
    type: "mobile",
    label: "Mobile experience",
    description: "A focused mobile concept designed to make daily routines feel simple, calm, and rewarding.",
    tags: ["React", "Product Design", "Interaction"],
    preview: "preview-two"
  },
  {
    title: "Commerce Platform",
    type: "web",
    label: "Digital product",
    description: "A conversion-focused storefront with accessible components and a clean modular design system.",
    tags: ["Front-end", "Accessibility", "E-commerce"],
    preview: "preview-one commerce"
  }
];

const projectGrid = document.querySelector("#projectGrid");

function projectCard(project, index) {
  const preview =
    project.preview === "preview-two"
      ? `<div class="mobile-ui"><div class="mobile-notch"></div><div class="mobile-circle"></div><div class="mobile-line"></div><div class="mobile-line short"></div></div>`
      : `<div class="preview-ui"><div class="preview-sidebar"></div><div class="preview-content"><div class="preview-line"></div><div class="preview-chart"></div><div class="preview-cards"><span></span><span></span><span></span></div></div></div>`;

  return `
    <article class="project-card reveal" data-type="${project.type}" data-index="${index}" tabindex="0" role="button" aria-label="View ${project.title}">
      <div class="project-preview ${project.preview}">
        ${preview}
      </div>
      <div class="project-meta">
        <div><p>${project.label}</p><h3>${project.title}</h3></div>
        <span class="project-arrow">↗</span>
      </div>
    </article>`;
}

projectGrid.innerHTML = projects.map(projectCard).join("");

const modal = document.querySelector("#projectModal");
const modalPreview = document.querySelector("#modalPreview");
const modalType = document.querySelector("#modalType");
const modalTitle = document.querySelector("#modalTitle");
const modalDescription = document.querySelector("#modalDescription");
const modalTags = document.querySelector("#modalTags");

function openProject(index) {
  const project = projects[index];
  modalPreview.className = `modal-preview ${project.preview}`;
  modalPreview.innerHTML = project.preview === "preview-two"
    ? '<div class="mobile-ui"><div class="mobile-notch"></div><div class="mobile-circle"></div><div class="mobile-line"></div><div class="mobile-line short"></div></div>'
    : '<div class="preview-ui"><div class="preview-sidebar"></div><div class="preview-content"><div class="preview-line"></div><div class="preview-chart"></div><div class="preview-cards"><span></span><span></span><span></span></div></div></div>';
  modalType.textContent = project.label;
  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;
  modalTags.innerHTML = project.tags.map((tag) => `<span>${tag}</span>`).join("");
  modal.showModal();
}

projectGrid.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("click", () => openProject(Number(card.dataset.index)));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProject(Number(card.dataset.index));
    }
  });
});

document.querySelectorAll(".filter").forEach((filter) => {
  filter.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    filter.classList.add("active");
    const selected = filter.dataset.filter;
    projectGrid.querySelectorAll(".project-card").forEach((card) => {
      card.classList.toggle("hidden", selected !== "all" && card.dataset.type !== selected);
    });
  });
});

const projectModal = document.querySelector("#projectModal");
projectModal.querySelector(".modal-close").addEventListener("click", () => projectModal.close());
projectModal.addEventListener("click", (event) => {
  if (event.target === projectModal) projectModal.close();
});

const contactModal = document.querySelector("#contactModal");
document.querySelector(".contact-button").addEventListener("click", () => contactModal.showModal());
contactModal.querySelector(".modal-close").addEventListener("click", () => contactModal.close());
contactModal.addEventListener("click", (event) => {
  if (event.target === contactModal) contactModal.close();
});

document.querySelector("#contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Portfolio inquiry from ${data.get("name")}`);
  const body = encodeURIComponent(`${data.get("message")}\n\nFrom: ${data.get("name")} (${data.get("email")})`);
  window.location.href = `mailto:hello@example.com?subject=${subject}&body=${body}`;
});

window.addEventListener("scroll", () => {
  const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = documentHeight > 0 ? (window.scrollY / documentHeight) * 100 : 0;
  document.querySelector(".scroll-progress").style.width = `${progress}%`;
}, { passive: true });

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
