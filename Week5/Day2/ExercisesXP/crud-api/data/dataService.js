// Import the axios module
const axios = require("axios");

// Function that fetches all the posts from the JSONPlaceholder API
async function fetchPosts() {
    const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
    return response.data;
}

// Export the fetchPosts function
module.exports = { fetchPosts };