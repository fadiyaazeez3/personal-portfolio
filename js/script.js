/* =========================================================
   Portfolio JavaScript
   Every feature is in its own numbered block.
   If you remove a feature's HTML, remove its block here too.
   ========================================================= */

/* ---------- 1. PRELOADER (hide once page has loaded) ---------- */
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  if (preloader) preloader.classList.add("hidden");
});


/* ---------- 2. MOBILE MENU TOGGLE ---------- */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close the menu after clicking a link (nice on mobile)
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("active"));
});


/* ---------- 3. DARK / LIGHT MODE (remembers choice) ---------- */
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");

// Apply saved preference on load
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeIcon.classList.replace("fa-moon", "fa-sun");
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeIcon.classList.replace(
    isDark ? "fa-moon" : "fa-sun",
    isDark ? "fa-sun" : "fa-moon"
  );
});


/* ---------- 4. TYPING ANIMATION ---------- */
const words = [
"AI & ML Student",
"Python Developer",
"Data Analyst",
"Web Developer"
];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedSpan = document.getElementById("typed");

function typeEffect() {
  const currentWord = words[wordIndex];
  charIndex = isDeleting ? charIndex - 1 : charIndex + 1;
  typedSpan.textContent = currentWord.substring(0, charIndex);

  let speed = isDeleting ? 60 : 120;

  if (!isDeleting && charIndex === currentWord.length) {
    speed = 1500;                 // pause on full word
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;  // loop through words
    speed = 300;
  }

  setTimeout(typeEffect, speed);
}
if (typedSpan) typeEffect();


/* ---------- 5. SCROLL-DRIVEN NAVBAR + PROGRESS BAR + ACTIVE LINK ---------- */
const navbar = document.querySelector(".navbar");
const progressBar = document.getElementById("progressBar");
const backToTop = document.getElementById("backToTop");
const sections = document.querySelectorAll("section");
const navAnchors = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight =
    document.documentElement.scrollHeight - document.documentElement.clientHeight;

  // Progress bar
  progressBar.style.width = (scrollTop / scrollHeight) * 100 + "%";

  // Navbar shadow after scrolling
  navbar.classList.toggle("scrolled", scrollTop > 50);

  // Back-to-top button
  backToTop.classList.toggle("show", scrollTop > 300);

  // Active nav link highlighting
  let current = "";
  sections.forEach(section => {
    if (scrollTop >= section.offsetTop - 120) {
      current = section.getAttribute("id");
    }
  });
  navAnchors.forEach(link => {
    link.classList.toggle("active-link", link.getAttribute("href") === "#" + current);
  });
});


/* ---------- 6. BACK TO TOP (smooth scroll) ---------- */
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


/* ---------- 7. ANIMATED SKILL BARS (fill when scrolled into view) ---------- */
const skillsSection = document.querySelector(".skills");

if (skillsSection) {
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll(".skill-fill").forEach(fill => {
          fill.style.width = fill.getAttribute("data-width");
        });
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  skillObserver.observe(skillsSection);
}


/* ---------- 8. COUNTING STATS (count up when scrolled into view) ---------- */
const statsSection = document.querySelector(".stats");
const counters = document.querySelectorAll(".count");

if (statsSection) {
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        counters.forEach(counter => {
          const target = Number(counter.getAttribute("data-target"));
          let current = 0;
          const step = target / 60;

          const update = () => {
            current += step;
            if (current < target) {
              counter.textContent = Math.ceil(current);
              requestAnimationFrame(update);
            } else {
              counter.textContent = target;
            }
          };
          update();
        });
        countObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  countObserver.observe(statsSection);
}


/* ---------- 9. PROJECT FILTERING ---------- */
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");
    projectCards.forEach(card => {
      const category = card.getAttribute("data-category");
      const show = filter === "all" || filter === category;
      card.style.display = show ? "block" : "none";
    });
  });
});


/* ---------- 10. SCROLL REVEAL (fade sections in) ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

sections.forEach(section => {
  section.classList.add("reveal");
  revealObserver.observe(section);
});
