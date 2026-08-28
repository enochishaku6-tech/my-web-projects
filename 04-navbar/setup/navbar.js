/* const night = document.getElementById('night');

night.addEventListener("click", () => {
   if (document.body.style.backgroundColor === "white"){
      document.body.style.backgroundColor = "black"
      night.textContent = "🌑" 
   } else{
      document.body.style.background = "white"
      night.textContent = "🌙"
   }
}); */


const mood = document.getElementById('mood');

mood.addEventListener("click", () => {
   document.body.classList.toggle("dark");

   if (document.body.classList.contains("dark")) {
      mood.textContent = "🌑";
   } else {
      mood.textContent = "🌙";
   }
});

const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", () => {
   if (navLinks.style.maxHeight) {
      navLinks.style.maxHeight = null;
   } else {
      navLinks.style.maxHeight = navLinks.scrollHeight + "px";
   }

});