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

// traversing the dom

/* const btns = document.querySelectorAll('.question-btn');

btns.forEach( function(btn) {
  btn.addEventListener('click', (e) => {
    const question = e.currentTarget.parentElement.parentElement

    question.classList.toggle('show-text')
  })
}) */