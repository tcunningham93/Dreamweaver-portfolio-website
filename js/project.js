document.addEventListener("DOMContentLoaded", function () {
  const projectMedia = {
    website: {
      slides: [
        "images/website.png",
        "images/website-2.png",
        "images/website-3.png",
        "images/website-4.png"
      ],
      titles: [
        "Website 1.0 - Hero and Cards",
        "Website 1.0 - Bio, Hobbies and Education",
        "Website 1.0 - Dreamweaver Split View",
        "Website 1.0 - Custom CSS Rules"
      ]
    },
    mockups: {
      slides: [
        "images/mockUps.png",
        "images/mockUps-2.png",
        "images/mockUps-3.png",
        "images/mockUps-4.png",
        "images/mockUps-5.png",
        "images/mockUps-6.png"
      ],
      titles: [
        "Favorite City Tours - Hero and Search Bar",
        "Favorite City Tours - Destination Cards",
        "Favorite City Tours - Why Choose Us",
        "Favorite City Tours - Traveler Reviews",
        "Favorite City Tours - Responsive Artboards",
        "Favorite City Tours - Full Layout Flow"
      ]
    },
    templates: {
      slides: [
        "images/template.png",
        "images/Template-2.png",
        "images/template-3.png",
        "images/template-4.png",
        "images/template-5.png"
      ],
      titles: [
        "Favorite City Tour Template - Header and Banner",
        "Favorite City Tour Template - Carousel and Features",
        "Favorite City Tour Template - Three-Column Cards",
        "Favorite City Tour Template - Media List Layout",
        "Favorite City Tour Template - Dreamweaver DWT Code"
      ]
    }
  };

  const galleries = Array.from(document.querySelectorAll(".project-gallery"));
  const lightbox = document.getElementById("projectLightbox");
  if (!lightbox) return;

  const lightboxImg = lightbox.querySelector(".lightbox-img");
  const lightboxCaption = lightbox.querySelector(".lightbox-caption");
  const closeBtn = lightbox.querySelector(".lightbox-close");
  const backdrop = lightbox.querySelector(".lightbox-backdrop");
  const lbPrev = lightbox.querySelector(".lightbox-prev");
  const lbNext = lightbox.querySelector(".lightbox-next");

  let activeGalleryIndex = 0;
  let activeSlideIndex = 0;

  const galleryStates = galleries.map((gallery, gIdx) => {
    const key = gallery.dataset.project;
    const media = projectMedia[key] || { slides: [], titles: [] };
    const slides = media.slides;
    const titles = media.titles;
    const imgEl = gallery.querySelector(".gallery-img");
    const frameEl = gallery.querySelector(".gallery-frame");
    const dotsWrap = gallery.querySelector(".gallery-dots");
    const prevBtn = gallery.querySelector(".gallery-prev");
    const nextBtn = gallery.querySelector(".gallery-next");

    let currentIndex = 0;
    let timerId = null;

    if (slides.length > 0 && imgEl) {
      imgEl.src = slides[0];
      imgEl.alt = titles[0] || imgEl.alt;
    }

    const dots = slides.map((_, sIdx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "gallery-dot" + (sIdx === 0 ? " active" : "");
      dot.setAttribute("aria-label", "Go to image " + (sIdx + 1));
      dot.addEventListener("click", () => {
        goToSlide(sIdx);
        restartAutoScroll();
      });
      dotsWrap.appendChild(dot);
      return dot;
    });

    function goToSlide(idx) {
      if (!slides.length || !imgEl) return;
      currentIndex = (idx + slides.length) % slides.length;
      imgEl.style.opacity = "0.35";
      setTimeout(() => {
        imgEl.src = slides[currentIndex];
        imgEl.alt = titles[currentIndex] || imgEl.alt;
        imgEl.style.opacity = "1";
      }, 140);
      dots.forEach((d, i) => d.classList.toggle("active", i === currentIndex));
      if (gIdx === activeGalleryIndex && lightbox.classList.contains("is-open")) {
        activeSlideIndex = currentIndex;
        syncLightbox();
      }
    }

    function startAutoScroll() {
      stopAutoScroll();
      if (slides.length > 1) {
        timerId = setInterval(() => goToSlide(currentIndex + 1), 3500);
      }
    }

    function stopAutoScroll() {
      if (timerId) clearInterval(timerId);
    }

    function restartAutoScroll() {
      stopAutoScroll();
      startAutoScroll();
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        goToSlide(currentIndex - 1);
        restartAutoScroll();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        goToSlide(currentIndex + 1);
        restartAutoScroll();
      });
    }

    if (frameEl) {
      frameEl.addEventListener("click", () => {
        openLightbox(gIdx, currentIndex);
      });
    }

    gallery.addEventListener("mouseenter", stopAutoScroll);
    gallery.addEventListener("mouseleave", startAutoScroll);

    startAutoScroll();

    return {
      slides,
      titles,
      goToSlide
    };
  });

  function syncLightbox() {
    const state = galleryStates[activeGalleryIndex];
    if (!state || !state.slides.length) return;
    lightboxImg.src = state.slides[activeSlideIndex];
    lightboxImg.alt = state.titles[activeSlideIndex] || "";
    lightboxCaption.textContent = state.titles[activeSlideIndex] || "";
  }

  function openLightbox(gIdx, sIdx) {
    activeGalleryIndex = gIdx;
    activeSlideIndex = sIdx;
    syncLightbox();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  closeBtn.addEventListener("click", closeLightbox);
  backdrop.addEventListener("click", closeLightbox);

  lbPrev.addEventListener("click", () => {
    const state = galleryStates[activeGalleryIndex];
    if (!state || !state.slides.length) return;
    const nextIdx = (activeSlideIndex - 1 + state.slides.length) % state.slides.length;
    state.goToSlide(nextIdx);
  });

  lbNext.addEventListener("click", () => {
    const state = galleryStates[activeGalleryIndex];
    if (!state || !state.slides.length) return;
    const nextIdx = (activeSlideIndex + 1) % state.slides.length;
    state.goToSlide(nextIdx);
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") lbPrev.click();
    if (e.key === "ArrowRight") lbNext.click();
  });
});