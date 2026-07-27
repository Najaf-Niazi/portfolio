window.addEventListener("load", () => {
  window.scrollTo(0, 0);
});
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("show");
  });
}

// Close mobile navbar when a link is clicked (mobile UX)
const navLinks = document.querySelectorAll('.navbar a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (navbar.classList.contains('show')) {
      navbar.classList.remove('show');
    }
  });
});

function sendMessage(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const formMsg = document.getElementById("formMsg");

  formMsg.innerText = `Thank you ${name}, your message has been received!`;

  document.querySelector(".contact-form").reset();
}
/* =========================
   TYPING ANIMATION
========================= */

const typingText = document.querySelector(".typing-text");

const words = [
  "Frontend Developer",
  
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  if (!typingText) return;

  const currentWord = words[wordIndex];

  if (isDeleting) {
    typingText.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingText.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 70 : 120;

  if (!isDeleting && charIndex === currentWord.length) {
    speed = 1200;
    isDeleting = true;
  }

  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex++;

    if (wordIndex === words.length) {
      wordIndex = 0;
    }

    speed = 400;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();
/* =========================
   INTRO NAME TYPING ANIMATION
========================= */

const introTyping = document.querySelector(".intro-typing");

const introText = "Hi, I am Najaf Ali";

let introIndex = 0;

function introTypeEffect() {
  if (!introTyping) return;

  introTyping.textContent = introText.substring(0, introIndex + 1);
  introIndex++;

  if (introIndex > introText.length) {
    introIndex = 0;
  }

  setTimeout(introTypeEffect, 180);
}

introTypeEffect();
/* =========================
   DARK / LIGHT MODE
========================= */

const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle ? themeToggle.querySelector("i") : null;

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
  document.body.classList.add("light-mode");

  if (themeIcon) {
    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
  }
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
      localStorage.setItem("theme", "light");

      if (themeIcon) {
        themeIcon.classList.remove("fa-moon");
        themeIcon.classList.add("fa-sun");
      }
    } else {
      localStorage.setItem("theme", "dark");

      if (themeIcon) {
        themeIcon.classList.remove("fa-sun");
        themeIcon.classList.add("fa-moon");
      }
    }
  });
}
/* =========================
   SCROLL ANIMATION
========================= */

const revealElements = document.querySelectorAll(
  ".skill-card, .neon-skill-card, .service-card, .testimonial-card, .project-row, .about-box, .contact-box, .footer"
);

const revealOnScroll = () => {
  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (elementTop < windowHeight - 100) {
      element.classList.add("show");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
/* =========================
   BACK TO TOP BUTTON
========================= */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (!backToTop) return;

  if (window.scrollY > 300) {
    backToTop.classList.add("show-btn");
  } else {
    backToTop.classList.remove("show-btn");
  }
});

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}
/* =========================
   LOADING SCREEN
========================= */

const loader = document.getElementById("loader");

window.addEventListener("load", () => {
  if (!loader) return;

  setTimeout(() => {
    loader.classList.add("hide-loader");
  }, 500);
});
/* =========================
   FAQ ACCORDION
========================= */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {
    item.classList.toggle("active");
  });
});
/* =========================
   CUSTOM CURSOR GLOW
========================= */

const cursorGlow = document.getElementById("cursorGlow");

if (cursorGlow) {
  document.addEventListener("mousemove", (event) => {
    cursorGlow.style.left = event.clientX + "px";
    cursorGlow.style.top = event.clientY + "px";
  });

  const hoverItems = document.querySelectorAll(
    "a, button, .skill-card, .neon-skill-card, .service-card, .project-row, .testimonial-card, .faq-item"
  );

  hoverItems.forEach((item) => {
    item.addEventListener("mouseenter", () => {
      cursorGlow.classList.add("cursor-hover");
    });

    item.addEventListener("mouseleave", () => {
      cursorGlow.classList.remove("cursor-hover");
    });
  });
}
/* =========================
   PROJECT MODAL / POPUP
========================= */

const detailButtons = document.querySelectorAll(".view-details");
const projectModal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");

const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTech = document.getElementById("modalTech");
const modalLive = document.getElementById("modalLive");
const modalGithub = document.getElementById("modalGithub");

detailButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (!projectModal) return;

    modalTitle.textContent = button.getAttribute("data-title");
    modalDescription.textContent = button.getAttribute("data-description");
    modalTech.textContent = button.getAttribute("data-tech");

    modalLive.href = button.getAttribute("data-live");
    modalGithub.href = button.getAttribute("data-github");

    projectModal.classList.add("show-modal");
  });
});

if (modalClose) {
  modalClose.addEventListener("click", () => {
    projectModal.classList.remove("show-modal");
  });
}

if (projectModal) {
  projectModal.addEventListener("click", (event) => {
    if (event.target === projectModal) {
      projectModal.classList.remove("show-modal");
    }
  });
}