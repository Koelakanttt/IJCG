// Файл: game-carousel.js

document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll("#top-games .top-card");
    const nextButton = document.getElementById("next-button");
    const prevButton = document.getElementById("prev-button");

    if (cards.length === 0) return; // Если слайдов нет, ничего не делаем

    let currentIndex = 0;
    let autoPlayInterval;

    function showSlide(index, direction) {
        // Убираем класс 'active' со всех карточек
        cards.forEach(card => card.classList.remove('active', 'slide-in-from-right', 'slide-in-from-left', 'slide-out-to-left', 'slide-out-to-right'));

        const currentCard = cards[currentIndex];
        const nextCard = cards[index];

        // Определяем классы для анимации
        if (direction === 'next') {
            currentCard.classList.add('slide-out-to-left');
            nextCard.classList.add('slide-in-from-right');
        } else {
            currentCard.classList.add('slide-out-to-right');
            nextCard.classList.add('slide-in-from-left');
        }
        
        // Устанавливаем новый активный слайд
        nextCard.classList.add('active');
        currentIndex = index;
        
        // Сбрасываем и перезапускаем автопрокрутку
        resetAutoPlay();
    }

    function showNext() {
        const nextIndex = (currentIndex + 1) % cards.length;
        showSlide(nextIndex, 'next');
    }

    function showPrev() {
        const prevIndex = (currentIndex - 1 + cards.length) % cards.length;
        showSlide(prevIndex, 'prev');
    }

    function startAutoPlay() {
        autoPlayInterval = setInterval(showNext, 8000); // Меняем слайд каждые 8 секунд
    }

    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }

    // Навешиваем обработчики на кнопки
    nextButton.addEventListener("click", showNext);
    prevButton.addEventListener("click", showPrev);

    // Запускаем автопрокрутку
    startAutoPlay();
});