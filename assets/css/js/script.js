// Sticky Navbar
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('nav');
  if (window.scrollY > 50) {
    navbar.classList.add('sticky', 'bg-gray-900', 'shadow-xl');
  } else {
    navbar.classList.remove('sticky', 'bg-gray-900', 'shadow-xl');
  }
});

// Gallery Lightbox
const galleryImages = document.querySelectorAll('.gallery-img');
const lightbox = document.createElement('div');
lightbox.classList.add('lightbox');
document.body.appendChild(lightbox);

galleryImages.forEach(image => {
  image.addEventListener('click', e => {
    lightbox.style.display = 'flex';
    const img = document.createElement('img');
    img.src = image.src;
    lightbox.innerHTML = '';
    lightbox.appendChild(img);
  });
});

lightbox.addEventListener('click', e => {
  if (e.target !== e.currentTarget) return;
  lightbox.style.display = 'none';
});
