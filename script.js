const slideIndex = { family: 0, friends: 0, hobbies: 0 };
function showSlide(name, n) {
  const slides = document.querySelectorAll(`.slideshow[data-slideshow="${name}"] .slide`);
  if (n >= slides.length) slideIndex[name] = 0;
  if (n < 0) slideIndex[name] = slides.length - 1;
  slides.forEach(s => s.style.display = 'none');
  slides[slideIndex[name]].style.display = 'block';
}
function changeSlide(name, delta) {
  slideIndex[name] += delta;
  showSlide(name, slideIndex[name]);
}

const images = document.querySelectorAll('.card img');
images.forEach(img => {
  img.addEventListener('click', function() {
    const overlay = document.getElementById('popupOverlay');
    const modalImg = document.getElementById('modalImage');
    modalImg.src = this.src;
    overlay.classList.add('active');
  });
});

document.getElementById('popupClose').addEventListener('click', function () {
  const overlay = document.getElementById('popupOverlay');
  overlay.classList.remove('active');
});
document.getElementById('popupOverlay').addEventListener('click', function (e) {
  if (e.target === e.currentTarget) {
    const overlay = document.getElementById('popupOverlay');
    overlay.classList.remove('active');
  }
});