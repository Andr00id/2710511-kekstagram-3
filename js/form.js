import { resetScale } from './scale.js';
import { resetEffect } from './effects.js';
import { sendData } from './api.js';
import { showSuccessMessage, showErrorMessage } from './messages.js';
const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = document.querySelector('.img-upload__input');
const uploadOverlay = document.querySelector('.img-upload__overlay');
const cancelButton = document.querySelector('.img-upload__cancel');
const hashtagsInput = document.querySelector('.text__hashtags');
const descriptionInput = document.querySelector('.text__description');
const imagePreview = document.querySelector('.img-upload__preview img');

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'img-upload__field-wrapper--error',
  errorTextParent: 'img-upload__field-wrapper',
});

function closeUploadForm() {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  uploadForm.reset();
  uploadInput.value = '';

  pristine.reset();
  resetScale();
  resetEffect();
}

function validateHashtags(value) {
  if (value.trim() === '') {
    return true;
  }

  const hashtags = value.toLowerCase().trim().split(/\s+/);

  if (hashtags.length > 5) {
    return false;
  }

  const hashtagPattern = /^#[a-zа-яё0-9]{1,19}$/i;

  if (!hashtags.every((hashtag) => hashtagPattern.test(hashtag))) {
    return false;
  }

  return new Set(hashtags).size === hashtags.length;
}

pristine.addValidator(
  hashtagsInput,
  validateHashtags,
  'Неправильный формат хэштегов'
);

pristine.addValidator(
  document.querySelector('.text__description'),
  (value) => value.length <= 140,
  'Комментарий не должен превышать 140 символов'
);

uploadForm.addEventListener('submit', (evt) => {
  evt.preventDefault();

  if (pristine.validate()) {
    const formData = new FormData(uploadForm);
    const submitButton = document.querySelector('#upload-submit');

    submitButton.disabled = true;

    sendData(formData)
      .then(() => {
        closeUploadForm();
        showSuccessMessage();
      })
      .catch(() => {
        showErrorMessage();
      })
      .finally(() => {
        submitButton.disabled = false;
      });
  }
});

uploadInput.addEventListener('change', () => {
  const file = uploadInput.files[0];

  if (file) {
    imagePreview.src = URL.createObjectURL(file);
    document.querySelectorAll('.effects__preview').forEach((preview) => {
      preview.style.backgroundImage = `url(${imagePreview.src})`;
    });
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

document.addEventListener('keydown', (evt) => {
  if (evt.key === 'Escape') {
    if (evt.target === hashtagsInput || evt.target === descriptionInput) {
      return;
    }
    if (document.querySelector('.error, .success')) {
      return;
    }

    closeUploadForm();
  }
});
