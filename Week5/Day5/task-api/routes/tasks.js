const express = require("express");
const fs = require("fs/promises");
const path = require("path");

const router = express.Router();

// Full path to tasks.json (works from any folder)
const TASKS_FILE = path.join(__dirname, "..", "data", "tasks.json");

// Read all tasks from the JSON file
async function readTasks() {
    const content = await fs.readFile(TASKS_FILE, "utf8");
    return JSON.parse(content);
}

// Write all tasks to the JSON file
async function writeTasks(tasks) {
    await fs.writeFile(TASKS_FILE, JSON.stringify(tasks, null, 2), "utf8");
}

// Validation of the data from the user
function validateTask(body, isUpdate) {
    const { title, description, completed } = body;

    if (!isUpdate && (title === undefined || title === "")) {
        return "title is required";
    }
    if (title !== undefined && (typeof title !== "string" || title.trim() === "")) {
        return "title must be a non-empty string";
    }
    if (description !== undefined && typeof description !== "string") {
        return "description must be a string";
    }
    if (completed !== undefined && typeof completed !== "boolean") {
        return "completed must be true or false";
    }
    return null;
}

// GET /tasks - all tasks
router.get("/", async (req, res, next) => {
    try {
        const tasks = await readTasks();
        res.json(tasks);
    } catch (error) {
        next(error);
    }
});

// GET /tasks/:id - one task
router.get("/:id", async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        const tasks = await readTasks();
        const task = tasks.find((t) => t.id === id);

        if (!task) {
            return res.status(404).json({ message: "Task with id " + id + " not found" });
        }
        res.json(task);
    } catch (error) {
        next(error);
    }
});

// POST /tasks - create a task
router.post("/", async (req, res, next) => {
    try {
        const errorMessage = validateTask(req.body, false);
        if (errorMessage) {
            return res.status(400).json({ message: errorMessage });
        }

        const tasks = await readTasks();
        const newTask = {
            id: tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1,
            title: req.body.title.trim(),
            description: req.body.description || "",
            completed: req.body.completed || false
        };

        tasks.push(newTask);
        await writeTasks(tasks);

        res.status(201).json(newTask);
    } catch (error) {
        next(error);
    }
});

// PUT /tasks/:id - update a task
router.put("/:id", async (req, res, next) => {
    try {
        const errorMessage = validateTask(req.body, true);
        if (errorMessage) {
            return res.status(400).json({ message: errorMessage });
        }

        const id = Number(req.params.id);
        const tasks = await readTasks();
        const task = tasks.find((t) => t.id === id);

        if (!task) {
            return res.status(404).json({ message: "Task with id " + id + " not found" });
        }

        const { title, description, completed } = req.body;
        if (title !== undefined) task.title = title.trim();
        if (description !== undefined) task.description = description;
        if (completed !== undefined) task.completed = completed;

        await writeTasks(tasks);
        res.json(task);
    } catch (error) {
        next(error);
    }
});

// DELETE /tasks/:id - delete a task
router.delete("/:id", async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        const tasks = await readTasks();
        const index = tasks.findIndex((t) => t.id === id);

        if (index === -1) {
            return res.status(404).json({ message: "Task with id " + id + " not found" });
        }

        const deleted = tasks.splice(index, 1);
        await writeTasks(tasks);

        res.json({ message: "Task deleted", task: deleted[0] });
    } catch (error) {
        next(error);
    }
});

module.exports = router;