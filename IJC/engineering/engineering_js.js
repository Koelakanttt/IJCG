document.addEventListener('DOMContentLoaded', () => {
    
    // --- Часть 1: Логика для фильтрации проектов ---
    const filterContainer = document.querySelector('.project-filters');
    const projectCards = document.querySelectorAll('.project-card-eng');

    if (filterContainer) {
        filterContainer.addEventListener('click', (event) => {
            if (!event.target.classList.contains('filter-btn')) {
                return;
            }

            const filterValue = event.target.getAttribute('data-filter');

            filterContainer.querySelector('.active').classList.remove('active');
            event.target.classList.add('active');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (filterValue === 'all' || filterValue === cardCategory) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // --- Часть 2: НОВАЯ логика для анимации прогресс-баров ---
    const progressBars = document.querySelectorAll('.progress-bar');

    const animateOnScroll = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const targetWidth = bar.getAttribute('data-width');
                
                // Устанавливаем целевую ширину, CSS transition сделает анимацию
                bar.style.width = targetWidth;

                // Отключаем наблюдение за этим элементом после анимации
                observer.unobserve(bar);
            }
        });
    };

    const observer = new IntersectionObserver(animateOnScroll, {
        root: null, // отслеживаем пересечение с viewport
        threshold: 0.5 // анимация начнется, когда 50% элемента видно
    });

    // Начинаем наблюдение за каждой полосой прогресса
    progressBars.forEach(bar => {
        observer.observe(bar);
    });
});