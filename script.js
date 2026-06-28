const products = [
    {
        name: "iPhone 17 Pro Max",
        price: 1399,
        image: "images/iphone-17-pro-max.webp"
    },
    {
        name: "iPhone 17",
        price: 999,
        image: "images/iphone-17.webp"
    },
    {
        name: "MacBook Air M4",
        price: 1199,
        image: "images/macbook-air-m4.webp"
    },
    {
        name: "MacBook Pro M4",
        price: 1999,
        image: "images/macbook-pro-m4.webp"
    },
    {
        name: "iPad Air",
        price: 599,
        image: "images/ipad-air.webp"
    },
    {
        name: "AirPods Pro 3",
        price: 249,
        image: "images/airpods.pro-3.webp"
    },
    {
        name: "Apple Watch Ultra 3",
        price: 799,
        image: "images/apple-watch-ultra-3.webp"
    },
    {
        name: "HomePod",
        price: 299,
        image: "images/homepod.webp"

    }
];

const cart = JSON.parse(localStorage.getItem("cart")) || [];

const productList = document.getElementById("productList");
const cartList = document.getElementById("cartList");
const totalPrice = document.getElementById("totalPrice");
const clearCartBtn = document.getElementById("clearCartBtn");
const searchInput = document.getElementById("searchInput");
const cartTitle = document.getElementById("cartTitle");

function renderProducts(productArray = products) {

    productList.innerHTML = "";

    productArray.forEach(product => {

        const card = document.createElement("div");
        card.classList.add("product-card");

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price}</p>
            <button onclick="addToCart('${product.name}')">Add To Cart</button>
        `;

        productList.appendChild(card);

    });

}

function addToCart(productName) {

    const product = products.find(item => item.name === productName);

    cart.push(product);

    saveCart();
    renderCart();

}

function renderCart() {

    cartList.innerHTML = "";
    cartTitle.textContent = `Shopping Cart (${cart.length})`;

    let total = 0;

    if (cart.length === 0) {
        cartList.innerHTML = "<p>Your cart is empty</p>";
    }

    cart.forEach((product, index) => {

        total += product.price;

        const item = document.createElement("div");

        item.innerHTML = `
            ${product.name} - $${product.price}
            <button>X</button>
        `;

        const deleteBtn = item.querySelector("button");

        deleteBtn.addEventListener("click", () => {

            cart.splice(index, 1);
            saveCart()
            renderCart();

        });

        cartList.appendChild(item);

    });

    totalPrice.textContent = `Total: $${total}`;

}
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

renderProducts();
renderCart();

clearCartBtn.addEventListener("click", () => {
    cart.length = 0;
    saveCart();
    renderCart();
});

searchInput.addEventListener("input", () => {
    const searchText = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(product => product.name.toLowerCase().includes(searchText)
    );

    renderProducts(filteredProducts);
});
