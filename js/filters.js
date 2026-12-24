import { renderPictures } from './pictures.js';
const filters = document.querySelector('.img-filters');
const defaultFilter = document.querySelector('#filter-default');
const randomFilter = document.querySelector('#filter-random');
const discussedFilter = document.querySelector('#filter-discussed');

let pictures = [];

function debounce(callback, timeoutDelay = 500) {
  let timeoutId;

  return (...rest) => {
    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => callback.apply(this, rest), timeoutDelay);
  };
}
const renderPicturesDebounced = debounce(renderPictures);

function changeActiveFilter(activeButton) {
  document.querySelector('.img-filters__button--active')
    .classList.remove('img-filters__button--active');

  activeButton.classList.add('img-filters__button--active');
}

defaultFilter.addEventListener('click', () => {
  changeActiveFilter(defaultFilter);
  renderPicturesDebounced(pictures);
});

randomFilter.addEventListener('click', () => {
  changeActiveFilter(randomFilter);
  renderPicturesDebounced(getRandomPictures());
});

discussedFilter.addEventListener('click', () => {
  changeActiveFilter(discussedFilter);
  renderPicturesDebounced(getDiscussedPictures());
});

function setPictures(data) {
  pictures = data;
}

function getRandomPictures() {
  const shuffledPictures = [...pictures].sort(() => Math.random() - 0.5);

  return shuffledPictures.slice(0, 10);
}

function getDiscussedPictures() {
  return [...pictures].sort((a, b) => b.comments.length - a.comments.length);
}

export { filters, setPictures };
