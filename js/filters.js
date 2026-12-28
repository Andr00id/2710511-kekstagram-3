import { renderPictures } from './pictures.js';
const RERENDER_DELAY = 500;
const RANDOM_PICTURES_COUNT = 10;

const filters = document.querySelector('.img-filters');
const defaultFilter = document.querySelector('#filter-default');
const randomFilter = document.querySelector('#filter-random');
const discussedFilter = document.querySelector('#filter-discussed');

let pictures = [];

function debounce(callback, timeoutDelay = RERENDER_DELAY) {
  let timeoutId;

  return (...rest) => {
    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => callback.apply(this, rest), timeoutDelay);
  };
}
const renderPicturesDebounced = debounce(renderPictures);

let activeButton = defaultFilter;

function changeActiveFilter(newButton) {
  activeButton.classList.remove('img-filters__button--active');

  newButton.classList.add('img-filters__button--active');
  activeButton = newButton;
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

  return shuffledPictures.slice(0, RANDOM_PICTURES_COUNT);
}

function getDiscussedPictures() {
  return [...pictures].sort((a, b) => b.comments.length - a.comments.length);
}

export { filters, setPictures };
