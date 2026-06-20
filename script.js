/* =================================================================
   COMPLEX ELECTRICAL — script.js  (vanilla JS, no dependencies)
   Handles: sticky/condensing header, mobile nav, scroll-in reveals,
   reviews carousel, client-side form validation + submit, footer year.
   ================================================================= */
(function () {
  "use strict";

  /* ----------  Current year in footer  ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ----------  Respect reduced-motion: pause hero video  ---------- */
  var heroVideo = document.querySelector(".hero__video");
  if (heroVideo && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroVideo.removeAttribute("autoplay");
    heroVideo.addEventListener("loadeddata", function () { heroVideo.pause(); });
    try { heroVideo.pause(); } catch (e) {}
  }

  /* ----------  Sticky header: condense on scroll  ---------- */
  var header = document.getElementById("header");
  var onScroll = function () {
    if (window.scrollY > 24) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ----------  Mobile nav drawer  ---------- */
  var hamburger = document.getElementById("hamburger");
  var nav = document.getElementById("nav");

  function closeNav() {
    nav.classList.remove("is-open");
    hamburger.classList.remove("is-active");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "Open menu");
  }
  function toggleNav() {
    var open = nav.classList.toggle("is-open");
    hamburger.classList.toggle("is-active", open);
    hamburger.setAttribute("aria-expanded", String(open));
    hamburger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (hamburger && nav) {
    hamburger.addEventListener("click", toggleNav);
    // Close the drawer after tapping a link
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });
    // Close on Escape
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
        hamburger.focus();
      }
    });
    // Close if resized up to desktop
    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) closeNav();
    });
  }

  /* ----------  Scroll-in reveal animations (IntersectionObserver)  ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    // Fallback: just show everything
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ----------  Reviews carousel  ----------
     Scrolls the track by "page" (however many cards fit in view).
     Recomputes on resize so it works at 1 / 2 / 3 cards per view.     */
  (function initCarousel() {
    var carousel = document.getElementById("reviews-carousel");
    var track = document.getElementById("reviews-track");
    var dotsWrap = document.getElementById("reviews-dots");
    if (!carousel || !track) return;

    var prevBtn = carousel.querySelector(".carousel__btn--prev");
    var nextBtn = carousel.querySelector(".carousel__btn--next");
    var slides = Array.prototype.slice.call(track.children);
    var page = 0;

    function perView() {
      if (!slides.length) return 1;
      var slideW = slides[0].getBoundingClientRect().width;
      var gap = parseFloat(getComputedStyle(track).gap) || 0;
      var viewW = track.parentElement.getBoundingClientRect().width;
      return Math.max(1, Math.round((viewW + gap) / (slideW + gap)));
    }
    function pageCount() {
      return Math.max(1, Math.ceil(slides.length / perView()));
    }

    function buildDots() {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = "";
      var count = pageCount();
      for (var i = 0; i < count; i++) {
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", "Go to review group " + (i + 1));
        (function (idx) {
          b.addEventListener("click", function () { goTo(idx); });
        })(i);
        dotsWrap.appendChild(b);
      }
    }

    function update() {
      var pv = perView();
      var maxPage = pageCount() - 1;
      if (page > maxPage) page = maxPage;

      // Move by one "page" worth of slides
      var slideW = slides[0].getBoundingClientRect().width;
      var gap = parseFloat(getComputedStyle(track).gap) || 0;
      var offset = page * pv * (slideW + gap);
      track.style.transform = "translateX(-" + offset + "px)";

      if (prevBtn) prevBtn.disabled = page <= 0;
      if (nextBtn) nextBtn.disabled = page >= maxPage;

      if (dotsWrap) {
        Array.prototype.forEach.call(dotsWrap.children, function (dot, i) {
          dot.classList.toggle("is-active", i === page);
        });
      }
    }

    function goTo(p) { page = p; update(); }
    function next() { if (page < pageCount() - 1) { page++; update(); } }
    function prev() { if (page > 0) { page--; update(); } }

    if (nextBtn) nextBtn.addEventListener("click", next);
    if (prevBtn) prevBtn.addEventListener("click", prev);

    // Rebuild on resize (debounced)
    var rT;
    window.addEventListener("resize", function () {
      clearTimeout(rT);
      rT = setTimeout(function () { buildDots(); update(); }, 150);
    });

    // Basic touch / swipe support
    var startX = 0, dragging = false;
    track.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; dragging = true; }, { passive: true });
    track.addEventListener("touchend", function (e) {
      if (!dragging) return;
      dragging = false;
      var dx = e.changedTouches[0].clientX - startX;
      if (dx < -45) next();
      else if (dx > 45) prev();
    }, { passive: true });

    buildDots();
    update();
  })();

  /* ----------  Quote form: validation + submit  ---------- */
  (function initForm() {
    var form = document.getElementById("quote-form");
    if (!form) return;

    var successBox = document.getElementById("form-success");
    var submitBtn = document.getElementById("submit-btn");

    var validators = {
      name: function (v) { return v.trim().length >= 2 || "Please enter your name."; },
      phone: function (v) {
        var digits = v.replace(/\D/g, "");
        return digits.length >= 10 || "Enter a valid phone number.";
      },
      email: function (v) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "Enter a valid email address.";
      },
      service: function (v) { return v !== "" || "Please choose a service."; }
    };

    function fieldWrap(input) { return input.closest(".form__field"); }
    function errorEl(name) { return form.querySelector('.form__error[data-for="' + name + '"]'); }

    function validateField(input) {
      var name = input.name;
      if (!validators[name]) return true;
      var result = validators[name](input.value);
      var wrap = fieldWrap(input);
      var err = errorEl(name);
      if (result === true) {
        wrap.classList.remove("has-error");
        if (err) err.textContent = "";
        return true;
      } else {
        wrap.classList.add("has-error");
        if (err) err.textContent = result;
        return false;
      }
    }

    // Validate on blur + clear error as the user fixes it
    form.querySelectorAll("input, select").forEach(function (input) {
      if (!validators[input.name]) return;
      input.addEventListener("blur", function () { validateField(input); });
      input.addEventListener("input", function () {
        if (fieldWrap(input).classList.contains("has-error")) validateField(input);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // Validate all required fields
      var valid = true;
      var firstBad = null;
      Object.keys(validators).forEach(function (name) {
        var input = form.elements[name];
        if (input && !validateField(input)) {
          valid = false;
          if (!firstBad) firstBad = input;
        }
      });
      if (!valid) { if (firstBad) firstBad.focus(); return; }

      // ---------- SUBMIT ----------
      // Sends via fetch() to the form's action="" endpoint (Formspree, Netlify,
      // or your own). If you'd rather let the browser POST normally, delete this
      // block and remove novalidate / e.preventDefault above.
      var action = form.getAttribute("action") || "";
      var data = new FormData(form);

      submitBtn.disabled = true;
      var originalText = submitBtn.textContent;
      submitBtn.textContent = "Sending…";

      var showSuccess = function () {
        form.querySelectorAll(".form__row, .form__field, .btn--block, .form__disclaimer")
          .forEach(function (el) { el.style.display = "none"; });
        if (successBox) {
          successBox.hidden = false;
          successBox.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      };
      var showError = function () {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        alert("Sorry — something went wrong sending your request. Please call us at (704) XXX-XXXX.");
      };

      // If no real endpoint is configured yet, just simulate success so the
      // demo works out of the box. Replace the action="" in index.html to go live.
      if (!action || action.indexOf("REPLACE") !== -1 || action === "#") {
        setTimeout(showSuccess, 600);
        return;
      }

      fetch(action, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (res) {
          if (res.ok) showSuccess();
          else showError();
        })
        .catch(showError);
    });
  })();
})();
