
import { fetchPosts } from "./api.js";
import saveToLocal from "./storage.js";

async function initApp() {

    // Fetch all posts
    const posts = await fetchPosts();

    // Get only first 5 posts
    const topFivePosts = posts.slice(0, 5);

    // Display posts in console
    topFivePosts.forEach((post, index) => {

        console.log(`
Post Number: ${index + 1}
Title: ${post.title}
Body: ${post.body}
---------------------------
        `);

    });

    // Save posts into Local Storage
    await saveToLocal(topFivePosts);

}


// Start application
initApp();