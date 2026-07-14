let cartCount = 0;

const button = document.getElementById("addCartButton");
const cartCounter = document.getElementById("cart-count");
const cartProduct = document.getElementById("cart-product");

button.addEventListener("click", () => {
    cartCount++;
    cartCounter.textContent = cartCount;

    cartProduct.textContent = `Nike Air Max x ${cartCount} - $129.99`;

    alert(`Item added to the cart!`);
});
