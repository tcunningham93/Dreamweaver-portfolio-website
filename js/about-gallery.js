document.addEventListener("DOMContentLoaded", function () {
  const gallery = document.querySelector(".marquee-gallery");
  const modalEl = document.getElementById("photoLightboxModal");
  const modalImg = document.getElementById("photoLightboxImg");
  const modalCaption = document.getElementById("photoLightboxCaption");

  if (!gallery || !modalEl || !modalImg || typeof bootstrap === "undefined") return;

  const lightboxModal = bootstrap.Modal.getOrCreateInstance(modalEl);

  gallery.addEventListener("click", function (event) {
    const slide = event.target.closest(".marquee-slide");
    if (!slide) return;

    const thumbImg = slide.querySelector("img");
    const fullSrc = slide.getAttribute("data-full-src") || (thumbImg ? thumbImg.src : "");
    const captionText = slide.getAttribute("data-caption") || (thumbImg ? thumbImg.alt : "Photo Preview");
    const altText = (thumbImg && thumbImg.alt) ? thumbImg.alt : captionText;

    if (!fullSrc) return;

    modalImg.src = fullSrc;
    modalImg.alt = altText;
    if (modalCaption) {
      modalCaption.textContent = captionText;
    }

    lightboxModal.show();
  });
});// JavaScript Document