const slides = [...document.querySelectorAll(".slide")];
const tabs = [...document.querySelectorAll(".tab")];

let current = 0;

function showSlide(index) {
  current = Math.max(0, Math.min(index, slides.length - 1));

  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === current);
  });

  const section = slides[current].dataset.section;

  tabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.tab === section);
  });

  document.getElementById("counter").textContent =
    `${String(current + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
}

document.getElementById("next").addEventListener("click", () => {
  showSlide(current + 1);
});

document.getElementById("prev").addEventListener("click", () => {
  showSlide(current - 1);
});

tabs.forEach((tab) => {
  tab.addEventListener("click", (e) => {
    e.preventDefault();

    const section = Number(tab.dataset.tab);
    const target = slides.findIndex(
      (slide) => Number(slide.dataset.section) === section,
    );

    if (target !== -1) showSlide(target);
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight" || e.key === " ") {
    e.preventDefault();
    showSlide(current + 1);
  }

  if (e.key === "ArrowLeft") {
    showSlide(current - 1);
  }

  if (e.key === "Home") showSlide(0);
  if (e.key === "End") showSlide(slides.length - 1);
});

showSlide(0);
