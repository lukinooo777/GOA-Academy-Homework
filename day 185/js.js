const fs = require("fs");

const data = fs.readFileSync("products.json", "utf-8");

const products = JSON.parse(data);

const updatedProducts = products.filter(product => product.price < 5);

fs.writeFileSync("updated.json", JSON.stringify(updatedProducts, null, 4));

console.log("Products updated successfully!");