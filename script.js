document.addEventListener('DOMContentLoaded', function () {
  const openButton = document.querySelector('.nav__menu');
  const closeButton = document.querySelector('.menu__close');

  openButton.addEventListener('click', function () {
    document.body.classList.add('open');
  });

  closeButton.addEventListener('click', function () {
    document.body.classList.remove('open');
  });
});
