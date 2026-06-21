// Bilingual Main JavaScript Controller
// Loaded sequentially after translations.js and validation.js

document.addEventListener("DOMContentLoaded", () => {
  initLanguageAndSplash();
  initNavigation();
  initScrollReveal();
  
  // Initialize form validation from validation.js
  if (typeof initFormValidation === "function") {
    initFormValidation();
  }
});

// --------------------------------------------------
// LANGUAGE & SPLASH SYSTEM
// --------------------------------------------------

function initLanguageAndSplash() {
  const splash = document.getElementById("splashScreen");
  const btnHe = document.getElementById("btnHe");
  const btnEn = document.getElementById("btnEn");
  const langToggle = document.getElementById("langToggle");

  // Retrieve saved language preference to initialize, but ALWAYS show splash screen
  const savedLang = localStorage.getItem("portfolio-lang") || "he";
  setLanguage(savedLang);

  if (splash) {
    splash.style.display = "flex";
  }

  // Handle splash buttons
  if (btnHe) {
    btnHe.addEventListener("click", () => dismissSplash("he"));
  }
  if (btnEn) {
    btnEn.addEventListener("click", () => dismissSplash("en"));
  }

  // Handle navbar language toggle
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const currentLang = document.documentElement.lang || "en";
      const nextLang = currentLang === "he" ? "en" : "he";
      setLanguage(nextLang);
    });
  }
}

// Fade out and dismiss splash screen
function dismissSplash(lang) {
  const splash = document.getElementById("splashScreen");
  if (splash) {
    splash.classList.add("fade-out");
    setTimeout(() => {
      splash.style.display = "none";
    }, 500); // match transition speed
  }
  setLanguage(lang);
}

