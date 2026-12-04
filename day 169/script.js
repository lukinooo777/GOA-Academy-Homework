const button = document.getElementById("button")
const productsDiv = document.getElementById("products")

async function getProducts() {
    const response = await fetch("https://fakestoreapi.com/products")
    const products = await response.json()

    return products
}

button.addEventListener("click", async () => {
    const products = await getProducts()

    productsDiv.innerHTML = ""

    products.forEach(product => {
        const div = document.createElement("div")

        div.innerHTML = `
            <img src="${product.image}" width="150">
            <h2>${product.title}</h2>
            <p>${product.description}</p>
            <p>Price: $${product.price}</p>
        `

        productsDiv.appendChild(div)
    })
})