const blogForm = document.getElementById("blogForm");
const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const categoryInput = document.getElementById("category");
const contentInput = document.getElementById("content");
const postInput = document.getElementById("posts");

const posts = [];

blogForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const post = {
        title: titleInput.value,
        author: authorInput.value,
        category: categoryInput.value,
        content: contentInput.value
    };

    posts.push(post);
    
    displayPosts();

    blogForm.reset();

});

function displayPosts() {

    postInput.innerHTML = "";

    posts.forEach(function(post, index) {

        const blogCard = document.createElement("div");

        blogCard.classList.add("blog-card");

        blogCard.innerHTML = `
            
            <h2>${post.title}</h2>
            <h4>Author: ${post.author}</h4>
            <p><strong>Category:</strong> ${post.category}</p>
            <p>${post.content}</p>

            <button onclick="editPost(${index})">Edit</button>

            <button onclick="deletePost(${index})">Delete</button>
        `;

        postInput.appendChild(blogCard);
    });
};

function editPost(index) {
    const post = posts[index];
    titleInput.value = post.title;
    authorInput.value = post.author;
    categoryInput.value = post.category;
    contentInput.value = post.content;
    posts.splice(index, 1);
    displayPosts();
}

function deletePost(index) {
    posts.splice(index, 1);
    displayPosts();
}
