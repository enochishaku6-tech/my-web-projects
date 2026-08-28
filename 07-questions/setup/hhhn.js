const questions = document.querySelectorAll(".question");

questions.forEach((question) => {
   const btn = question.querySelector(".question-btn");

   btn.addEventListener('click', (item) => {
      if( item !== question) {
         btn.classList.remove("show-text")
      };

      question.classList.toggle("show-text")
   });
})

function greeting(name, age) {
   console.log(`hello happy birthday to you ${name} you are ${age} years old 😂😂`)
}
greeting('Enoch', 65 );

const textBox = document.getElementById('textbox')
const toCelsius = document.getElementById('toCelsius')
const toFahreheit = document.getElementById('toFahreheit');
const result = document.getElementById('result')
let temp;

function convert(){

   if(toFahreheit.checked){
     temp = Number(textBox.value);
     temp = temp * 9 / 5 + 32;
     result.textContent = temp.toFixed(1) + "°F";
   }
   else if(toCelsius.checked){
      temp = Number(textBox.value);
      temp = (temp - 32) * (5/9);
      result.textContent = temp.toFixed(1) + "°C";
   }
   else{
      result.textContent ='select a unit'
   }
};

const myBox = document.getElementById("mybox");
const moveAmount = 10;
let x = 0;
let y = 0;

document.addEventListener("keydown", event => {
   if (event.key.startsWith("Arrow")){
      switch(event.key){
         case "ArrowUp":
            y -= moveAmount;
            break;
         case "ArrowDown":
            y += moveAmount;
            break;
         case "ArrowLeft":
            x -= moveAmount;
            break;
         case "ArrowRight":
            x += moveAmount;
            break;
      }

      myBox.style.top = `${y}px`;
      myBox.style.left = `${x}px`;
      myBox.style.right = `${y}px`;
   }

   document.addEventListener('keydown', event => {
      myBox.textContent = '😂';
      myBox.style.backgroundColor = "tomato"
   })

   document.addEventListener('keyup', event => {
      myBox.textContent = '🙄';
      myBox.style.backgroundColor = "lightblue"
   });
});


/* document.addEventListener('keydown', event => {
   myBox.textContent = '👆';
   myBox.style.backgroundColor = "tohmato"

});

document.addEventListener('keyup', event => {
   myBox.textContent = '😂';
   myBox.style.backgroundColor = "lightblue"

}) */

const buttons = document.querySelectorAll(".mybtn")


buttons.forEach(button => {
   button.addEventListener('click', (event) => {
      event.target.remove();
      //buttons = document.querySelectorAll(".mybtn");
     // console.log(buttons)
     setTimeout(() => {
      console.log("name have been deleted")
     }, 2000);
   })
})