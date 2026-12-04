const productsDiv = document.getElementById("products")

async function getProducts() {
    try {
        const response = await fetch("https://fakestoreapi.com/products")

        const products = await response.json()

        const evenProducts = products.filter(product => product.id % 2 === 0)

        evenProducts.forEach(product => {

            const div = document.createElement("div")
            div.classList.add("product")

            div.innerHTML = `
                <img src="${product.image}" alt="${product.title}">
                <h2>${product.title}</h2>
                <p>${product.description}</p>
                <div class="price">$${product.price}</div>
            `

            productsDiv.appendChild(div)
        })

    } catch (error) {
        console.log("დაფიქსირდა შეცდომა:", error)
    }
}

getProducts()