// Set active language and translate DOM
function setLanguage(lang) {
  localStorage.setItem("portfolio-lang", lang);
  
  // Update document metadata
  document.documentElement.dir = (lang === "he") ? "rtl" : "ltr";
  document.documentElement.lang = lang;

  // Translate static text elements
  translateStaticDOM(lang);

  // Dynamically render lists using language dictionary lists
  renderDynamicTimeline(lang);
  renderDynamicServices(lang);
  renderDynamicCreations(lang);

  // Update navbar language toggle label
  const langToggle = document.getElementById("langToggle");
  if (langToggle) {
    langToggle.textContent = lang === "he" ? "EN" : "עברית";
  }

  // Re-hydrate SVG icons
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Translate all HTML tags with data-translate attributes
function translateStaticDOM(lang) {
  if (!window.translations || !window.translations[lang]) return;

  const dictionary = window.translations[lang];

  // Plain Text content translation
  document.querySelectorAll("[data-translate]").forEach(el => {
    const key = el.getAttribute("data-translate");
    if (dictionary[key]) {
      el.textContent = dictionary[key];
    }
  });

  // HTML content translation (for elements with nested spans or tags)
  document.querySelectorAll("[data-translate-html]").forEach(el => {
    const key = el.getAttribute("data-translate-html");
    if (dictionary[key]) {
      el.innerHTML = dictionary[key];
    }
  });

  // Placeholder translation
  document.querySelectorAll("[data-translate-placeholder]").forEach(el => {
    const key = el.getAttribute("data-translate-placeholder");
    if (dictionary[key]) {
      el.setAttribute("placeholder", dictionary[key]);
    }
  });
}

// --------------------------------------------------
// DYNAMIC COMPONENT RENDERING
// --------------------------------------------------

function renderDynamicTimeline(lang) {
  const expTimeline = document.getElementById("experienceTimeline");
  const eduTimeline = document.getElementById("educationTimeline");
  
  if (!expTimeline || !eduTimeline || !window.translations[lang]) return;
  
  const timelineData = window.translations[lang].timeline;
  const experiences = timelineData.filter(item => item.type === "experience");
  const educations = timelineData.filter(item => item.type === "education");

  // Populate Experience
  expTimeline.innerHTML = experiences.map(exp => `
    <div class="timeline-item reveal active">
      <div class="timeline-dot"></div>
      <span class="timeline-period">${exp.period}</span>
      <h3 class="timeline-title">${exp.title}</h3>
      <h4 class="timeline-org">${exp.org}</h4>
      <p class="timeline-desc">${exp.desc}</p>
      <div class="timeline-skills">
        ${exp.skills.map(s => `<span>${s}</span>`).join("")}
      </div>
    </div>
  `).join("");

  // Populate Education
  eduTimeline.innerHTML = educations.map(edu => `
    <div class="timeline-item reveal active">
      <div class="timeline-dot"></div>
      <span class="timeline-period">${edu.period}</span>
      <h3 class="timeline-title">${edu.title}</h3>
      <h4 class="timeline-org">${edu.org}</h4>
      <p class="timeline-desc">${edu.desc}</p>
      <div class="timeline-skills">
        ${edu.skills.map(s => `<span>${s}</span>`).join("")}
      </div>
    </div>
  `).join("");
}

function renderDynamicServices(lang) {
  const grid = document.getElementById("servicesGrid");
  if (!grid || !window.translations[lang]) return;

  const servicesData = window.translations[lang].services;

  grid.innerHTML = servicesData.map(service => `
    <div class="service-card reveal active">
      <div class="service-icon-box">
        <i data-lucide="${service.icon}" class="lucide-icon"></i>
      </div>
      <h3 class="service-title">${service.title}</h3>
      <p class="service-desc">${service.desc}</p>
      <ul class="service-list">
        ${service.details.map(detail => `
          <li class="service-list-item">
            <i data-lucide="check" class="lucide-check-icon"></i>
            <span>${detail}</span>
          </li>
        `).join("")}
      </ul>
    </div>
  `).join("");
}

function renderDynamicCreations(lang) {
  const grid = document.getElementById("portfolioGrid");
  if (!grid || !window.translations[lang]) return;

  const creationsData = window.translations[lang].creations;
  if (creationsData.length < 2) return;

  const p1 = creationsData[0];
  const p2 = creationsData[1];

  grid.innerHTML = `
    <div class="portfolio-card reveal active">
      <div class="portfolio-card-content">
        <div class="portfolio-category">${p1.category}</div>
        <h3 class="portfolio-title">${p1.title}</h3>
        <p class="portfolio-desc">${p1.desc}</p>
        <div class="portfolio-tags" style="margin-top: 16px;">
          ${p1.tags.map(t => `<span class="portfolio-tag">${t}</span>`).join("")}
        </div>
      </div>
    </div>
    
    <div class="portfolio-image-middle reveal active">
      <img src="assets/טאבלט.png" alt="Tablet Innovation" class="portfolio-mid-img" onerror="this.src='טאבלט.png';">
    </div>
    
    <div class="portfolio-card reveal active">
      <div class="portfolio-card-content">
        <div class="portfolio-category">${p2.category}</div>
        <h3 class="portfolio-title">${p2.title}</h3>
        <p class="portfolio-desc">${p2.desc}</p>
        <div class="portfolio-tags" style="margin-top: 16px;">
          ${p2.tags.map(t => `<span class="portfolio-tag">${t}</span>`).join("")}
        </div>
      </div>
    </div>
  `;
}

// --------------------------------------------------
// GENERAL INTERACTIVITY
// --------------------------------------------------

function initNavigation() {
  const header = document.querySelector(".header");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const links = document.querySelectorAll(".nav-link a");
  const sections = document.querySelectorAll("section");

  // Sticky navbar shadow and height change
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Mobile menu drawer toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navToggle.classList.toggle("active");
      navLinks.classList.toggle("active");
    });

    // Close mobile menu when nav link is clicked
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navToggle.classList.remove("active");
        navLinks.classList.remove("active");
      });
    });
  }

  // Active Link Highlight Scroll-Spy
  window.addEventListener("scroll", () => {
    let current = "";
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute("id");
      }
    });

    links.forEach(link => {
      const parentLi = link.parentElement;
      parentLi.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        parentLi.classList.add("active");
      }
    });
  });
}

function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");

  const revealOnScroll = () => {
    reveals.forEach(reveal => {
      const elementTop = reveal.getBoundingClientRect().top;
      const elementVisible = 150;
      
      if (elementTop < window.innerHeight - elementVisible) {
        reveal.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  setTimeout(revealOnScroll, 200);
}
