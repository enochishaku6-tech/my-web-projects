import data from './data.js'
const container = document.querySelector('.slide-container')
const nextBtn = document.querySelector('.next-btn')
const prevBtn = document.querySelector('.prev-btn')

container.innerHTML = data.map((item, index) =>{
  return `
    <article class="slide ${index === 0 ? 'active' : ''}">
        <img src=${item.img} class="img" alt=${item.name}/>
        <h4>${item.name}</h4>
        <p class="title">${item.job}</p>
        <p class="text">${item.text}</p>
        <div class="quote-icon">
          <i class="fas fa-quote-right"></i>
        </div>
      </article>
  `
}).join("");

let currentIndex = 1;
const slides = document.querySelectorAll('.slide');

function updateSlides() {
  slides.forEach((slide, i) => {
    slide.classList.remove('active', 'next', 'last');
    if (i === currentIndex) {
      slide.classList.add('active');
    } else if (i === (currentIndex + 1) % slides.length) {
      slide.classList.add('next');
    } else if (i === (currentIndex - 1 + slides.length) % slides.length) {
      slide.classList.add('last');
    }
  });
}

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlides();
});

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateSlides();
});

// initialize
updateSlides();

let autoPlay = setInterval(() => {
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlides();
}, 5000);

container.addEventListener('mouseenter', () => {
  clearInterval(autoPlay); // stop auto-play
});

container.addEventListener('mouseleave', () => {
  autoPlay = setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlides();
  }, 5000); // restart auto-play
});

