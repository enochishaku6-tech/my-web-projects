//using selectors inside the element

const questions = document.querySelectorAll(".question");

questions.forEach((question) => {
  const btn = question.querySelector(".question-btn");

  btn.addEventListener("click", () => {

    // close other quest[ions
    questions.forEach((item) => {
      if (item !== question) {
        item.classList.remove("show-text");
      }
    });

    // toggle current question
    question.classList.toggle("show-text");
  });
}); 
