document.addEventListener('DOMContentLoaded', () => {

    // Функция для анимации числа
    function animateValue(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            let currentValue = Math.floor(progress * (end - start) + start);

            // Форматирование для больших чисел (миллионы)
            if (end === 5000000) {
                 if (currentValue >= 1000000) {
                    element.innerHTML = `${(currentValue / 1000000).toFixed(1)}M+ ₽`;
                } else {
                    element.innerHTML = `${currentValue.toLocaleString('ru-RU')} ₽`;
                }
            } else {
                 element.innerHTML = `${currentValue}+`;
            }

            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                 // Убедимся, что в конце стоит точное значение
                 if (end === 5000000) {
                     element.innerHTML = '5M+ ₽';
                 } else {
                     element.innerHTML = `${end}+`;
                 }
            }
        };
        window.requestAnimationFrame(step);
    }

    // Intersection Observer для отслеживания появления блока
    const statsSection = document.getElementById('statistics');
    if (statsSection) {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                // Если секция появилась в области видимости
                if (entry.isIntersecting) {
                    const statNumbers = entry.target.querySelectorAll('[data-target]');
                    statNumbers.forEach(numElement => {
                        const target = parseInt(numElement.getAttribute('data-target'), 10);
                        animateValue(numElement, 0, target, 2000); // Анимация в течение 2 секунд
                    });
                    // Отключаем наблюдение после первого срабатывания, чтобы анимация не повторялась
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 }); // Сработает, когда 50% элемента видно

        observer.observe(statsSection);
    }
});