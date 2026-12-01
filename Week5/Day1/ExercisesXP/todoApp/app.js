// Import the TodoList class from the todo.js module
import { TodoList } from "./todo.js";

// Create an instance of the TodoList class
const myTodos = new TodoList();

// Add a few tasks
myTodos.addTask("Finish Node.js exercises");
myTodos.addTask("Push to GitHub");
myTodos.addTask("Go to the gym");
myTodos.addTask("Buy groceries");

// Mark some tasks as complete
myTodos.completeTask("Finish Node.js exercises");
myTodos.completeTask("Push to GitHub");
myTodos.completeTask("Learn Python");

// List all the tasks
myTodos.listTasks();