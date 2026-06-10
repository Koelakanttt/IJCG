document.getElementById('show-info-button').addEventListener('click', () => {
    const infoContainer = document.getElementById('info-container');
    if (infoContainer.classList.contains('hidden')) {
        infoContainer.classList.remove('hidden');
    } else {
        infoContainer.classList.add('hidden');
    }
});
