/* ============================================================
   SkillUp Academy — js/script.js
   All frontend interactions (vanilla JavaScript, no libraries):
   1. Course catalogue rendering, search and filtering
   2. Navbar shrink + active link highlighting
   3. Smooth scrolling with navbar offset
   4. Animated statistics counters
   5. Scroll-reveal animations (IntersectionObserver)
   6. Newsletter form validation (frontend only)
   7. Back-to-top button
   ============================================================ */

(function () {
  "use strict";

  /* ----------------------------------------------------------
     DATA — course catalogue
     ---------------------------------------------------------- */
  const COURSES = [
    {
      title: "Complete Python Programming",
      description: "Master Python from the basics to object-oriented programming with hands-on coding challenges.",
      instructor: "Prof. Michael Roberts",
      duration: "42 hours",
      level: "beginner",
      rating: 4.9,
      reviews: 2840,
      price: 49.99,
      category: "Programming",
      image: "https://images.pexels.com/photos/1102797/pexels-photo-1102797.png?auto=compress&cs=tinysrgb&w=940",
      alt: "Colorful Python source code displayed on a computer monitor"
    },
    {
      title: "Full Stack Web Development",
      description: "Build complete, modern web applications using HTML, CSS, JavaScript and backend technologies.",
      instructor: "Dr. Adam Carter",
      duration: "68 hours",
      level: "intermediate",
      rating: 4.8,
      reviews: 3560,
      price: 79.99,
      category: "Web Development",
      image: "https://images.pexels.com/photos/159299/graphic-design-studio-tracfone-programming-html-159299.jpeg?auto=compress&cs=tinysrgb&w=940",
      alt: "Dual monitor workstation showing web development code and design tools"
    },
    {
      title: "Machine Learning Fundamentals",
      description: "Understand core machine learning algorithms and apply them to real datasets step by step.",
      instructor: "Dr. Maya Johnson",
      duration: "35 hours",
      level: "intermediate",
      rating: 4.9,
      reviews: 1980,
      price: 89.99,
      category: "Artificial Intelligence",
      image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=940",
      alt: "Robotic hand reaching toward a digital network, representing machine learning"
    },
    {
      title: "SQL and Database Design",
      description: "Learn to model, build and optimise relational databases with practical SQL exercises.",
      instructor: "Dr. Elena Martinez",
      duration: "28 hours",
      level: "beginner",
      rating: 4.7,
      reviews: 1420,
      price: 39.99,
      category: "Database Management",
      image: "https://images.pexels.com/photos/37730212/pexels-photo-37730212.jpeg?auto=compress&cs=tinysrgb&w=940",
      alt: "Server racks in a modern data centre representing database infrastructure"
    },
    {
      title: "Java Programming",
      description: "Learn Java syntax, object-oriented design and how to build robust desktop and web applications.",
      instructor: "Prof. Michael Roberts",
      duration: "50 hours",
      level: "intermediate",
      rating: 4.8,
      reviews: 2210,
      price: 59.99,
      category: "Programming",
      image: "https://images.pexels.com/photos/6424591/pexels-photo-6424591.jpeg?auto=compress&cs=tinysrgb&w=940",
      alt: "Lines of Java programming code on a computer screen"
    },
    {
      title: "Introduction to Artificial Intelligence",
      description: "A free starter course exploring AI concepts, real applications and the future of intelligent systems.",
      instructor: "Dr. Maya Johnson",
      duration: "12 hours",
      level: "beginner",
      rating: 4.6,
      reviews: 4890,
      price: 0,
      category: "Artificial Intelligence",
      image: "https://images.pexels.com/photos/8439082/pexels-photo-8439082.jpeg?auto=compress&cs=tinysrgb&w=940",
      alt: "Scientist interacting with a helper robot, an introduction to artificial intelligence"
    }
  ];

  const LEVEL_LABELS = {
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced"
  };

  /* ----------------------------------------------------------
     1. COURSE RENDERING + SEARCH + FILTERING
     ---------------------------------------------------------- */
  const courseGrid = document.getElementById("courseGrid");
  const searchInput = document.getElementById("courseSearch");
  const levelSelect = document.getElementById("levelFilter");
  const noResults = document.getElementById("noResults");

  function formatPrice(price) {
    return price === 0
      ? '<span class="course-price free">Free</span>'
      : `<span class="course-price">$${price.toFixed(2)}</span>`;
  }

  function renderStars(rating) {
    let stars = "";
    for (let i = 1; i <= 5; i++) {
      const icon = i <= Math.round(rating) ? "bi-star-fill" : "bi-star";
      stars += `<i class="bi ${icon}" aria-hidden="true"></i>`;
    }
    return stars;
  }

  function buildCourseCard(course) {
    const article = document.createElement("article");
    article.className = "col-sm-6 col-lg-4";

    const levelLabel = LEVEL_LABELS[course.level];

    article.innerHTML = `
      <div class="course-card">
        <div class="course-media">
          <img src="${course.image}" alt="${course.alt}" width="940" height="529" loading="lazy" />
          <span class="course-level level-${course.level}">${levelLabel}</span>
          ${formatPrice(course.price)}
        </div>
        <div class="course-body">
          <p class="rating-stars mb-1" aria-label="Rated ${course.rating} out of 5">
            ${renderStars(course.rating)}
            <span class="rating-value ms-1">${course.rating.toFixed(1)}</span>
            <span class="text-muted">(${course.reviews.toLocaleString("en-US")} reviews)</span>
          </p>
          <h3 class="h6 mb-2">
            <a class="course-title-link" href="#courses" aria-label="View course: ${course.title}">${course.title}</a>
          </h3>
          <p class="course-desc">${course.description}</p>
          <p class="course-meta mb-2">
            <span><i class="bi bi-person-circle" aria-hidden="true"></i>${course.instructor}</span>
          </p>
          <div class="course-meta">
            <span><i class="bi bi-clock" aria-hidden="true"></i>${course.duration}</span>
            <span><i class="bi bi-bar-chart" aria-hidden="true"></i>${levelLabel}</span>
          </div>
          <a href="#courses" class="btn btn-primary w-100 mt-3" aria-label="View course: ${course.title}">View Course</a>
        </div>
      </div>`;

    return article;
  }

  function renderCourses() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const level = levelSelect ? levelSelect.value : "all";

    const filtered = COURSES.filter((course) => {
      const matchesLevel = level === "all" || course.level === level;
      const haystack = `${course.title} ${course.description} ${course.instructor} ${course.category}`.toLowerCase();
      const matchesQuery = query === "" || haystack.includes(query);
      return matchesLevel && matchesQuery;
    });

    courseGrid.innerHTML = "";
    filtered.forEach((course) => courseGrid.appendChild(buildCourseCard(course)));

    noResults.classList.toggle("d-none", filtered.length > 0);
  }

  if (courseGrid) {
    renderCourses();
    if (searchInput) {
      searchInput.addEventListener("input", renderCourses);
    }
    if (levelSelect) {
      levelSelect.addEventListener("change", renderCourses);
    }
  }

  /* ----------------------------------------------------------
     2. NAVBAR: shrink on scroll + active link highlighting
     ---------------------------------------------------------- */
  const nav = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll("#mainNav .nav-link");
  const sections = document.querySelectorAll("main section[id], #home");

  function onScrollNav() {
    if (nav) nav.classList.toggle("nav-scrolled", window.scrollY > 40);

    // Highlight the nav link of the section currently in view
    let currentId = "home";
    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 120) currentId = section.id;
    });
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  /* ----------------------------------------------------------
     3. SMOOTH SCROLLING with navbar offset
         (CSS scroll-behavior handles most cases; this closes
         the mobile menu and guarantees the offset everywhere)
     ---------------------------------------------------------- */
  const navCollapse = document.getElementById("navMenu");

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (targetId === "#") return;
      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - 80,
        behavior: "smooth"
      });

      // Close the mobile menu after choosing a section
      if (navCollapse && navCollapse.classList.contains("show")) {
        window.bootstrap
          ? window.bootstrap.Collapse.getOrCreateInstance(navCollapse).hide()
          : navCollapse.classList.remove("show");
      }
    });
  });

  /* ----------------------------------------------------------
     4. ANIMATED STATISTICS COUNTERS
     ---------------------------------------------------------- */
  function animateCounter(counterEl) {
    const target = parseInt(counterEl.dataset.target, 10) || 0;
    const duration = 1800;
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      counterEl.textContent = Math.round(target * eased).toLocaleString("en-US");
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ----------------------------------------------------------
     5. SCROLL-REVEAL ANIMATIONS
     ---------------------------------------------------------- */
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("reveal-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll(".counter").forEach(animateCounter);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );

  const statsBlock = document.querySelector(".hero-stats");
  if (statsBlock) counterObserver.observe(statsBlock);

  /* ----------------------------------------------------------
     6. NEWSLETTER FORM VALIDATION (frontend only)
     ---------------------------------------------------------- */
  const newsletterForm = document.getElementById("newsletterForm");
  const newsletterEmail = document.getElementById("newsletterEmail");
  const newsletterFeedback = document.getElementById("newsletterFeedback");

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = (newsletterEmail ? newsletterEmail.value : "").trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

      if (!emailPattern.test(email)) {
        newsletterFeedback.textContent = "Please enter a valid email address, e.g. you@example.com";
        newsletterFeedback.className = "newsletter-feedback mt-2 mb-0 error";
        newsletterEmail.focus();
        return;
      }

      newsletterFeedback.textContent = "Thank you for subscribing! Check your inbox for a welcome email.";
      newsletterFeedback.className = "newsletter-feedback mt-2 mb-0 ok";
      newsletterForm.reset();
    });
  }

  /* ----------------------------------------------------------
     7. BACK-TO-TOP BUTTON
     ---------------------------------------------------------- */
  const backToTop = document.getElementById("backToTop");

  function onScrollBackToTop() {
    if (backToTop) backToTop.classList.toggle("visible", window.scrollY > 500);
  }

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  window.addEventListener("scroll", () => {
    onScrollNav();
    onScrollBackToTop();
  }, { passive: true });
  onScrollNav();
  onScrollBackToTop();
})();
