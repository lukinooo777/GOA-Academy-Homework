// 2) Users API

fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(users => {
        users.forEach(user => {
            console.log(user.name)
            console.log(user.email)
        })
    })


// 3) არასწორი URL

fetch("https://jsonplaceholder.typicode.com/wrong-endpoint")
    .then(response => {
        if (!response.ok) {
            throw new Error("Error")
        }

        return response.json()
    })
    .then(data => {
        console.log(data)
    })
    .catch(error => {
        console.log("დაფიქსირდა შეცდომა მონაცემების წამოღებისას")
    })


// 4) Dog API

fetch("https://dog.ceo/api/breeds/image/random")
    .then(response => response.json())
    .then(data => {
        const image = document.getElementById("dog")

        image.src = data.message
    })


// 5) Posts - async/await

async function getPosts() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
    )

    const posts = await response.json()

    const filteredPosts = posts.filter(post => {
        return post.userId >= 10 && post.userId <= 30
    })

    console.log(filteredPosts)
}

getPosts()


// 6) Todos

fetch("https://jsonplaceholder.typicode.com/todos")
    .then(response => response.json())
    .then(todos => {

        const list = document.getElementById("todoList")

        todos.forEach(todo => {

            const li = document.createElement("li")

            li.textContent = todo.title

            if (todo.completed) {
                li.style.color = "green"
            } else {
                li.style.color = "red"
            }

            list.appendChild(li)
        })
    })


// 7) User + Posts ერთად

const user = fetch(
    "https://jsonplaceholder.typicode.com/users/1"
).then(response => response.json())

const posts = fetch(
    "https://jsonplaceholder.typicode.com/posts?userId=1"
).then(response => response.json())

Promise.all([user, posts])
    .then(([userData, postsData]) => {
        console.log("User:", userData)
        console.log("Posts:", postsData)
    })
    .catch(error => {
        console.log("დაფიქსირდა შეცდომა:", error)
    })