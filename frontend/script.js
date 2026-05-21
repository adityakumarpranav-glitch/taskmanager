const API = "http://localhost:8080/tasks";

async function fetchTasks() {

    const response = await fetch(API);
    const tasks = await response.json();

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(task => {

        const li = document.createElement("li");

        li.innerHTML = `
            <div class="task-info">
                <span class="task-name">${task.title}</span>
                <span class="task-status">${task.status === "Completed" ? "✓ Done" : "⏳ " + task.status}</span>
            </div>
            <button class="delete-btn" onclick="deleteTask('${task.id}')">Delete</button>
        `;

        taskList.appendChild(li);
    });
}

async function addTask() {

    const input = document.getElementById("taskInput");

    if (!input.value.trim()) return;

    const task = {
        title: input.value,
        status: "Pending"
    };

    await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(task)
    });

    input.value = "";

    fetchTasks();
}

async function deleteTask(id) {

    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    fetchTasks();
}

fetchTasks();