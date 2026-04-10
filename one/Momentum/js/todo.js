const todoForm = document.querySelector("#todoForm");
const todoInput = document.querySelector("#todoForm input");
const todoList = document.querySelector("#todoList");

const TODOS_KEY = "todos";
let toDos = [];

function saveTodos() {
  localStorage.setItem(TODOS_KEY, JSON.stringify(toDos)); //JSON.stringify 오브젝트든 어레이든 string으로 바꿔줌.
}

function DeleteTodoBtn(event) {
  const theWantToDeleteLi = event.target.parentElement; //부모요소(버튼의 부모니까 li)
  console.log(typeof theWantToDeleteLi.id);

  toDos = toDos.filter((toDo) => toDo.id !== parseInt(theWantToDeleteLi.id));
  theWantToDeleteLi.remove();
  saveTodos();
}

function paintTodo(newwTodo) {
  const li = document.createElement("li");
  const span = document.createElement("span");
  span.innerText = newwTodo.text;
  const button = document.createElement("button");
  button.innerText = "❌";
  li.id = newwTodo.id;
  button.addEventListener("click", DeleteTodoBtn);

  li.appendChild(span);
  li.appendChild(button);
  todoList.appendChild(li);
}

function handleTodoSubmit(event) {
  event.preventDefault();
  const newTodo = todoInput.value;
  todoInput.value = "";
  const newTodoObject = {
    text: newTodo,
    id: Date.now(),
  };
  toDos.push(newTodoObject); // newTodo를 넣지 않은 이유 => 삭제할때 삭제할 것만 삭제해야해서 고유 Id를 주느라 안 넣음.
  paintTodo(newTodoObject);
  saveTodos();
}

todoForm.addEventListener("submit", handleTodoSubmit);

const savedTodos = localStorage.getItem(TODOS_KEY);
if (savedTodos !== null) {
  const parsedTodos = JSON.parse(savedTodos);
  toDos = parsedTodos;
  parsedTodos.forEach(paintTodo);
}
