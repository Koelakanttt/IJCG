// Пример вставки нового header
fetch('header.html')
  .then(response => response.text())
  .then(data => {
    const headerPlaceholder = document.getElementById('header-placeholder');
    headerPlaceholder.innerHTML = data; // Вставляем новый header
    initHeaderFeatures(); // Инициализируем дополнительные функции для нового header
  })
  .catch(error => console.error('Ошибка при загрузке шапки:', error));

function initHeaderFeatures() {
  // Инициализация JavaScript функционала для нового header
  document.querySelector('#publish-btn button').addEventListener('click', function() {
    // Обработка кнопки
  });
}
