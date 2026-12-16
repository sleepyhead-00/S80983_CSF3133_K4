
// =====================================
// 1. INITIALIZE SHOPPING CART
// =====================================

let cart = [];


// =====================================
// 2. GET HTML ELEMENTS
// =====================================

const cartCount = document.getElementById("cartCount");

const cartItems = document.getElementById("cartItems");

const cartTotal = document.getElementById("cartTotal");

const toastMessage = document.getElementById("toastMessage");

const toastElement = document.getElementById("cartToast");


// Initialize Bootstrap Toast
const cartToast = new bootstrap.Toast(toastElement);


// =====================================
// 3. ADD TO CART FUNCTION
// =====================================

const addButtons = document.querySelectorAll(".add-to-cart");

addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get product information
        const name = button.dataset.name;

        const price = Number(button.dataset.price);

        // Check whether product already exists
        const existingProduct = cart.find(function(item) {
            return item.name === name;
        });

        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({
                name: name,
                price: price,
                quantity: 1
            });

        }

        // Update cart display
        updateCart();

        // Show toast notification
        toastMessage.textContent = name + " added to cart!";

        cartToast.show();

    });

});


// =====================================
// 4. UPDATE CART FUNCTION
// =====================================

function updateCart() {

    // Calculate total quantity
    let totalQuantity = 0;

    cart.forEach(function(item) {
        totalQuantity += item.quantity;
    });

    // Update navbar badge
    cartCount.textContent = totalQuantity;


    // Clear previous cart items
    cartItems.innerHTML = "";


    // Check if cart is empty
    if (cart.length === 0) {

        cartItems.innerHTML = `
            <li class="list-group-item text-muted">
                Your cart is empty.
            </li>
        `;

    }


    // Display products in cart
    cart.forEach(function(item) {

        const li = document.createElement("li");

        li.className = "list-group-item d-flex justify-content-between align-items-center";

        li.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <br>
                <small>RM ${item.price.toFixed(2)} x ${item.quantity}</small>
            </div>

            <span class="fw-bold">
                RM ${(item.price * item.quantity).toFixed(2)}
            </span>
        `;

        cartItems.appendChild(li);

    });


    // Calculate total price
    let total = 0;

    cart.forEach(function(item) {

        total += item.price * item.quantity;

    });


    // Display total
    cartTotal.textContent = total.toFixed(2);

}


// =====================================
// 5. INITIAL CART DISPLAY
// =====================================

updateCart();
