let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const typeTask = document.querySelector("#taskInput");
const addButton = document.querySelector("#addBtn");
const ul = document.querySelector("#taskList");

function createTask(taskValue) {

    let newTask = document.createElement("li");
    ul.append(newTask);
    
    let newSpan = document.createElement("span");
    newTask.prepend(newSpan);
    newSpan.textContent = taskValue;

    let deleteButoon = document.createElement("button");
    deleteButoon.innerHTML = `<i class="fa-solid fa-trash-can"></i>`;
    deleteButoon.classList.add("delete-btn")
    newTask.append(deleteButoon);

    
    deleteItem(deleteButoon);
    taskChecker(newTask)
}

for (const task of tasks) {
    createTask(task)
}


function saveTasks(){
    localStorage.setItem("tasks" , JSON.stringify(tasks))
}

typeTask.addEventListener("keydown",(event)=>{
    if(event.key === "Enter"){
        addButton.click()
    }
})

document.addEventListener("keydown",(event)=>{
    if(event.key === "/"){
        event.preventDefault(); // prevent to print "/"
        typeTask.focus()
    }
})

addButton.addEventListener("click" , ()=>{
    if(typeTask.value === ""){
        return ;
    }   
    tasks.push(typeTask.value);
    saveTasks();

    createTask(typeTask.value)
    
    typeTask.value = "";
    typeTask.focus();

})

function deleteItem(deleteButton){
    deleteButton.addEventListener("click",()=>{
        
        let deleteIt = deleteButton.parentElement;

        let taskText = deleteIt.querySelector("span").textContent;
 
        let index = tasks.indexOf(taskText);

        tasks.splice(index, 1) ;

        saveTasks();

        deleteIt.remove();
        
        
    })
}

function taskChecker(newTask){
    newTask.addEventListener("click",()=>{
        if(newTask.classList.contains("completed")){
            newTask.classList.remove("completed")
        } else {
            newTask.classList.add("completed")
        }
    })
}

