

  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');
  let currentIndex = 0;
  let intervalo;

  function mostrarSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
  }

  function siguienteSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    mostrarSlide(currentIndex);
  }

  function anteriorSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    mostrarSlide(currentIndex);
  }

  prevBtn.addEventListener('click', () => {
    anteriorSlide();
    reiniciarAutoSlide();
  });

  nextBtn.addEventListener('click', () => {
    siguienteSlide();
    reiniciarAutoSlide();
  });

  function iniciarAutoSlide() {
    intervalo = setInterval(siguienteSlide, 9000);
  }

  function reiniciarAutoSlide() {
    clearInterval(intervalo);
    iniciarAutoSlide();
  }

  iniciarAutoSlide();