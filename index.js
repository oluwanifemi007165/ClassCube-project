const slides = document.querySelectorAll(".slide");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let index = 0;
const duration = 500; // ms

// Initial setup
slides.forEach((s, i) => {
  s.style.transition = `transform ${duration}ms ease, opacity ${duration}ms ease`;
  if (i === index) {
    s.classList.add("active");
    s.style.transform = "translateX(0)";
    s.style.opacity = "1";
    s.style.zIndex = "2";
  } else {
    s.style.transform = "translateX(100%)";
    s.style.opacity = "0";
    s.style.zIndex = "1";
  }
});

function animateSlide(newIndex, direction) {
  if (newIndex === index) return;

  const current = slides[index];
  const next = slides[newIndex];

  // Prepare next off-screen
  next.style.transition = "none";
  next.style.opacity = "1"; 
  next.style.zIndex = "3";

  // 🔄 swapped directions here
  if (direction === "next") {
    next.style.transform = "translateX(-100%)"; // come from left
  } else {
    next.style.transform = "translateX(100%)";  // come from right
  }

  void next.offsetWidth; // reflow

  // Animate both
  next.style.transition = `transform ${duration}ms ease`;
  current.style.transition = `transform ${duration}ms ease`;

  if (direction === "next") {
    current.style.transform = "translateX(100%)"; // move out right
  } else {
    current.style.transform = "translateX(-100%)"; // move out left
  }

  next.style.transform = "translateX(0)";

  // After animation: cleanup
  current.addEventListener("transitionend", function handler() {
    current.style.opacity = "0";
    current.style.zIndex = "1";
    next.style.zIndex = "2";

    slides.forEach(s => s.classList.remove("active"));
    next.classList.add("active");

    current.removeEventListener("transitionend", handler);
  });

  index = newIndex;
}

nextBtn.addEventListener("click", () => {
  const newIndex = (index + 1) % slides.length;
  animateSlide(newIndex, "next");
});

prevBtn.addEventListener("click", () => {
  const newIndex = (index - 1 + slides.length) % slides.length;
  animateSlide(newIndex, "prev");
});
