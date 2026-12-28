const DATA_ERROR_TIMEOUT = 5000;

const dataErrorTemplate = document.querySelector('#data-error');

function showError() {
  const errorElement = dataErrorTemplate.content.cloneNode(true);

  document.body.append(errorElement);

  setTimeout(() => {
    const error = document.querySelector('.data-error');

    if (error) {
      error.remove();
    }
  }, DATA_ERROR_TIMEOUT);
}

export { showError };
