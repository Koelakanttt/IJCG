const gamesData = [
    {
      image: '../castlevania.jpg',
      title: 'Castlevania',
      description: "Погрузитесь в мрачный мир готических замков в культовой 'Castlevania'!",
      genres: 'Экшен, Платформер',
      price: 'FREE',
      link: '../Games/Castlevania1/Castlevania1.html',
    },
    {
      image: '../Games/Tekken_3/Tekken_3.jpg',
      title: 'Tekken 3',
      description: "Культовый файтинг, где герои сражаются за право стать лучшими бойцами в мире",
      genres: 'Экшен, Файтинг',
      price: 'FREE',
      link: '../Games/Tekken_3/Tekken3.html',
    },
    {
      image: '../Games/Crash_Bandicoot/crash_bandicoot.jpg',
      title: 'Crash Bandicoot',
      description: "Первая игра в серии приключенческих платформеров, разработанная Naughty Dog",
      genres: 'Приключение',
      price: 'FREE',
      link: '../Games/Crash_Bandicoot/CrashBandicoot.html',
    },
    {
      image: '../Games/Res_evill_3/res_evill_3.jpg',
      title: 'Resident Evill 3',
      description: "Спецагент Джилл Валентайн прибывает в Раккун-Сити для расследования дела о биотерроризме.",
      genres: 'Экшен, Выживание',
      price: 'FREE',
      link: '../Games/Res_evill_3/ResidentEvill3.html',
    },
    {
      image: 'Hope-on-Fire.jpg',
      title: 'Hope on Fire',
      description: "Что нибудь...",
      genres: 'Экшен, рогалик',
      price: 'FREE',
    },
    {
      image: 'Hope-on-Fire.jpg',
      title: 'Hope on Fire',
      description: "Что нибудь...",
      genres: 'Экшен, рогалик',
      price: 'FREE',
    },    
  ];
  
  const gameContainer = document.getElementById('game-container');

function createGameBlock(game) {
    const article = document.createElement('article');
    article.classList.add('game-block');

    const link = document.createElement('a'); // Создаем ссылку
    link.href = game.link; // Уникальная ссылка
    link.classList.add('game-link'); // Класс для стилей ссылки

    const figure = document.createElement('figure');
    figure.classList.add('image-block');

    const image = document.createElement('img');
    image.src = game.image;
    image.alt = `Изображение игры ${game.title}`;

    const figcaption = document.createElement('figcaption');
    figcaption.classList.add('game-name');
    figcaption.textContent = game.title;

    figure.appendChild(image);
    figure.appendChild(figcaption);

    const description = document.createElement('p');
    description.classList.add('description');
    description.textContent = game.description;

    const gameFooter = document.createElement('div');
    gameFooter.classList.add('game-footer');

    const genresSpan = document.createElement('span');
    genresSpan.classList.add('game-genres');
    genresSpan.textContent = `Жанры: ${game.genres}`;

    const priceSpan = document.createElement('span');
    priceSpan.classList.add('price-tag');
    priceSpan.textContent = game.price;

    gameFooter.appendChild(genresSpan);
    gameFooter.appendChild(priceSpan);

    article.appendChild(figure);
    article.appendChild(description);
    article.appendChild(gameFooter);

    link.appendChild(article); // Оборачиваем карточку в ссылку

    return link;
}

gamesData.forEach(game => {
    const gameBlock = createGameBlock(game);
    gameContainer.prepend(gameBlock);
});