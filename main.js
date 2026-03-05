// document.addEventListener("DOMContentLoaded", () => {
//   const images = document.querySelectorAll(".photo-item img");
//   const lightbox = document.getElementById("lightbox");
//   const lightboxImg = document.querySelector(".lightbox-img");
//   const lightboxTitle = document.getElementById("lightbox-title");
//   const lightboxDesc = document.getElementById("lightbox-desc");
//   const closeBtn = document.querySelector(".close");

//   console.log(images); // phải >0

//   images.forEach((img) => {
//     img.addEventListener("click", () => {
//       lightbox.style.display = "flex";
//       lightboxImg.src = img.src;
//       lightboxTitle.textContent = img.dataset.title || "";
//       lightboxDesc.textContent = img.dataset.desc || "";
//     });
//   });

//   closeBtn.addEventListener("click", () => {
//     lightbox.style.display = "none";
//   });

//   lightbox.addEventListener("click", (e) => {
//     if (e.target === lightbox) {
//       lightbox.style.display = "none";
//     }
//   });
// });
// document.querySelectorAll(".photo-item img").forEach((img) => {
//   img.onload = () => {
//     if (img.naturalHeight > img.naturalWidth) {
//       img.parentElement.classList.add("tall");
//     }
//   };
// });

document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll(".photo-item img");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.querySelector(".lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const closeBtn = document.querySelector(".close");

  console.log(images); // phải >0

  images.forEach((img) => {
    /* ===== LIGHTBOX ===== */
    img.addEventListener("click", () => {
      lightbox.style.display = "flex";
      lightboxImg.src = img.src;
      lightboxTitle.textContent = img.dataset.title || "";
      lightboxDesc.textContent = img.dataset.desc || "";
    });

    /* ===== AUTO PHÂN LOẠI ẢNH DỌC ===== */
    if (img.complete) {
      checkOrientation(img);
    } else {
      img.onload = () => checkOrientation(img);
    }
  });

  function checkOrientation(img) {
    if (img.naturalHeight > img.naturalWidth) {
      img.parentElement.classList.add("tall");
    }
  }

  closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.style.display = "none";
    }
  });
});
