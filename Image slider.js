const slides = document.querySelector('.slides');
const images = document.querySelectorAll('.slides img');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

    let index = 0;

    function showSlide() {
      slides.style.transform = `translateX(${-index * 500}px)`;
    }

    //next
    nextBtn.addEventListener('click', () => {
      index++;
      if (index >= images.length) index = 0;
      showSlide();
    });

    //prev
    prevBtn.addEventListener('click', () => {
      index--;
      if (index < 0) index = images.length - 1;
      showSlide();
    });