let taskinput = document.getElementById("taskinput");
let addbtn = document.getElementById("addbtn");
let taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function displayTasks() {
  taskList.innerHTML = "";

  tasks.forEach(task => {

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.textContent = task;

    li.addEventListener("click", function () {
      li.classList.toggle("completed");
    });

  
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function (e) {
      e.stopPropagation();

      tasks = tasks.filter(t => t !== task);

      localStorage.setItem("tasks", JSON.stringify(tasks));

      displayTasks();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}



displayTasks();



addbtn.addEventListener("click", function () {

  let tasktext = taskinput.value.trim();

  if (tasktext === "") {
    alert("Please enter a valid task");
    return;
  }

 
  tasks.push(tasktext);

  
  localStorage.setItem("tasks", JSON.stringify(tasks));

  displayTasks();
  taskinput.value = "";
});
