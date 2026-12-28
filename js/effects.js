const EFFECTS = {
  chrome: {
    min: 0,
    max: 1,
    step: 0.1,
    filter: 'grayscale',
    unit: ''
  },
  sepia: {
    min: 0,
    max: 1,
    step: 0.1,
    filter: 'sepia',
    unit: ''
  },
  marvin: {
    min: 0,
    max: 100,
    step: 1,
    filter: 'invert',
    unit: '%'
  },
  phobos: {
    min: 0,
    max: 3,
    step: 0.1,
    filter: 'blur',
    unit: 'px'
  },
  heat: {
    min: 1,
    max: 3,
    step: 0.1,
    filter: 'brightness',
    unit: ''
  }
};

const effectsList = document.querySelector('.effects__list');
const imagePreview = document.querySelector('.img-upload__preview img');
const effectLevel = document.querySelector('.img-upload__effect-level');
const effectLevelSlider = document.querySelector('.effect-level__slider');
const effectLevelValue = document.querySelector('.effect-level__value');

let currentEffect = null;

noUiSlider.create(effectLevelSlider, {
  range: {
    min: 0,
    max: 1
  },
  start: 1,
  step: 0.1,
  connect: 'lower'
});

effectLevel.classList.add('hidden');

effectLevelSlider.noUiSlider.on('update', () => {
  if (!currentEffect) {
    return;
  }

  const value = Number(effectLevelSlider.noUiSlider.get());

  effectLevelValue.value = value;

  imagePreview.style.filter =
    `${currentEffect.filter}(${value}${currentEffect.unit})`;
});

effectsList.addEventListener('change', (evt) => {
  const effectName = evt.target.value;

  if (effectName === 'none') {
    currentEffect = null;
    imagePreview.style.filter = '';
    effectLevelValue.value = '';
    effectLevel.classList.add('hidden');
    return;
  }

  currentEffect = EFFECTS[effectName];

  effectLevel.classList.remove('hidden');

  effectLevelSlider.noUiSlider.updateOptions({
    range: {
      min: currentEffect.min,
      max: currentEffect.max
    },
    step: currentEffect.step
  });

  effectLevelSlider.noUiSlider.set(currentEffect.max);
});

function resetEffect() {
  effectsList.querySelector('#effect-none').checked = true;

  currentEffect = null;

  imagePreview.style.filter = '';
  effectLevelValue.value = '';

  effectLevel.classList.add('hidden');
  effectLevelSlider.noUiSlider.set(1);
}

export { resetEffect };
