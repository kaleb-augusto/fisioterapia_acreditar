/* =========================
   LUCIDE ICONS
========================= */

lucide.createIcons();

/* =========================
   MENU MOBILE
========================= */

const menuBtn = document.querySelector(".menu-btn");
const mobileMenu = document.querySelector(".mobile-menu");

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
  });
}

/* Fecha menu ao clicar em um link */

document.querySelectorAll(".mobile-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
  });
});

/* =========================
   HEADER AO SCROLL
========================= */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

/* =========================
   ANIMAÇÃO REVEAL
========================= */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  {
    threshold: 0.15,
  },
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

/* =========================
   FAQ ACCORDION
========================= */

const faqButtons = document.querySelectorAll(".faq-question");

faqButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const answer = button.nextElementSibling;

    const icon = button.querySelector("svg");

    // fecha outros FAQs

    document.querySelectorAll(".faq-answer").forEach((item) => {
      if (item !== answer) {
        item.style.maxHeight = null;
      }
    });

    document.querySelectorAll(".faq-question svg").forEach((item) => {
      if (item !== icon) {
        item.style.transform = "rotate(0deg)";
      }
    });

    if (answer.style.maxHeight) {
      answer.style.maxHeight = null;

      icon.style.transform = "rotate(0deg)";
    } else {
      answer.style.maxHeight = answer.scrollHeight + "px";

      icon.style.transform = "rotate(180deg)";
    }
  });
});

/* =========================
   BOTÃO VOLTAR AO TOPO
========================= */

const topButton = document.querySelector(".top-button");

if (topButton) {
  topButton.style.display = "none";

  window.addEventListener("scroll", () => {
    if (window.scrollY > 600) {
      topButton.style.display = "flex";
    } else {
      topButton.style.display = "none";
    }
  });

  topButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,

      behavior: "smooth",
    });
  });
}

/* =========================
   SCROLL SUAVE NOS LINKS
========================= */

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      e.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});

/* =========================
   ANO AUTOMÁTICO FOOTER
========================= */

const year = document.querySelector(".copyright");

if (year) {
  year.innerHTML = year.innerHTML.replace("2026", new Date().getFullYear());
}
