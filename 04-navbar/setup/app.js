// classList - shows/gets all classes
// contains - checks classList for specific class
// add - add class
// remove - remove class
// toggle - toggles class

const navToggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".links");

navToggle.addEventListener("click", () => {
  links.classList.toggle("show-links");
});

const mood = document.getElementById('mood')


mood.addEventListener('click', () =>{
  document.body.classList.toggle('dark');

  if(document.body.style.contain === 'dark') {
    mood.textContent = "🌑";
  }else{
    mood.textContent = "🌙"
  }
})