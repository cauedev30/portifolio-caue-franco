const header = document.querySelector(".header");
const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".navbar a");
const sections = document.querySelectorAll("section[id]");

document.body.classList.add("js-enhanced");

const closeMenu = () => {
  if (!header || !menuToggle) {
    return;
  }

  header.classList.remove("nav-open");
  menuToggle.setAttribute("aria-expanded", "false");
};

if (header && menuToggle && navbar) {
  menuToggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("nav-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    if (!header.classList.contains("nav-open")) {
      return;
    }

    if (!header.contains(event.target)) {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      closeMenu();
    }
  });
}

const syncHeaderState = () => {
  if (!header) {
    return;
  }

  header.classList.toggle("scrolled", window.scrollY > 12);
};

syncHeaderState();
window.addEventListener("scroll", syncHeaderState, { passive: true });

if (sections.length && navLinks.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        const currentId = entry.target.id;
        navLinks.forEach((link) => {
          const isActive = link.getAttribute("href") === `#${currentId}`;
          link.classList.toggle("active", isActive);
        });
      });
    },
    {
      threshold: 0.45,
      rootMargin: "-20% 0px -35% 0px",
    }
  );

  sections.forEach((section) => {
    sectionObserver.observe(section);
  });
}

const revealTargets = [
  ...document.querySelectorAll(".hero-text > *, .hero-img"),
  ...document.querySelectorAll(".section-title"),
  ...document.querySelectorAll(".about-text p"),
  ...document.querySelectorAll(".skills-group"),
  ...document.querySelectorAll(".timeline-item"),
  ...document.querySelectorAll(".project-card"),
  ...document.querySelectorAll(".contact-card"),
];

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reducedMotion) {
  revealTargets.forEach((element) => {
    element.classList.add("reveal-item", "is-visible");
  });
} else {
  revealTargets.forEach((element, index) => {
    element.classList.add("reveal-item");
    element.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 60}ms`);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -8% 0px",
    }
  );

  revealTargets.forEach((element) => {
    observer.observe(element);
  });
}
