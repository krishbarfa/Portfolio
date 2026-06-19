function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}

const lightbox = document.querySelector("#lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const lightboxBack = document.querySelector(".lightbox-back");
const galleryImages = document.querySelectorAll(".photo-gallery img");

function openLightbox(image) {
  lightboxImg.src = image.src;
  lightboxImg.alt = image.alt || "Selected portfolio still";
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImg.src = "";
  document.body.style.overflow = "";
}

galleryImages.forEach((image) => {
  image.addEventListener("click", () => openLightbox(image));
});

lightboxBack.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.classList.contains("open")) {
    closeLightbox();
  }
});
