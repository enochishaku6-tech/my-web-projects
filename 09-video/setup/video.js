const video = document.querySelector(".video-container")
const placeholder = document.querySelector(".preloader");
const btn = document.querySelector(".btn-swtich")

btn.addEventListener("click", () => {
   if(!btn.classList.contains("slide")){
      btn.classList.add("slide")
      video.pause()
   }else{
      btn.classList.remove("slide")
      video.play()
   }
})

console.log(window.addEventListener("load", () =>{
   placeholder.classList.add("hide-preloader")
}))