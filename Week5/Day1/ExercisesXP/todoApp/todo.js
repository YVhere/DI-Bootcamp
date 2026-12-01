export class TodoList {
    constructor() {
        this.tasks = [];
    }

    // Add a new task
    addTask(title) {
        this.tasks.push({ title: title, completed: false });
        console.log("Added: " + title);
    }

    // Mark a task as complete
    completeTask(title) {
        const task = this.tasks.find((t) => t.title === title);

        if (task) {
            task.completed = true;
            console.log("Completed: " + title);
        } else {
            console.log("Task not found: " + title);
        }
    }

    // List all the tasks
    listTasks() {
        console.log("--- My tasks ---");
        this.tasks.forEach((task, index) => {
            const status = task.completed ? "[x]" : "[ ]";
            console.log((index + 1) + ". " + status + " " + task.title);
        });
    }
}