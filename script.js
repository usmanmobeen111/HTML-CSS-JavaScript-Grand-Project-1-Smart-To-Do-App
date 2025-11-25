const input = document.getElementById("task-input");
const priority = document.getElementById("priority");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("task-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
render();

addBtn.addEventListener("click", () => {
  if (!input.value.trim()) return;

  const task = {
    id: Date.now(),
    text: input.value,
    priority: priority.value,
  };

  tasks.push(task);
  save();
  render();
  input.value = "";
});

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render() {
  list.innerHTML = "";

  tasks.sort((a, b) => priorityRank(b.priority) - priorityRank(a.priority));

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = `task priority-${task.priority}`;

    li.innerHTML = `
      <span>${task.text}</span>
      <div class="actions">
        <i class="fa-solid fa-trash delete"></i>
      </div>
    `;

    li.querySelector(".delete").onclick = () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      save();
      render();
    };

    list.appendChild(li);
  });
}

function priorityRank(level) {
  return { high: 3, medium: 2, low: 1 }[level];
}
