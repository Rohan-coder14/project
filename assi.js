// Wait for page load
window.addEventListener("DOMContentLoaded", () => {
  // Image (3s) + text (4s) = 7s total wait, phir 3s aur pause = 10s
  setTimeout(() => {
    document.getElementById("firstPage").style.display = "none";
    document.getElementById("carousel").classList.remove("hidden");

    let slides = document.querySelectorAll(".slide");
    let current = 0;

    function showSlide(index) {
      slides.forEach((s, i) => {
        s.classList.remove("active");
        if (i === index) {
          s.classList.add("active");

          // Reset booklet animation for special slides
          if (s.dataset.type === "booklet") {
            let img = s.querySelector("img");
            img.style.animation = "none";
            img.offsetHeight; // force reflow
            img.style.animation = null;
          }
        }
      });
    }

    showSlide(current);

    setInterval(() => {
      current = (current + 1) % slides.length;
      showSlide(current);
    }, 3000); // 3 sec per slide
  }, 10000); 
  // 3s static image + 4s text fadeIn + 3s pause = 10s
});
