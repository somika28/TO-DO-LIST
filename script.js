let total = 0;
let completed = 0;

function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if(task === ""){
        alert("Please enter a task");
        return;
    }

    total++;

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = task;

    let actions = document.createElement("div");
    actions.className = "actions";

    let completeBtn = document.createElement("button");
    completeBtn.innerText = "✔";
    completeBtn.className = "completeBtn";

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "🗑";
    deleteBtn.className = "deleteBtn";

    completeBtn.onclick = function(){

        if(!span.classList.contains("completed")){
            span.classList.add("completed");
            completed++;
            updateStats();
        }

    }

    deleteBtn.onclick = function(){

        if(span.classList.contains("completed")){
            completed--;
        }

        total--;
        li.remove();
        updateStats();

    }

    actions.appendChild(completeBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);

    document.getElementById("taskList").appendChild(li);

    input.value = "";

    updateStats();

}

function updateStats(){

    document.getElementById("total").innerText = total;
    document.getElementById("completed").innerText = completed;
    document.getElementById("pending").innerText = total - completed;

}