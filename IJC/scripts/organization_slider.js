
document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll('.project-slide');
  let current = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
  }



  document.getElementById('next-project').addEventListener('click', () => {
    current = (current + 1) % slides.length;
    showSlide(current);
  });

  showSlide(current); // Показываем первый слайд при загрузке
});
