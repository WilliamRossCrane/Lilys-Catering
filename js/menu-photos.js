const photoDialog = document.querySelector('.menu-photo-dialog');
const photoTitle = photoDialog.querySelector('#photo-title');
const photoContent = photoDialog.querySelector('.menu-photo-content');

function openPhoto(event, link) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  photoTitle.textContent = link.textContent;

  if (link.dataset.photoAlt) {
    const image = new Image();
    image.alt = link.dataset.photoAlt;
    image.src = link.href;
    photoContent.replaceChildren(image);
  } else {
    const placeholder = document.createElement('p');
    placeholder.className = 'photo-placeholder';
    placeholder.textContent = document.querySelector(link.hash).textContent;
    photoContent.replaceChildren(placeholder);
  }

  photoDialog.showModal();
}

document.querySelectorAll('.menu-dish-link').forEach((link) => {
  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', (event) => openPhoto(event, link));
});
photoDialog.querySelector('.photo-close').addEventListener('click', () => photoDialog.close());
