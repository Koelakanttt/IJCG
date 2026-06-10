document.getElementById('add-comment-button').addEventListener('click', () => {
    const commentText = document.getElementById('new-comment-text').value.trim();
    if (commentText === '') {
        alert('Введите текст комментария!');
        return;
    }

    const commentContainer = document.createElement('div');
    commentContainer.classList.add('comment');

    const authorSpan = document.createElement('span');
    authorSpan.classList.add('comment-author');
    authorSpan.textContent = 'User123'; // Здесь можно динамически подставлять имя пользователя

    const dateSpan = document.createElement('span');
    dateSpan.classList.add('comment-date');
    const currentDate = new Date().toLocaleDateString();
    dateSpan.textContent = currentDate;

    const textP = document.createElement('p');
    textP.classList.add('comment-text');
    textP.textContent = commentText;

    commentContainer.appendChild(authorSpan);
    commentContainer.appendChild(dateSpan);
    commentContainer.appendChild(textP);

    document.getElementById('comments-container').appendChild(commentContainer);

    document.getElementById('new-comment-text').value = ''; // Очищаем поле ввода
});
