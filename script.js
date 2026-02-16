// ==========================================
// PENGINAPAN SIMPANG EMPAT - MAIN SCRIPT
// Responsive & Cross-Browser Compatible
// ==========================================

(function () {
  "use strict";

  // DOM Elements
  const header = document.getElementById("header");
  const mobileMenuToggle = document.getElementById("mobileMenuToggle");
  const mainNav = document.getElementById("mainNav");
  const scrollTopBtn = document.getElementById("scrollTop");
  const bookingForm = document.getElementById("bookingForm");
  const navLinks = document.querySelectorAll(".nav-link");
  const dateInput = document.getElementById("checkin");

  // Initialize
  function init() {
    setupMobileMenu();
    setupScrollEffects();
    setupSmoothScroll();
    setupForm();
    setupAnimations();
    setupDateInput();
  }

  // Mobile Menu Toggle
  function setupMobileMenu() {
    if (!mobileMenuToggle || !mainNav) return;

    mobileMenuToggle.addEventListener("click", function () {
      const isExpanded = this.getAttribute("aria-expanded") === "true";
      this.setAttribute("aria-expanded", !isExpanded);
      this.classList.toggle("active");
      mainNav.classList.toggle("active");
      document.body.style.overflow = isExpanded ? "" : "hidden";
    });

    // Close menu when clicking on links
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (mainNav.classList.contains("active")) {
          mobileMenuToggle.click();
        }
      });
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (
        mainNav.classList.contains("active") &&
        !mainNav.contains(e.target) &&
        !mobileMenuToggle.contains(e.target)
      ) {
        mobileMenuToggle.click();
      }
    });
  }

  // Scroll Effects
  function setupScrollEffects() {
    let ticking = false;

    function updateScrollEffects() {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;

      // Header shadow
      if (header) {
        if (scrollY > 10) {
          header.style.boxShadow = "0 2px 20px rgba(0,0,0,0.1)";
        } else {
          header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
        }
      }

      // Scroll to top button
      if (scrollTopBtn) {
        if (scrollY > 500) {
          scrollTopBtn.classList.add("visible");
        } else {
          scrollTopBtn.classList.remove("visible");
        }
      }

      // Active nav link
      updateActiveNavLink();

      ticking = false;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          window.requestAnimationFrame(updateScrollEffects);
          ticking = true;
        }
      },
      { passive: true },
    );

    // Scroll to top functionality
    if (scrollTopBtn) {
      scrollTopBtn.addEventListener("click", function () {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      });
    }
  }

  // Update Active Navigation Link
  function updateActiveNavLink() {
    const sections = document.querySelectorAll("section[id]");
    const scrollY = window.pageYOffset + 100;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === "#" + sectionId) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  // Smooth Scroll
  function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const targetId = this.getAttribute("href");
        const target = document.querySelector(targetId);

        if (target) {
          const headerOffset = 80;
          const elementPosition = target.getBoundingClientRect().top;
          const offsetPosition =
            elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          });

          // Update URL without jumping
          if (history.pushState) {
            history.pushState(null, null, targetId);
          }
        }
      });
    });
  }

  // Form Handling
  function setupForm() {
    if (!bookingForm) return;

    bookingForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const formData = new FormData(this);
      const data = Object.fromEntries(formData);

      // Validation
      if (
        !data.nama ||
        !data.telepon ||
        !data.tipe ||
        !data.checkin ||
        !data.malam
      ) {
        alert("Mohon lengkapi semua field yang wajib diisi!");
        return;
      }

      // Format message for WhatsApp
      const message =
        `*Booking Penginapan Simpang Empat*%0A%0A` +
        `*Nama:* ${data.nama}%0A` +
        `*Telepon:* ${data.telepon}%0A` +
        `*Tipe Kamar:* ${data.tipe}%0A` +
        `*Check-in:* ${data.checkin}%0A` +
        `*Jumlah Malam:* ${data.malam}%0A` +
        `*Catatan:* ${data.catatan || "-"}`;

      // WhatsApp URL
      const phoneNumber = "6281234567890"; // Ganti dengan nomor Anda
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

      // Open WhatsApp
      window.open(whatsappUrl, "_blank");
    });
  }

  // Set minimum date for check-in
  function setupDateInput() {
    if (!dateInput) return;

    const today = new Date().toISOString().split("T")[0];
    dateInput.setAttribute("min", today);

    // Set default value to today
    dateInput.value = today;
  }

  // Intersection Observer for Animations
  function setupAnimations() {
    // Check if IntersectionObserver is supported
    if (!("IntersectionObserver" in window)) {
      // Fallback: show all elements immediately
      document.querySelectorAll(".room-card, .facility-item").forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      });
      return;
    }

    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe elements
    const animatedElements = document.querySelectorAll(
      ".room-card, .facility-item, .tentang-img, .tentang-text",
    );

    animatedElements.forEach((el, index) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
      el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
      observer.observe(el);
    });
  }

  // Handle Resize
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      // Close mobile menu on resize to desktop
      if (
        window.innerWidth > 768 &&
        mainNav &&
        mainNav.classList.contains("active")
      ) {
        mobileMenuToggle.click();
      }
    }, 250);
  });

  // Run initialization when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
