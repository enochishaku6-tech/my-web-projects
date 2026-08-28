 const span = document.querySelector(".svg");
 const list = document.querySelector(".list");

span.addEventListener("click", () => {
  if (list.style.maxHeight) {
    list.style.maxHeight = null;
  } else {
    list.style.maxHeight = list.scrollHeight + "px";
  }
});


         //TODOLIST PROJECT

         const todoList = [{
            name:'Enoch',
            dueDate:'2026-6-29'
         },
         {
            name: 'Jeol',
            dueDate: '22-7-2026',
         }];

         renderTodoList();

         function renderTodoList(){
            let todoListHTML = '';

            for(let i = 0; i < todoList.length; i++) {
               const todoObject = todoList[i];
               //const name = todoObject.name;
              // const dueDate = todoObject.dueDate;
              const {name, dueDate} = todoObject
               const html = `
                  <div>${name}</div>
                  <div>${dueDate}</div>
                  <button onclick="
                     todoList.splice(${i}, 1);
                     renderTodoList();
                  " class="delete-todo-btn">Delete</button>
               `;
               todoListHTML += html;
            };

            document.querySelector(".js-todo-list")
            .innerHTML = todoListHTML;
         }

         function addTodo() {
            const inputElelment = document.querySelector(".js-todo-name");
            const name = inputElelment.value;
 
            const dateInputElement = document.querySelector('.js-due-date');
            const dueDate = dateInputElement.value;

            todoList.push({
               //name:name,
              // dueDate: dueDate
              name,
              dueDate
            });

            inputElelment.value = '';

            renderTodoList();
         }

         