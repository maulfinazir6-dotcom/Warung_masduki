/* ==========================================================================
   SCRIPT INTERAKSI WEBSITE WARUNG MASDUKI
   Vanilla JavaScript murni tanpa framework dan tanpa backend.
   Fitur:
   1. Menu navigasi hamburger responsif (buka, tutup, otomatis tutup saat pilih menu)
   2. Penanda menu aktif & bayangan header saat halaman digulir
   3. Accordion Tanya Jawab Singkat
   4. Lightbox pratinjau galeri etalase (dukungan mouse & keyboard)
   5. Validasi formulir pesan & pengalihan ke WhatsApp (wa.me)
   6. Animasi muncul halus yang menghormati prefers-reduced-motion
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  var WA_NUMBER = "6285727443661";

  /* ------------------------------------------------------------------------
     1. MENU NAVIGASI HAMBURGER RESPONSIF (WAJIB)
     ------------------------------------------------------------------------ */
  var header = document.querySelector(".site-header");
  var navToggle = document.getElementById("navToggle");
  var navMenu = document.getElementById("navMenu");
  var navLinks = document.querySelectorAll(".nav-link");

  function closeMenu() {
    if (!navToggle || !navMenu) return;
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Buka menu navigasi");
  }

  function toggleMenu() {
    if (!navToggle || !navMenu) return;
    var isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
      "aria-label",
      isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
    );
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", toggleMenu);

    // Menutup menu otomatis setelah pengguna memilih salah satu tautan
    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    // Menutup menu jika pengguna klik di luar area header
    document.addEventListener("click", function (event) {
      if (
        navMenu.classList.contains("is-open") &&
        header &&
        !header.contains(event.target)
      ) {
        closeMenu();
      }
    });

    // Menutup menu dengan tombol Escape
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        closeMenu();
        navToggle.focus();
      }
    });

    // Menutup menu jika layar diperbesar ke ukuran desktop
    window.addEventListener("resize", function () {
      if (window.innerWidth > 960 && navMenu.classList.contains("is-open")) {
        closeMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. EFEK SCROLL HEADER & PENANDA MENU AKTIF
     ------------------------------------------------------------------------ */
  var sections = document.querySelectorAll("main section[id]");

  function handleScroll() {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }

    var scrollPosition = window.scrollY + 130;
    var currentId = "";

    sections.forEach(function (section) {
      if (section.offsetTop <= scrollPosition) {
        currentId = section.getAttribute("id") || "";
      }
    });

    // Pastikan bagian terakhir (Kontak) tetap aktif saat halaman digulir mentok ke bawah
    var atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 24;
    if (atBottom && sections.length) {
      currentId = sections[sections.length - 1].getAttribute("id") || currentId;
    }

    navLinks.forEach(function (link) {
      var target = link.getAttribute("href");
      link.classList.toggle("is-active", target === "#" + currentId);
    });
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* ------------------------------------------------------------------------
     3. ACCORDION TANYA JAWAB SINGKAT (BAGIAN KEUNGGULAN)
     ------------------------------------------------------------------------ */
  var faqButtons = document.querySelectorAll(".faq-trigger");

  faqButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var expanded = button.getAttribute("aria-expanded") === "true";
      var panelId = button.getAttribute("aria-controls");
      var panel = panelId ? document.getElementById(panelId) : null;

      button.setAttribute("aria-expanded", String(!expanded));
      if (panel) {
        panel.hidden = expanded;
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. LIGHTBOX PRATINJAU GALERI (ELEMEN TAMBAHAN)
     ------------------------------------------------------------------------ */
  var galleryButtons = Array.prototype.slice.call(
    document.querySelectorAll(".gallery-btn")
  );
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxCaption = document.getElementById("lightboxCaption");
  var lightboxCounter = document.getElementById("lightboxCounter");
  var lightboxClose = document.getElementById("lightboxClose");
  var lightboxPrev = document.getElementById("lightboxPrev");
  var lightboxNext = document.getElementById("lightboxNext");

  var activeGalleryIndex = 0;
  var lastFocusedElement = null;

  function renderLightbox(index) {
    if (!galleryButtons.length || !lightboxImg || !lightboxCaption) return;
    activeGalleryIndex =
      (index + galleryButtons.length) % galleryButtons.length;
    var img = galleryButtons[activeGalleryIndex].querySelector("img");
    if (!img) return;

    lightboxImg.src = img.getAttribute("src") || "";
    lightboxImg.alt = img.getAttribute("alt") || "";
    lightboxCaption.textContent = img.getAttribute("alt") || "";

    if (lightboxCounter) {
      lightboxCounter.textContent =
        activeGalleryIndex + 1 + " / " + galleryButtons.length;
    }
  }

  function openLightbox(index) {
    if (!lightbox) return;
    lastFocusedElement = document.activeElement;
    renderLightbox(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxClose) {
      lightboxClose.focus();
    }
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  if (lightbox && galleryButtons.length) {
    galleryButtons.forEach(function (btn, idx) {
      btn.addEventListener("click", function () {
        openLightbox(idx);
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }

    lightbox.querySelectorAll("[data-lightbox-close]").forEach(function (el) {
      el.addEventListener("click", closeLightbox);
    });

    if (lightboxPrev) {
      lightboxPrev.addEventListener("click", function () {
        renderLightbox(activeGalleryIndex - 1);
      });
    }

    if (lightboxNext) {
      lightboxNext.addEventListener("click", function () {
        renderLightbox(activeGalleryIndex + 1);
      });
    }

    document.addEventListener("keydown", function (event) {
      if (lightbox.hidden) return;
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        renderLightbox(activeGalleryIndex - 1);
      } else if (event.key === "ArrowRight") {
        renderLightbox(activeGalleryIndex + 1);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. VALIDASI FORMULIR PESAN & BUKA WHATSAPP (WAJIB)
     Aturan:
     - Nama minimal 3 huruf ("Nama minimal 3 huruf.")
     - Pesan minimal 10 karakter ("Pesan minimal 10 karakter.")
     - Membuka https://wa.me/6285727443661?text=... tanpa backend
     ------------------------------------------------------------------------ */
  var waForm = document.getElementById("waForm");
  var inputNama = document.getElementById("inputNama");
  var inputPesan = document.getElementById("inputPesan");
  var errorNama = document.getElementById("errorNama");
  var errorPesan = document.getElementById("errorPesan");
  var formStatus = document.getElementById("formStatus");

  function validateNama() {
    var value = inputNama.value.trim();
    var letterCount = (value.match(/[a-zA-Z\u00C0-\u024F]/g) || []).length;
    if (letterCount < 3) {
      errorNama.textContent = "Nama minimal 3 huruf.";
      inputNama.setAttribute("aria-invalid", "true");
      return false;
    }
    errorNama.textContent = "";
    inputNama.setAttribute("aria-invalid", "false");
    return true;
  }

  function validatePesan() {
    var value = inputPesan.value.trim();
    if (value.length < 10) {
      errorPesan.textContent = "Pesan minimal 10 karakter.";
      inputPesan.setAttribute("aria-invalid", "true");
      return false;
    }
    errorPesan.textContent = "";
    inputPesan.setAttribute("aria-invalid", "false");
    return true;
  }

  if (waForm && inputNama && inputPesan) {
    // Hapus pesan error seketika ketika pengguna memperbaiki isiannya
    inputNama.addEventListener("input", function () {
      if (errorNama.textContent) validateNama();
    });

    inputPesan.addEventListener("input", function () {
      if (errorPesan.textContent) validatePesan();
    });

    waForm.addEventListener("submit", function (event) {
      event.preventDefault();
      formStatus.textContent = "";

      var namaValid = validateNama();
      var pesanValid = validatePesan();

      if (!namaValid) {
        inputNama.focus();
        return;
      }

      if (!pesanValid) {
        inputPesan.focus();
        return;
      }

      var nama = inputNama.value.trim();
      var pesan = inputPesan.value.trim();
      var teksWa =
        "Halo Warung Masduki, saya " + nama + ". " + pesan;
      var urlWa =
        "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(teksWa);

      formStatus.textContent = "Membuka WhatsApp dengan pesan Anda...";
      // Membuka tab baru tanpa memicu pengalihan ganda di tab utama
      var popup = window.open(urlWa, "_blank");
      if (popup) {
        popup.opener = null;
      } else {
        window.location.href = urlWa;
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. ANIMASI REVEAL HALUS SAAT SCROLL
     ------------------------------------------------------------------------ */
  var revealElements = document.querySelectorAll(".reveal");
  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  }
});
