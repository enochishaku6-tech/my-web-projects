const slides = document.querySelectorAll(".slides img");

let slideIndex = 0;
let intervalId = null;

document.addEventListener("DOMContentLoaded", initializeSlider);

function initializeSlider() {
    if (slides.length > 0) {
        slides[slideIndex].classList.add("displaySlide");
        // intervalId = setInterval(nextSlider, 5000);
    }
}

function showSlide(index) {

    if (index >= slides.length) {
        slideIndex = 0;
    }
    else if (index < 0) {
        slideIndex = slides.length - 1;
    }
    else {
        slideIndex = index;
    }

    slides.forEach(slide => {
        slide.classList.remove("displaySlide");
    });

    slides[slideIndex].classList.add("displaySlide");
}

function prevSlider() {
    clearInterval(intervalId);
    slideIndex--;
    showSlide(slideIndex);
}

function nextSlider() { 
    slideIndex++;
    showSlide(slideIndex);
} 

/*HOW TO CREATE A VIDEO STREAM

const camera = document.getElementById("camerafeed");

navigator.mediaDevices.getUserMedia({ video: true })
  .then(stream => {
    camera.srcObject = stream;
  })
  .catch(error => {
    console.error("Error accessing camera:", error);
  });

  */

 /*  const slides = document.querySelectorAll(".slide")
  const prevBtn = document.querySelector(".prev")
  const nextBtn = document.querySelector(".next")
  let count = 0;
  slides.forEach((slide, index) => {
    slide.style.left = `${index * 100}%`
  })

  prevBtn.addEventListener('click',() => {
    count--;
    render()
  })

  nextBtn.addEventListener("click", () => {
    count++;
    render()
  })

  function render(){
    if(count < slides.length - 1){
        nextBtn.style.display = "block"
    }else{
        nextBtn.style.display = "none"
    }
    if(count > 0){
        prevBtn.style.display ="block"
    }else{
        prevBtn.style.display ="none"
    }
    slides.forEach((slide) =>{
        slide.style.transform = `translateX(-${count * 100}%)`;
    })
  }

  prevBtn.style.display = "none"; */