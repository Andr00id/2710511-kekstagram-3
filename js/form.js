import { resetScale } from './scale.js';
import { resetEffect } from './effects.js';
import { sendData } from './api.js';
import { showSuccessMessage, showErrorMessage } from './messages.js';

const MAX_HASHTAGS = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_DESCRIPTION_LENGTH = 140;

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = document.querySelector('.img-upload__input');
const uploadOverlay = document.querySelector('.img-upload__overlay');
const cancelButton = document.querySelector('.img-upload__cancel');
const hashtagsInput = document.querySelector('.text__hashtags');
const descriptionInput = document.querySelector('.text__description');
const imagePreview = document.querySelector('.img-upload__preview img');

let uploadRequestId = 0;
let isUploading = false;

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'img-upload__field-wrapper--error',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__error-text'
});

function onDocumentKeydown(evt) {
  if (evt.key !== 'Escape') {
    return;
  }

  if (evt.target === hashtagsInput || evt.target === descriptionInput) {
    return;
  }

  if (document.querySelector('.error, .success')) {
    return;
  }

  closeUploadForm();
}

function closeUploadForm() {
  uploadRequestId++;
  isUploading = false;

  document.querySelector('#upload-submit').disabled = false;

  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  uploadForm.reset();
  uploadInput.value = '';

  pristine.reset();
  resetScale();
  resetEffect();

  document.removeEventListener('keydown', onDocumentKeydown);
}

function validateHashtagCount(value) {
  return value.trim() === '' ||
    value.trim().split(/\s+/).length <= MAX_HASHTAGS;
}

function validateHashtagFormat(value) {
  if (value.trim() === '') {
    return true;
  }

  const hashtags = value.trim().split(/\s+/);
  const hashtagPattern = new RegExp(
    `^#[a-zа-яё0-9]{1,${MAX_HASHTAG_LENGTH - 1}}$`,
    'i'
  );

  return hashtags.every((hashtag) => hashtagPattern.test(hashtag));
}

function validateHashtagUniqueness(value) {
  const hashtags = value.toLowerCase().trim().split(/\s+/);

  return value.trim() === '' ||
    new Set(hashtags).size === hashtags.length;
}

pristine.addValidator(
  hashtagsInput,
  validateHashtagCount,
  `Нельзя указать больше ${MAX_HASHTAGS} хэштегов`
);

pristine.addValidator(
  hashtagsInput,
  validateHashtagFormat,
  'Неправильный формат хэштега'
);

pristine.addValidator(
  hashtagsInput,
  validateHashtagUniqueness,
  'Хэштеги не должны повторяться'
);

pristine.addValidator(
  document.querySelector('.text__description'),
  (value) => value.length <= MAX_DESCRIPTION_LENGTH,
  'Комментарий не должен превышать 140 символов'
);

uploadForm.addEventListener('submit', (evt) => {
  evt.preventDefault();

  if (!pristine.validate() || isUploading) {
    return;
  }

  const formData = new FormData(uploadForm);
  const submitButton = document.querySelector('#upload-submit');

  const currentRequestId = ++uploadRequestId;

  isUploading = true;
  submitButton.disabled = true;

  sendData(formData)
    .then(() => {
      if (currentRequestId !== uploadRequestId) {
        return;
      }

      closeUploadForm();
      showSuccessMessage();
    })
    .catch(() => {
      if (currentRequestId !== uploadRequestId) {
        return;
      }

      showErrorMessage();
    })
    .finally(() => {
      if (currentRequestId === uploadRequestId) {
        isUploading = false;
        submitButton.disabled = false;
      }
    });
});

uploadInput.addEventListener('change', () => {
  const file = uploadInput.files[0];

  if (file) {
    imagePreview.src = URL.createObjectURL(file);
    document.querySelectorAll('.effects__preview').forEach((preview) => {
      preview.style.backgroundImage = `url(${imagePreview.src})`;
    });

    document.removeEventListener('keydown', onDocumentKeydown);
    uploadOverlay.classList.remove('hidden');
    document.body.classList.add('modal-open');
  }
});

cancelButton.addEventListener('click', closeUploadForm);

uploadOverlay.addEventListener('click', (evt) => {
  if (evt.target === uploadOverlay) {
    closeUploadForm();
  }
});
