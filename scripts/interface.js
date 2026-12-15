const dialog = document.querySelector('#save-dialog');
document.querySelector('#open-save-dialog').addEventListener('click', () => {
  dialog.showModal();
});

document.querySelectorAll('.card').forEach((card) => {
  const heart = card.querySelector('.like-icon');
  const buttons = card.querySelectorAll('.card__icon-button, .card__like-button');

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      buttons.forEach((item) => {
        item.setAttribute('aria-pressed', String(heart.classList.contains('is-liked')));
      });
    });
  });
});
