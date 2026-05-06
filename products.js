import { products } from "./Data.js";

let html = "";

products.forEach(
    (product) =>
    (hmtl += `
        <div class="product-container">
            <p class = "productname">${product.description}</p>
            <p>${product.price}</p>
            <p>${product.quantity} pcs</p>
            <p>${product.isAvailable ? "Available" : "Not Available"}</p>
            <button class="add-to-cart">Add to Cart</button>
        </div>
 `),
);
document.getElementById("product-list").innerHTML = hmtl; s