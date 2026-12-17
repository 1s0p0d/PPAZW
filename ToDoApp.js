"use strict";
(function (){ 
const tasks = [];
const form = document.getElementById("task-form");
const titleInput = document.getElementById("title");
const dueInput = document.getElementById("due");
const list = document.getElementById("tasks");
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = titleInput.value.trim();
    if (title === "")
        return;
    tasks.push({
        title,
        dueDate: dueInput.value ? new Date(dueInput.value + "T00:00:00") : null,
    });
    titleInput.value = "";
    dueInput.value = "";
    render();
});
function render() {
    list.innerHTML = "";
    if (tasks.length === 0) {
        const empty = document.createElement("li");
        empty.className = "empty";
        empty.textContent = "Brak planów";
        list.appendChild(empty);
        return;
    }
    for (const task of tasks) {
        const li = document.createElement("li");
        const title = document.createElement("span");
        title.className = "title";
        title.textContent = task.title;
        li.appendChild(title);
        if (task.dueDate) {
            const date = document.createElement("span");
            date.className = "date";
            date.textContent = "→ " + task.dueDate.toLocaleDateString("pl-PL");
            li.appendChild(date);
        }
        list.appendChild(li);
    }
}
render();
});