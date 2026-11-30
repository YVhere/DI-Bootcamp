// 1-2. Get the element from the DOM
// 3-4. Type assertion: cast it to HTMLInputElement
const input = document.getElementById("username") as HTMLInputElement;

// 5-6. Access the element's properties
input.value = "Hello from TypeScript!";
input.style.backgroundColor = "lightyellow";

// 7-8. Test: check the value in the console
console.log(input.value);