import { getData } from './api.js';
import { showError } from './show-error.js';
import { renderPictures } from './pictures.js';
import { updateScale } from './scale.js';
import { filters, setPictures } from './filters.js';
import './form.js';
import './effects.js';

getData()
  .then((photos) => {
    renderPictures(photos);
    setPictures(photos);
    filters.classList.remove('img-filters--inactive');
  })
  .catch(() => {
    showError();
  });

updateScale();
