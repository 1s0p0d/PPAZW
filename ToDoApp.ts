export{};

interface TodoItem {
  title: string;
  dueDate: Date | null;
}
 
const tasks: TodoItem[] = [];

const form = document.getElementById("task-form") as HTMLFormElement;
const titleInput = document.getElementById("title") as HTMLInputElement;
const dueInput = document.getElementById("due") as HTMLInputElement;
const list = document.getElementById("tasks") as HTMLUListElement;

form.addEventListener("submit", (event: Event): void => {
  event.preventDefault();

  const title = titleInput.value.trim();
  if (title === "") return;

  tasks.push({
    title,
    dueDate: dueInput.value ? new Date(dueInput.value + "T00:00:00") : null,
  });

  titleInput.value = ""; 
  dueInput.value = "";
  render();
});



function render(): void {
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

