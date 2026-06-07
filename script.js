let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks(filter="all"){

    const taskList = document.getElementById("taskList");
    taskList.innerHTML="";

    let filteredTasks = tasks;

    if(filter==="active"){
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if(filter==="completed"){
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach((task,index)=>{

        const li = document.createElement("li");

        li.innerHTML = `
        <span class="${task.completed ? 'completed':''}">
        ${task.text}
        </span>

        <div>
        <button onclick="toggleTask(${index})">Done</button>
        <button onclick="editTask(${index})">Edit</button>
        <button onclick="deleteTask(${index})">Delete</button>
        </div>
        `;

        taskList.appendChild(li);
    });
}

function addTask(){

    const input = document.getElementById("taskInput");

    if(input.value.trim()===""){
        return;
    }

    tasks.push({
        text:input.value,
        completed:false
    });

    saveTasks();
    displayTasks();

    input.value="";
}

function toggleTask(index){

    tasks[index].completed = !tasks[index].completed;

    saveTasks();
    displayTasks();
}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();
    displayTasks();
}

function editTask(index){

    let newTask = prompt("Edit Task", tasks[index].text);

    if(newTask){
        tasks[index].text = newTask;

        saveTasks();
        displayTasks();
    }
}

function filterTasks(type){
    displayTasks(type);
}

displayTasks();