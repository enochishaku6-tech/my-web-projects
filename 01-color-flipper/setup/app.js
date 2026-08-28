//const colors = ["green", "red", "rgba(133,122,200)", "#f15025"];

const btn = document.getElementById('btn');
const color = document.querySelector('.color');

btn.addEventListener('click', () => {
   
   let r = Math.floor(Math.random()* 255);
   let g = Math.floor(Math.random()* 255);
   let b = Math.floor(Math.random()* 255); 
   

   /* let r = getRandomNumber();
   let g = getRandomNumber();
   let b = getRandomNumber(); */

   let rgb = `rgb(${r}, ${g}, ${b})`;

   document.body.style.backgroundColor = rgb;
   color.textContent = rgb;
});

/* function getRandomNumber() {
  return Math.floor(Math.random() * 255);
} */