let currentSlide = 0;
  const slides = document.querySelectorAll("#bannerSlider .slide");
  const dotsContainer = document.getElementById("dots");

  // Create dots
  slides.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.classList = "dot w-3 h-3 bg-gray-400 rounded-full cursor-pointer inline-block";
    dot.onclick = () => showSlide(i);
    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll("#dots .dot");

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.add("hidden");
      dots[i].classList.remove("bg-yellow-600");
      if (i === index) {
        slide.classList.remove("hidden");
        dots[i].classList.add("bg-yellow-600");
      }
    });
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
  }

  // Auto rotate every 5s
  setInterval(nextSlide, 5000);

  // Initialize first slide
  showSlide(currentSlide);