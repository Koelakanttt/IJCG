document.addEventListener("DOMContentLoaded", () => {


    // После загрузки элементов в DOM
    const openModalBtn = document.getElementById("open-modal-btn");
    if (openModalBtn) {
        openModalBtn.addEventListener("click", function() {
            console.log('Кнопка нажата!'); 
            const modal = document.getElementById("my-modal");
            if (modal) modal.classList.add("open");
        });
    }

    const modal = document.getElementById("my-modal");

    if (modal) {
        console.log("Модальное окно найдено!");
    } else {
        console.error("Модальное окно НЕ найдено!");
    }
    const modalBox = document.querySelector(".modal__box");
    

    if (modal) {
        modal.addEventListener("click", (e) => {
            const path = e.composedPath();
            if (!path.includes(modalBox)) {
                modal.classList.remove("open");
            }
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            const modal = document.getElementById("my-modal");
            if (modal) modal.classList.remove("open");
        }
    });
});