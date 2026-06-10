document.addEventListener('DOMContentLoaded', () => {
    const light = document.getElementById('floating-light');
    const body = document.body;
    const targetBlocks = document.querySelectorAll('.scroll-target');

    const fadeDuration = 400;
    const lightZIndex = 1000;
    let currentActiveIndex = -1;

    //смена темы

    // 1. При загрузке страницы проверяем, сохранена ли тема
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
    }

    // 2. Добавляем обработчик клика на огонёк
    light.addEventListener('click', () => {
        // Переключаем класс на body
        body.classList.toggle('dark-theme');

        // Сохраняем выбор пользователя
        if (body.classList.contains('dark-theme')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });





    light.style.transition = `opacity ${fadeDuration / 1000}s ease-in-out`;
    light.style.zIndex = lightZIndex;
    light.style.opacity = '0';
    light.style.pointerEvents = 'none';

    function updateLightPosition() {
        let newActiveBlock = null;
        let newActiveIndex = -1;
        const viewportCenterY = window.innerHeight / 2;

        for (let i = targetBlocks.length - 1; i >= 0; i--) {
            const block = targetBlocks[i];
            const rect = block.getBoundingClientRect();

            if (rect.top <= viewportCenterY && rect.bottom > 0) {
                newActiveBlock = block;
                newActiveIndex = i;
                break;
            }
        }

        if (!newActiveBlock) {
             for (let i = 0; i < targetBlocks.length; i++) {
                 const block = targetBlocks[i];
                 const rect = block.getBoundingClientRect();

                 if (rect.top < window.innerHeight && rect.bottom > 0) {
                     newActiveBlock = block;
                     newActiveIndex = i;
                     break;
                 }
             }
        }

        if (newActiveIndex !== currentActiveIndex) {
            light.style.opacity = '0';
            light.style.pointerEvents = 'none';

            setTimeout(() => {
                if (newActiveBlock) {
                    const rect = newActiveBlock.getBoundingClientRect();
                    const lightRect = light.getBoundingClientRect();
                    const targetTop = rect.top + window.scrollY + rect.height / 2 - lightRect.height / 2;
                    const offset = 40;
                    let targetLeft;

                    if (newActiveIndex % 2 === 0) {
                        targetLeft = rect.right + window.scrollX + offset;
                    } else {
                        targetLeft = rect.left + window.scrollX - lightRect.width - offset;
                    }

                    light.style.top = `${targetTop}px`;
                    light.style.left = `${targetLeft}px`;

                    requestAnimationFrame(() => {
                         light.style.opacity = '1';
                         light.style.pointerEvents = 'auto'; // Позволяем кликать по огоньку
                    });

                } else {
                    light.style.opacity = '0';
                    light.style.pointerEvents = 'none';
                }
                currentActiveIndex = newActiveIndex;
            }, fadeDuration);
        }
    }

    window.addEventListener('scroll', updateLightPosition);
    window.addEventListener('resize', updateLightPosition);

    updateLightPosition();
});