  const thumbnails = document.querySelectorAll(".thumbnail");
  const mainImage = document.querySelector(".main-image img");

  thumbnails.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      // সব thumbnail থেকে active class remove
      thumbnails.forEach((t) => t.classList.remove("active"));

      // clicked thumbnail এ active class যোগ করো
      thumb.classList.add("active");

      // main image এর src update করো
      const newImg = thumb.querySelector("img").src;
      mainImage.src = newImg;
    });
  });


  const expandableHeaders = document.querySelectorAll(".expandable-header");

  expandableHeaders.forEach((header) => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      const content = item.querySelector(".expandable-content");

      // অন্য সব section collapse করবে
      document.querySelectorAll(".expandable-item").forEach((i) => {
        if (i !== item) {
          i.classList.remove("active");
          i.querySelector(".expandable-content").style.maxHeight = null;
        }
      });

      // clicked item toggle হবে
      if (item.classList.contains("active")) {
        item.classList.remove("active");
        content.style.maxHeight = null;
      } else {
        item.classList.add("active");
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });

