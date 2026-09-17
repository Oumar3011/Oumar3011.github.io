/* ============================================================
   PORTFOLIO — SCRIPT.JS
   ============================================================ */

/* ── 1. TYPED ANIMATION ──────────────────────────────────── */
(function () {
  const roles = [
    "Développeur Full Stack",
    "Analyste de Données",
    "Spécialiste BI & Big Data",
  ];
  const el = document.getElementById("typedText");
  if (!el) return;

  let roleIdx = 0, charIdx = 0, isDeleting = false;

  function type() {
    const current = roles[roleIdx];
    if (isDeleting) {
      el.textContent = current.substring(0, charIdx - 1);
      charIdx--;
    } else {
      el.textContent = current.substring(0, charIdx + 1);
      charIdx++;
    }

    let speed = isDeleting ? 60 : 110;

    if (!isDeleting && charIdx === current.length) {
      speed = 2000; // pause at end
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      speed = 400;
    }
    setTimeout(type, speed);
  }
  setTimeout(type, 800);
})();


/* ── 2. NAVBAR SCROLL ────────────────────────────────────── */
(function () {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;
  window.addEventListener("scroll", function () {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
  }, { passive: true });
})();


/* ── 3. ACTIVE NAV LINK ──────────────────────────────────── */
(function () {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((a) => a.classList.remove("active"));
          const active = document.querySelector(
            `.nav-links a[href="#${entry.target.id}"]`
          );
          if (active) active.classList.add("active");
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sections.forEach((s) => observer.observe(s));
})();


/* ── 4. SKILL BAR ANIMATION ──────────────────────────────── */
(function () {
  const fills = document.querySelectorAll(".skill-fill");
  if (!fills.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          const w = fill.getAttribute("data-width") || "0";
          fill.style.width = w + "%";
          observer.unobserve(fill);
        }
      });
    },
    { threshold: 0.3 }
  );

  fills.forEach((f) => observer.observe(f));
})();


/* ── 5. PROJECT FILTER ───────────────────────────────────── */
(function () {
  const btns  = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  if (!btns.length) return;

  btns.forEach((btn) => {
    btn.addEventListener("click", function () {
      btns.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");

      const filter = this.getAttribute("data-filter");
      cards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        if (filter === "all" || cat === filter) {
          card.classList.remove("hidden");
          card.style.animation = "fadeIn .3s ease both";
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
})();


/* ── 6. SCROLL REVEAL ────────────────────────────────────── */
(function () {
  const revealEls = document.querySelectorAll(".reveal");
  if (!revealEls.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealEls.forEach((el) => observer.observe(el));
})();


/* ── 7. MOBILE MENU ──────────────────────────────────────── */
(function () {
  const burger   = document.getElementById("burger");
  const navLinks = document.getElementById("navLinks");
  if (!burger || !navLinks) return;

  burger.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    burger.classList.toggle("open", isOpen);
    burger.setAttribute("aria-expanded", isOpen);
  });

  // Close on link click
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      burger.classList.remove("open");
    });
  });
})();


/* ── 8. CONTACT FORM ─────────────────────────────────────── */
(function () {
  const form = document.getElementById("contactForm");
  const btn  = document.getElementById("submitBtn");
  if (!form || !btn) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      alert("Merci de remplir tous les champs obligatoires.");
      return;
    }

    // Simulate sending
    btn.disabled = true;
    const btnText = btn.querySelector(".btn-text");
    btnText.textContent = "Envoi en cours…";

    setTimeout(() => {
      btnText.textContent = "Message envoyé ✓";
      btn.style.background = "#166534";
      form.reset();
      setTimeout(() => {
        btnText.textContent = "Envoyer le message";
        btn.style.background = "";
        btn.disabled = false;
      }, 4000);
    }, 1200);
  });
})();


/* ── 9. SMOOTH SCROLL FALLBACK ───────────────────────────── */
(function () {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
})();
