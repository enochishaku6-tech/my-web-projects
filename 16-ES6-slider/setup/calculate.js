const keys  = document.querySelectorAll(".key");
const display = document.getElementById("value");


keys.forEach((key)=>{
   key.addEventListener("click", () =>{
      display.value += key.textContent
   })
})

const calculateBtn = document.getElementById('calculate')
calculateBtn.addEventListener('click', () =>{
   try{
      display.value = eval(display.value);
   }catch(error){
      //display.value = "you and rubish na 5 and 6✋😂🤚";
      display.value  = "Error";
      //display.style.fontSize = "17px";
   }
})
const clearbtn = document.querySelector('.keyu')
clearbtn.addEventListener('click', () =>{
   display.value = "";
});
const deleteBtn = document.querySelector('.keyd');
deleteBtn.addEventListener('click', () =>{
   display.value = display.value.slice(0, -1)
})