
function getProducts() {
    return "Products";
}

function getUsers() {
    return "Users";
}

export { getProducts, getUsers };

export default function getAllProducts() {
    return "All Products";
}

// import მაგალითი:
// import getAllProducts, { getProducts, getUsers } from "./utils.js";

// module.exports და require მაგალითი:
// module.exports = { getProducts, getUsers };
// const { getProducts, getUsers } = require("./utils");

// API-დან პროდუქტებისა და მომხმარებლების წამოღება
export async function fetchProducts() {
    const response = await fetch("https://fakestoreapi.com/products");
    return await response.json();
}

export async function fetchUsers() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    return await response.json();
}
