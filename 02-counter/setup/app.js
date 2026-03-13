const counter = document.getElementById('value');
const increasebtn = document.getElementById("increase");
const resetbtn = document.getElementById("reset");
const decreasebtn = document.getElementById("decrease");
let count = 0;

increasebtn.addEventListener('click', () => {
   count++;
   counter.textContent = count;
   
   counterColor();
});

resetbtn.addEventListener('click', () => {
   count = 0;
   counter.textContent = count;

   counterColor();
});

decreasebtn.addEventListener('click', () => {
   count--;
   counter.textContent = count;

   counterColor();
});

function counterColor() {
   if(count > 0) {
      counter.style.color = 'green';
   } else if(count === 0) {
      counter.style.color = '#222'
   } else{
      counter.style.color = 'red'
   }
};