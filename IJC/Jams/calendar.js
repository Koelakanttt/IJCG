// Пример списка джемов с датами окончания и темами
const jams = [
    { title: "Джем 1", theme: "Пиксельное приключение", endDate: "2024-12-25" },
    { title: "Джем 2", theme: "Космические битвы", endDate: "2025-01-01" },
    { title: "Джем 3", theme: "Фантастический мир", endDate: "2024-11-20" },
    { title: "Джем 4", theme: "Мифология", endDate: "2024-02-28" }
];

// Функция для генерации списка джемов для выбранного месяца и года
function displayJams() {
    const year = document.getElementById('year').value;
    const month = document.getElementById('month').value;
    const gemsList = document.getElementById('gems-list');

    // Очищаем текущий список джемов
    gemsList.innerHTML = '';

    // Отфильтровываем джемы по выбранным году и месяцу
    const filteredJams = jams.filter(jam => {
        const jamDate = new Date(jam.endDate);
        return jamDate.getFullYear() == year && jamDate.getMonth() + 1 == month;
    });

    // Если джемы есть, выводим их
    if (filteredJams.length > 0) {
        filteredJams.forEach(jam => {
            const jamElement = document.createElement('div');
            jamElement.classList.add('gem-card');
            jamElement.innerHTML = `
                <div class="gem-info">
                    <h2>${jam.title}</h2>
                    <p>Тема: ${jam.theme}</p>
                    <p>Дата окончания: ${jam.endDate}</p>
                </div>
            `;
            gemsList.appendChild(jamElement);
        });
    } else {
        gemsList.innerHTML = "<p>Нет джемов в выбранном месяце.</p>";
    }
}

// Заполнение списка годов
const currentYear = new Date().getFullYear();
const yearSelect = document.getElementById('year');
for (let i = currentYear - 5; i <= currentYear + 5; i++) {
    const option = document.createElement('option');
    option.value = i;
    option.textContent = i;
    yearSelect.appendChild(option);
}

// Инициализация года и месяца по умолчанию
document.getElementById('year').value = currentYear;
document.getElementById('month').value = new Date().getMonth() + 1;

// Обработчики изменений
document.getElementById('year').addEventListener('change', displayJams);
document.getElementById('month').addEventListener('change', displayJams);

// Начальный вывод джемов для текущего года и месяца
displayJams();
