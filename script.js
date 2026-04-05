const slides = [
  {
    src: "assets/images/20260405_094736_6546339287491192757.jpg",
    title: "A Welcome on the Way In",
    description: "A warm banner at the stairwell sets the tone before the sanctuary opens into view."
  },
  {
    src: "assets/images/20260405_094805_362265849190086585.jpg",
    title: "Glass Doors at the Entrance",
    description: "The front doors catch the daylight just inside the church entrance."
  },
  {
    src: "assets/images/20260405_094841_215294103894581721.jpg",
    title: "Fellowship Hall Prepared",
    description: "Tables and chairs are set in place, ready for gathering later in the day."
  },
  {
    src: "assets/images/20260405_094908_3366800876261750795.jpg",
    title: "Welcome Desk and Entry",
    description: "The front entry feels warm and familiar, with flowers, windows, and a welcoming table."
  },
  {
    src: "assets/images/20260405_094937_8625006095367683692.jpg",
    title: "Steps Into the Main Hall",
    description: "A broad stair and spring décor lead from the entrance into the heart of the building."
  },
  {
    src: "assets/images/20260405_095028_1512162560056318116.jpg",
    title: "Quiet Seating Nook",
    description: "A small seating area offers a calm corner before entering the sanctuary."
  },
  {
    src: "assets/images/20260405_095105_8653234858713646469.jpg",
    title: "Spring Flowers Up Close",
    description: "Bright Easter flowers bring a fresh burst of color into the room."
  },
  {
    src: "assets/images/20260405_095300_332387358663998462.jpg",
    title: "He Is Beautiful",
    description: "A floral display and banner bring a soft Easter message into focus."
  },
  {
    src: "assets/images/20260405_095325_8743735047513159551.jpg",
    title: "Cross and Rail at the Front",
    description: "The front of the sanctuary is dressed with flowers, candles, and Easter color."
  },
  {
    src: "assets/images/20260405_095413_485482990580784690.jpg",
    title: "Windows in Sequence",
    description: "The stained glass panels read like a procession down the length of the church."
  },
  {
    src: "assets/images/20260405_095535_1843969939051822477.jpg",
    title: "Scripture on the Wall",
    description: "A close view of the sanctuary wall carries a steady promise alongside the cross."
  },
  {
    src: "assets/images/20260405_095607_6962601005813552829.jpg",
    title: "Fishers of Men",
    description: "Another wall display pairs carved imagery and words with the church’s brick backdrop."
  },
  {
    src: "assets/images/20260405_095648_5017864723131063769.jpg",
    title: "Sacred Art on Brick",
    description: "Religious artwork hangs against the brick wall, adding another layer to the church interior."
  },
  {
    src: "assets/images/20260405_095925_8798483502825475666.jpg",
    title: "Wide View of the Sanctuary",
    description: "A full look down the nave gathers the pews, stained glass, wood ceiling, and Easter setting into one frame."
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
