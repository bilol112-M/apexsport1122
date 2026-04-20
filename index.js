const catalog = document.querySelector('.catalog');
const searchButton = document.querySelector('.search-button');

function onClickSearchButton() {
    catalog.classList.toggle('visible');
}

searchButton.addEventListener('click', onClickSearchButton);

const searchInput = document.querySelector('.search-input');
const searchSubmit = document.querySelector(".search-submit");

function onClickSearchSubmit() {
    const categories = document.querySelectorAll('.img a');

    for (const category of categories) {
        const searchValue = searchInput.value.trim().toUpperCase();

        if (!category.textContent.includes(searchValue)) {
            category.style = 'display: none;';
        }
        else if (!searchValue.length) {
            category.style = 'display: block';
        }
    }
}

searchSubmit.addEventListener('click', onClickSearchSubmit)