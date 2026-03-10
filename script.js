let total = 0;
let completed = 0;

function addTask(){

let subject = document.getElementById("subject").value;
let task = document.getElementById("task").value;
let time = document.getElementById("time").value; 

if(subject=="" || task=="" || time==""){
alert("Fill all fields");
return;
}

let li = document.createElement("li");

li.innerHTML = subject + " - " + task + " (" + time + ") " +
"<button onclick='completeTask(this)'>Done</button> " +
"<button onclick='deleteTask(this)'>Delete</button>";

document.getElementById("taskList").appendChild(li);

total++;
updateCounter();
}

function completeTask(button){

let li = button.parentElement;

if(!li.classList.contains("completed")){
li.classList.add("completed");
completed++;
updateCounter();
}

}

function deleteTask(button){

let li = button.parentElement;

if(li.classList.contains("completed")){
completed--;
}

li.remove();
total--;

updateCounter();
}

function updateCounter(){

document.getElementById("total").innerText = total;
document.getElementById("completed").innerText = completed;
document.getElementById("remaining").innerText = total - completed;

}