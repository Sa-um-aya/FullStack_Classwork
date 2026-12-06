const taskForm=document.getElementById("task-form");
const taskInput=document.getElementById("task-input");
const prioritySelect=document.getElementById("priority-select");
const  taskList=document.getElementById("task-list");
const taskCounter=document.getElementById("task-counter");
const themeToggle=document.getElementById("theme-toggle");
const clearCompleted=document.getElementById("clear-completed");

const filterButtons=document.querySelectorAll(".filter-btn");

let tasks=[];

taskForm.addEventListener("submit",function(event){
    event.preventDefault();
    const taskText=taskInput.value.trim();
    const taskPriority =prioritySelect.value;
    const newTask={
        id:Date.now(),
        text:taskText,
        priority:taskPriority,
        completed:false
    }
    tasks.push(newTask);
    taskInput.value="";
    renderTasks();
})
function renderTasks(){
    taskList.innerHTML="";
    tasks.forEach(function(task){
        const li=document.createElement("li");
        li.textContent=task.text;
        taskList.appendChild(li);
    });
}