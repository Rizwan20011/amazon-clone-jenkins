
const products = [
    {
        id: 1,
        name: "Laptop",
        price: 45000,
        image: "https://placehold.co/300x200?text=Laptop"
    },
    {
        id: 2,
        name: "Smartphone",
        price: 18000,
        image: "https://placehold.co/300x200?text=Phone"
    },
    {
        id: 3,
        name: "Headphones",
        price: 1500,
        image: "https://placehold.co/300x200?text=Headphones"
    },
    {
        id: 4,
        name: "Smart Watch",
        price: 2500,
        image: "https://placehold.co/300x200?text=Watch"
    },
    {
        id: 5,
        name: "Keyboard",
        price: 1200,
        image: "https://placehold.co/300x200?text=Keyboard"
    },
    {
        id: 6,
        name: "Camera",
        price: 25000,
        image: "https://placehold.co/300x200?text=Camera"
    }
];

let cart = [];

function displayProducts(items) {

    const container = document.getElementById("product-list");

    container.innerHTML = items.map(product => `
        <div class="product">

            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p class="price">₹${product.price}</p>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>

        </div>
    `).join("");
}

function addToCart(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    cart.push(product);

    document.getElementById("cart-count").innerText =
        cart.length;

    showCart();
}

function showCart() {

    const container = document.getElementById("cart-items");

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <span>${item.name}</span>
            <span>₹${item.price}</span>
        </div>
    `).join("");

    const total = cart.reduce(
        (sum, item) => sum + item.price, 0
    );

    document.getElementById("cart-total").innerText =
        "Total: ₹" + total;
}

function searchProducts() {

    const query = document
        .getElementById("search")
        .value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(query)
    );

    displayProducts(filtered);
}

function scrollToProducts() {

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}

displayProducts(products);
