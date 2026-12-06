const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const Parser = require("rss-parser");
const path = require("path");

const app = express();
const parser = new Parser();
const PORT = 3000;
const FEED_URL = "https://thefactfile.org/feed/";

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "public"));
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));

// Load the feed and return the array of posts
async function getPosts() {
    const feed = await parser.parseURL(FEED_URL);
    return feed.items;
}

// Collect all categories from the posts, without duplicates, sorted A-Z
function getCategories(posts) {
    const all = [];
    posts.forEach((post) => {
        (post.categories || []).forEach((cat) => {
            if (!all.includes(cat)) {
                all.push(cat);
            }
        });
    });
    return all.sort();
}

// GET / - all posts
app.get("/", async (req, res) => {
    try {
        const posts = await getPosts();
        res.render("pages/index", { posts });
    } catch (err) {
        console.error(err);
        res.status(500).send("Could not load the RSS feed");
    }
});

// GET /search - search page, no posts at first
app.get("/search", async (req, res) => {
    try {
        const posts = await getPosts();
        res.render("pages/search", {
            posts: [],
            categories: getCategories(posts),
            message: ""
        });
    } catch (err) {
        console.error(err);
        res.status(500).send("Could not load the RSS feed");
    }
});

// POST /search/title - posts whose title contains the text
app.post("/search/title", async (req, res) => {
    try {
        const text = req.body.title.trim().toLowerCase();
        const posts = await getPosts();

        const found = posts.filter((post) => {
            return post.title.toLowerCase().includes(text);
        });

        res.render("pages/search", {
            posts: found,
            categories: getCategories(posts),
            message: "Found " + found.length + " post(s) with \"" + req.body.title + "\" in the title"
        });
    } catch (err) {
        console.error(err);
        res.status(500).send("Could not load the RSS feed");
    }
});

// POST /search/category - posts that have the chosen category
app.post("/search/category", async (req, res) => {
    try {
        const chosen = req.body.category;
        const posts = await getPosts();

        const found = posts.filter((post) => {
            return (post.categories || []).includes(chosen);
        });

        res.render("pages/search", {
            posts: found,
            categories: getCategories(posts),
            message: "Found " + found.length + " post(s) in the category \"" + chosen + "\""
        });
    } catch (err) {
        console.error(err);
        res.status(500).send("Could not load the RSS feed");
    }
});

app.listen(PORT, () => {
    console.log("Server is running on http://localhost:" + PORT);
    console.log("Search page: http://localhost:" + PORT + "/search");
});