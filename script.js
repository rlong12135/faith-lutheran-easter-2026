const slides = [
  {
    src: "assets/images/20260405_094736_6546339287491192757.jpg",
    title: "A Welcome on the Way In",
    description: "A warm banner at the stairwell sets the tone before the sanctuary opens into view."
  },
  {
    src: "assets/images/20260405_094805_362265849190086585.jpg",
    title: "Color at the Entrance",
    description: "Floral Easter details and bright cloths frame the first moments inside."
  },
  {
    src: "assets/images/20260405_094841_215294103894581721.jpg",
    title: "Aisle Toward the Front",
    description: "The sanctuary opens gradually, balancing stained glass, wood, and morning light."
  },
  {
    src: "assets/images/20260405_094908_3366800876261750795.jpg",
    title: "Pews and Windows",
    description: "Rows of pews draw the eye toward the color and story carried in the glass."
  },
  {
    src: "assets/images/20260405_094937_8625006095367683692.jpg",
    title: "Easter Details Up Front",
    description: "The chancel and floral arrangements anchor the celebration with spring color."
  },
  {
    src: "assets/images/20260405_095028_1512162560056318116.jpg",
    title: "Stained Glass Along the Side",
    description: "The side wall glows with blues and greens as the sanctuary fills with light."
  },
  {
    src: "assets/images/20260405_095105_8653234858713646469.jpg",
    title: "Looking Across the Nave",
    description: "A side perspective shows the rhythm of wood arches and vivid windows."
  },
  {
    src: "assets/images/20260405_095300_332387358663998462.jpg",
    title: "Front and Center",
    description: "The altar, organ pipes, and Easter flowers come into full view."
  },
  {
    src: "assets/images/20260405_095325_8743735047513159551.jpg",
    title: "Sanctuary From the Center Aisle",
    description: "A centered view emphasizes the symmetry and warmth of the room."
  },
  {
    src: "assets/images/20260405_095413_485482990580784690.jpg",
    title: "Windows in Sequence",
    description: "The stained glass panels read like a procession down the length of the church."
  },
  {
    src: "assets/images/20260405_095535_1843969939051822477.jpg",
    title: "A Quiet Easter Corner",
    description: "An intimate angle captures the empty pews before the full movement of the day."
  },
  {
    src: "assets/images/20260405_095607_6962601005813552829.jpg",
    title: "Flowers and Cross",
    description: "The Easter arrangement and cross draw the eye to the center of worship."
  },
  {
    src: "assets/images/20260405_095648_5017864723131063769.jpg",
    title: "Full Sanctuary Panorama",
    description: "A wide view gathers wood, light, stained glass, and the front of the sanctuary into one frame."
  },
  {
    src: "assets/images/20260405_095925_8798483502825475666.jpg",
    title: "Looking Toward the Altar",
    description: "The longest view of the room brings the Easter morning atmosphere together."
  }
];

const slideImage = document.getElementById("slideImage");
const slideTitle = document.getElementById("slideTitle");
const slideDescription = document.getElementById("slideDescription");
const slideCounter = document.getElementById("slideCounter");
const progressBar = document.getElementById("progressBar");
const thumbStrip = document.getElementById("thumbStrip");
const prevSlide = document.getElementById("prevSlide");
const nextSlide = document.getElementById("nextSlide");
const toggleAutoplay = document.getElementById("toggleAutoplay");

let currentIndex = 0;
let autoplay = true;
let timerId;

function renderThumbs() {
  slides.forEach((slide, index) => {
    const button = document.createElement("button");
    button.className = "thumb-button";
    button.type = "button";
    button.setAttribute("aria-label", `Show slide ${index + 1}`);
    button.dataset.index = String(index);

    const image = document.createElement("img");
    image.src = slide.src;
    image.alt = "";
    button.appendChild(image);

    button.addEventListener("click", () => {
      goToSlide(index);
      restartAutoplay();
    });

    thumbStrip.appendChild(button);
  });
}

function updateSlide(index) {
  currentIndex = (index + slides.length) % slides.length;
  const slide = slides[currentIndex];

  slideImage.classList.remove("is-visible");
  slideImage.onload = () => slideImage.classList.add("is-visible");
  slideImage.src = slide.src;
  slideImage.alt = slide.title;
  slideTitle.textContent = slide.title;
  slideDescription.textContent = slide.description;
  slideCounter.textContent = `${currentIndex + 1} / ${slides.length}`;
  progressBar.style.width = `${((currentIndex + 1) / slides.length) * 100}%`;

  [...thumbStrip.children].forEach((button, thumbIndex) => {
    button.classList.toggle("is-active", thumbIndex === currentIndex);
  });
}

function goToSlide(index) {
  updateSlide(index);
}

function next() {
  updateSlide(currentIndex + 1);
}

function previous() {
  updateSlide(currentIndex - 1);
}

function startAutoplay() {
  if (!autoplay) {
    return;
  }
  stopAutoplay();
  timerId = window.setInterval(next, 4800);
}

function stopAutoplay() {
  if (timerId) {
    window.clearInterval(timerId);
    timerId = undefined;
  }
}

function restartAutoplay() {
  if (autoplay) {
    startAutoplay();
  }
}

prevSlide.addEventListener("click", () => {
  previous();
  restartAutoplay();
});

nextSlide.addEventListener("click", () => {
  next();
  restartAutoplay();
});

toggleAutoplay.addEventListener("click", () => {
  autoplay = !autoplay;
  toggleAutoplay.textContent = autoplay ? "Pause Autoplay" : "Resume Autoplay";
  if (autoplay) {
    startAutoplay();
  } else {
    stopAutoplay();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    next();
    restartAutoplay();
  } else if (event.key === "ArrowLeft") {
    previous();
    restartAutoplay();
  }
});

renderThumbs();
updateSlide(0);
startAutoplay();
