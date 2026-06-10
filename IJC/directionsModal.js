document.addEventListener('DOMContentLoaded', () => {

    
    
    const projectsData = {
        'Образование': [
            { title: 'Квантовый Скачок', description: 'Интерактивная платформа для изучения физики через симуляции.', image: 'Projects/QuantDash/quant.png' },
            { title: 'Код для Всех', description: 'Бесплатные онлайн-курсы по основам Python и веб-разработки.', image: 'Projects/CodeForAll/python.png' },
            { title: 'История в AR', description: 'Приложение дополненной реальности для оживления уроков истории.', image: 'Projects/HistoryAR/history.png' }
        ],
        'Игры': [
            { title: 'Легенды Эфирии', description: 'Пиксельная RPG, вдохновленная классикой 90-х, с нелинейным сюжетом.', image: 'Projects/PixelRpg/rpg.png' },
            { title: 'Хроники Пустоши', description: 'Стратегия в реальном времени в постапокалиптическом мире.', image: 'Projects/ApocalypseGame/apocalypse.png' },
            { title: 'Головоломки Мастера', description: 'Минималистичная игра с сотнями уровней, развивающая логику.', image: 'Projects/LogicGame/logic.png' }
        ],
        'Документалистика': [
            { title: 'Голос Периферии', description: 'Фильм о жителях малых городов, которые меняют мир вокруг себя.', image: 'Projects/Golos pereferii/village.png' },
            { title: 'Забытые Ремесла', description: 'Серия короткометражек о мастерах, сохраняющих народные традиции.', image: 'Projects/Remeslo/remeslo.png' },
            { title: 'Покорители Вершин', description: 'Фильм об альпинистах, исследующих неизведанные маршруты Кавказа.', image: 'Projects/Mountains/mountains.png' }
        ],
        'Подкасты': [
            { title: 'Науч-Поп', description: 'Еженедельный подкаст, где ученые просто говорят о сложном.', image: 'Projects/Podcasts/podcasts1.png' },
            { title: 'Книжный Шкаф', description: 'Обсуждение новинок и классики литературы с известными критиками.', image: 'Projects/Podcasts/podcasts2.png' },
            { title: 'Цифровые Истории', description: 'Рассказы о том, как технологии меняют жизнь обычных людей.', image: 'Projects/Podcasts/podcasts3.png' }
        ],
        'Технологии': [
            { title: 'Умный дом своими руками', description: 'Разработка доступных модулей для автоматизации дома с открытым кодом.', image: 'Projects/smarthome/smart_home.png' },
            { title: 'Нейро-помощник', description: 'Сервис на основе ИИ для помощи в написании и редактировании текстов.', image: 'Projects/AIhelper/aihelper.png' },
            { title: 'Зеленая Энергия', description: 'Прототип портативного ветрогенератора для зарядки устройств.', image: 'Projects/GreenEnergy/greenenergy.png' }
        ],
        'Инженерия': [
            { title: '3D-Протез', description: 'Проект по созданию кастомизируемых и доступных протезов на 3D-принтере.', image: 'Projects/protez/protez.png' },
            { title: 'Агродрон', description: 'Беспилотник для мониторинга состояния полей и точечного полива.', image: 'Projects/DroneFarm/drone.png' },
            { title: 'Экзоскелет "Атлант"', description: 'Разработка облегченного экзоскелета для помощи людям с травмами.', image: 'Projects/AtlantSkelet/atlant.png' }
        ],
    };

    
    const modal = document.getElementById('projects-modal');
    const modalTitle = document.getElementById('modal-category-title');
    const modalProjectsList = document.getElementById('modal-projects-list');
    const modalCloseBtn = modal.querySelector('.modal-close-btn');
    const directionCards = document.querySelectorAll('#directions .card');

    
    function openModalWithProjects(categoryName) {
        const projects = projectsData[categoryName];
        if (!projects || projects.length === 0) {
            console.warn(`Нет проектов для категории: ${categoryName}`);
            
            modalTitle.textContent = `Проекты: ${categoryName}`;
            modalProjectsList.innerHTML = `<p style="text-align: center; color: #888;">Проекты для этой категории скоро будут добавлены!</p>`;
            modal.classList.add('active');
            return;
        }

        
        modalTitle.textContent = `Успешные проекты: ${categoryName}`;
        
        
        modalProjectsList.innerHTML = '';

        
        projects.forEach(project => {
            const projectElement = `
                <div class="modal-project-item">
                    <img src="${project.image}" alt="${project.title}" onerror="this.src='images/placeholder.png'; this.onerror=null;">
                    <div class="project-info">
                        <h4>${project.title}</h4>
                        <p>${project.description}</p>
                    </div>
                </div>
            `;
            modalProjectsList.insertAdjacentHTML('beforeend', projectElement);
        });

        
        modal.classList.add('active');
    }

    
    function closeModal() {
        modal.classList.remove('active');
    }

    
    directionCards.forEach(card => {
        const button = card.querySelector('.button_card');
        const categoryName = card.querySelector('.head').textContent.trim();
        
        button.addEventListener('click', () => {
            openModalWithProjects(categoryName);
        });
    });

    
    modalCloseBtn.addEventListener('click', closeModal);

    
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
});