const COMMENTS_STEP = 5;

const bigPicture = document.querySelector('.big-picture');
const bigPictureImage = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const shownCommentsCount = bigPicture.querySelector('.social__comment-shown-count');
const totalCommentsCount = bigPicture.querySelector('.social__comment-total-count');
const commentsContainer = bigPicture.querySelector('.social__comments');
const caption = bigPicture.querySelector('.social__caption');

const closeButton = bigPicture.querySelector('.big-picture__cancel');
const commentsCountBlock = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');

let currentComments = [];
let shownComments = 0;

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape') {
    closeBigPicture();
  }
}

function closeBigPicture() {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');

  document.removeEventListener('keydown', onDocumentKeydown);
}

function renderComments(comments) {
  const fragment = document.createDocumentFragment();

  comments.forEach((comment) => {
    const commentElement = document.createElement('li');
    commentElement.classList.add('social__comment');

    const avatar = document.createElement('img');
    avatar.classList.add('social__picture');
    avatar.src = comment.avatar;
    avatar.alt = comment.name;
    avatar.width = 35;
    avatar.height = 35;

    const text = document.createElement('p');
    text.classList.add('social__text');
    text.textContent = comment.message;

    commentElement.appendChild(avatar);
    commentElement.appendChild(text);

    fragment.appendChild(commentElement);
  });

  commentsContainer.appendChild(fragment);
}

commentsLoader.addEventListener('click', () => {
  const nextComments = currentComments.slice(
    shownComments,
    shownComments + COMMENTS_STEP
  );

  renderComments(nextComments);

  shownComments += nextComments.length;
  shownCommentsCount.textContent = shownComments;

  if (shownComments >= currentComments.length) {
    commentsLoader.classList.add('hidden');
  }
});

function showBigPicture(picture) {
  bigPictureImage.src = picture.url;
  bigPictureImage.alt = picture.description;

  likesCount.textContent = picture.likes;

  currentComments = picture.comments;
  shownComments = Math.min(COMMENTS_STEP, currentComments.length);

  const comments = currentComments.slice(0, shownComments);

  shownCommentsCount.textContent = comments.length;
  totalCommentsCount.textContent = picture.comments.length;

  caption.textContent = picture.description;

  commentsContainer.innerHTML = '';
  renderComments(comments);

  commentsCountBlock.classList.remove('hidden');

  if (shownComments >= currentComments.length) {
    commentsLoader.classList.add('hidden');
  } else {
    commentsLoader.classList.remove('hidden');
  }

  document.addEventListener('keydown', onDocumentKeydown);

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
}

closeButton.addEventListener('click', closeBigPicture);

export { showBigPicture };
