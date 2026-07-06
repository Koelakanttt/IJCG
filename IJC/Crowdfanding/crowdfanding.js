// --- Каталог проектов ---
// Данные те же, что в directionsModal.js на главной, + цели сборов.
// Категории (slug) совпадают с data-filter кнопок и параметром ?filter= в URL.

const CATEGORY_NAMES = {
    education: 'Образование',
    games: 'Игры',
    documentary: 'Документалистика',
    podcasts: 'Подкасты',
    technologies: 'Технологии',
    engineering: 'Инженерия',
};

const PROJECTS = [
    // Образование
    { title: 'Квантовый Скачок', category: 'education', image: '../Projects/QuantDash/quant.png',
      description: 'Интерактивная платформа для изучения физики через симуляции.', raised: 210000, goal: 350000 },
    { title: 'Код для Всех', category: 'education', image: '../Projects/CodeForAll/python.png',
      description: 'Бесплатные онлайн-курсы по основам Python и веб-разработки.', raised: 98000, goal: 150000 },
    { title: 'История в AR', category: 'education', image: '../Projects/HistoryAR/history.png',
      description: 'Приложение дополненной реальности для оживления уроков истории.', raised: 45000, goal: 250000 },

    // Игры
    { title: 'Легенды Эфирии', category: 'games', image: '../Projects/PixelRpg/rpg.png',
      description: 'Пиксельная RPG, вдохновлённая классикой 90-х, с нелинейным сюжетом.', raised: 412000, goal: 500000 },
    { title: 'Хроники Пустоши', category: 'games', image: '../Projects/ApocalypseGame/apocalypse.png',
      description: 'Стратегия в реальном времени в постапокалиптическом мире.', raised: 156000, goal: 400000 },
    { title: 'Головоломки Мастера', category: 'games', image: '../Projects/LogicGame/logic.png',
      description: 'Минималистичная игра с сотнями уровней, развивающая логику.', raised: 87000, goal: 100000 },

    // Документалистика
    { title: 'Голос Периферии', category: 'documentary', image: '../Projects/Golos pereferii/village.png',
      description: 'Подкаст-фильм о жителях малых городов, которые меняют мир вокруг себя.', raised: 284900, goal: 300000 },
    { title: 'Забытые Ремёсла', category: 'documentary', image: '../Projects/Remeslo/remeslo.png',
      description: 'Серия короткометражек о мастерах, сохраняющих народные традиции.', raised: 132000, goal: 220000 },
    { title: 'Покорители Вершин', category: 'documentary', image: '../Projects/Mountains/mountains.png',
      description: 'Фильм об альпинистах, исследующих неизведанные маршруты Кавказа.', raised: 178000, goal: 350000 },

    // Подкасты
    { title: 'Науч-Поп', category: 'podcasts', image: '../Projects/Podcasts/podcasts1.png',
      description: 'Еженедельный подкаст, где учёные просто говорят о сложном.', raised: 64000, goal: 120000 },
    { title: 'Книжный Шкаф', category: 'podcasts', image: '../Projects/Podcasts/podcasts2.png',
      description: 'Обсуждение новинок и классики литературы с известными критиками.', raised: 51000, goal: 90000 },
    { title: 'Цифровые Истории', category: 'podcasts', image: '../Projects/Podcasts/podcasts3.png',
      description: 'Рассказы о том, как технологии меняют жизнь обычных людей.', raised: 39000, goal: 110000 },

    // Технологии
    { title: 'Умный дом своими руками', category: 'technologies', image: '../Projects/smarthome/smart_home.png',
      description: 'Доступные модули автоматизации дома с открытым исходным кодом.', raised: 120000, goal: 200000 },
    { title: 'Нейро-помощник', category: 'technologies', image: '../Projects/AIhelper/aihelper.png',
      description: 'Сервис на основе ИИ для помощи в написании и редактировании текстов.', raised: 245000, goal: 400000 },
    { title: 'Зелёная Энергия', category: 'technologies', image: '../Projects/GreenEnergy/greenenergy.png',
      description: 'Прототип портативного ветрогенератора для зарядки устройств.', raised: 95000, goal: 100000 },

    // Инженерия
    { title: '3D-Протез', category: 'engineering', image: '../Projects/protez/protez.png',
      description: 'Кастомизируемые и доступные протезы, напечатанные на 3D-принтере.', raised: 170000, goal: 200000 },
    { title: 'Агродрон', category: 'engineering', image: '../Projects/DroneFarm/drone.png',
      description: 'Беспилотник для мониторинга полей и точечного внесения удобрений.', raised: 300000, goal: 500000 },
    { title: 'Экзоскелет «Атлант»', category: 'engineering', image: '../Projects/AtlantSkelet/atlant.png',
      description: 'Облегчённый экзоскелет для помощи людям, восстанавливающимся после травм.', raised: 520000, goal: 900000 },
];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('catalog-grid');
    const filterContainer = document.getElementById('catalog-filters');
    const counter = document.getElementById('projects-counter');
    const sortSelect = document.getElementById('sort-select');

    let currentFilter = 'all';
    let currentSort = 'progress';

    // Поддержка прямых ссылок вида Crowdfanding.html?filter=games (из меню в шапке)
    const urlFilter = new URLSearchParams(window.location.search).get('filter');
    if (urlFilter && CATEGORY_NAMES[urlFilter]) {
        currentFilter = urlFilter;
        const activeBtn = filterContainer.querySelector('.active');
        if (activeBtn) activeBtn.classList.remove('active');
        const target = filterContainer.querySelector(`[data-filter="${urlFilter}"]`);
        if (target) target.classList.add('active');
    }

    const formatRub = (n) => n.toLocaleString('ru-RU') + ' ₽';
    const progressOf = (p) => Math.min(100, Math.round((p.raised / p.goal) * 100));

    function render() {
        let items = currentFilter === 'all'
            ? [...PROJECTS]
            : PROJECTS.filter(p => p.category === currentFilter);

        items.sort((a, b) => {
            if (currentSort === 'progress') return progressOf(b) - progressOf(a);
            if (currentSort === 'raised') return b.raised - a.raised;
            return a.title.localeCompare(b.title, 'ru');
        });

        counter.textContent = `Показано проектов: ${items.length}`;

        if (items.length === 0) {
            grid.innerHTML = '<p class="catalog-empty">Проекты для этой категории скоро появятся!</p>';
            return;
        }

        grid.innerHTML = items.map(p => `
            <div class="project-card" data-category="${p.category}">
                <img src="${p.image}" alt="${p.title}" loading="lazy">
                <div class="card-content">
                    <span class="card-category">${CATEGORY_NAMES[p.category]}</span>
                    <h4>${p.title}</h4>
                    <p class="card-desc">${p.description}</p>
                    <div class="progress">
                        <div class="progress-bar" data-width="${progressOf(p)}%"></div>
                    </div>
                    <p class="card-progress-text">Собрано: <strong>${formatRub(p.raised)}</strong> из ${formatRub(p.goal)}</p>
                    <button class="button_card">Поддержать</button>
                </div>
            </div>
        `).join('');

        animateProgressBars();
    }

    // Анимация прогресс-баров при появлении в зоне видимости
    // (тот же приём, что в engineering_js.js)
    function animateProgressBars() {
        const bars = grid.querySelectorAll('.progress-bar');
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.width = entry.target.dataset.width;
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        bars.forEach(bar => observer.observe(bar));
    }

    filterContainer.addEventListener('click', (event) => {
        if (!event.target.classList.contains('filter-btn')) return;

        currentFilter = event.target.dataset.filter;
        filterContainer.querySelector('.active').classList.remove('active');
        event.target.classList.add('active');

        // Обновляем URL без перезагрузки, чтобы ссылку можно было переслать
        const url = new URL(window.location);
        if (currentFilter === 'all') {
            url.searchParams.delete('filter');
        } else {
            url.searchParams.set('filter', currentFilter);
        }
        history.replaceState(null, '', url);

        render();
    });

    sortSelect.addEventListener('change', () => {
        currentSort = sortSelect.value;
        render();
    });

    render();
});
