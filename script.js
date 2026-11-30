// ==========================================
// FOODISTAN - FOOD ITEMS
// ==========================================

const foodItems = [
    {
        id: 1,
        name: "Cheese Burger",
        category: "Burgers",
        price: 120,
        image: "cheeseBurger.jfif",
        description: "Delicious cheese burger"
    },
    {
        id: 2,
        name: "Veg Pizza",
        category: "Pizza",
        price: 250,
        image: "vegPizza.jfif",
        description: "Fresh vegetable pizza"
    },
    {
        id: 3,
        name: "French Fries",
        category: "Snacks",
        price: 90,
        image: "frenchFries.jfif",
        description: "Crispy golden fries"
    },
    {
        id: 4,
        name: "Hakka Noodles",
        category: "Noodles",
        price: 150,
        image: "hakkaNoodles.jfif",
        description: "Tasty vegetable noodles"
    },
    {
        id: 5,
        name: "Chicken Burger",
        category: "Burgers",
        price: 180,
        image: "chickenBurger.jfif",
        description: "Juicy chicken burger"
    },
    {
        id: 6,
        name: "Chicken Cheese Sandwich",
        category: "Sandwiches",
        price: 150,
        image: "chickenCheeseSandwich.jfif",
        description: "Cheesy chicken sandwich"
    },
    {
        id: 7,
        name: "Veg Sandwich",
        category: "Sandwiches",
        price: 100,
        image: "vegSandwich.jfif",
        description: "Sandwich filled with fresh vegies"
    },
    {
        id: 8,
        name: "Chicken Tikka Pizza",
        category: "Pizza",
        price: 280,
        image: "chickenTikkaPizza.jfif",
        description: "Tasty pizza with roasted chicken and cheese"
    },
    {
        id: 9,
        name: "Chicken Noodles",
        category: "Noodles",
        price: 220,
        image: "chickenNoodles.jfif",
        description: "Juicy chicken noodles"
    },
    {
        id: 10,
        name: "Foodistan's Special Chicken Combo",
        category: "Combos",
        price: 850,
        image: "chickenCombo.jfif",
        description: "All chicken items 1pcs + 500ml Coke Complimentary"
    },
    {
        id: 11,
        name: "Foodistan's Special Veg Combo",
        category: "Combos",
        price: 550,
        image: "vegCombo.webp",
        description: "All veg items 1pcs + 500ml Coke Complimentary"
    },
    {
        id: 12,
        name: "Coke 500ml",
        category: "Beverages",
        price: 50,
        image: "coke500ml.jfif",
        description: "Refreshing 500ml Coca-Cola soft drink, served chilled."
    },
    {
        id: 13,
        name: "Fruit flavored Ice Tea",
        category: "Beverages",
        price: 100,
        image: "fruitIceTea.jfif",
        description: "Options like kiwi, lemon, peach, and raspberry, served over ice for a refreshing experience."
    },
    {
        id: 14,
        name: "Thick Shake",
        category: "Beverages",
        price: 150,
        image: "thickShakes.jfif",
        description: "A thick and creamy shake with a variety of fruit, chocolate, butterscotch, dry fruits and vanilla flavors, served in a tall glass."
    },
    {
        id: 15,
        name: "Milk Shake With Ice Cream",
        category: "Beverages",
        price: 130,
        image: "milkShakes.jpg",
        description: "A creamy milkshake available in flavors like chocolate, vanilla, butterscotch and all type of fruits flavors, served in a tall glass with scoup of your favorite ice cream."
    }
];

// ==========================================
// DOM ELEMENTS
// ==========================================

const foodContainer = document.getElementById("food-container");
const cartItemsContainer = document.getElementById("cart-items");

const subtotalElement = document.getElementById("subtotal");
const deliveryFeeElement = document.getElementById("delivery-fee");
const grandTotalElement = document.getElementById("grand-total");

const placeOrderBtn = document.getElementById("place-order-btn");
const orderStatus = document.getElementById("order-status");
const orderHistoryContainer = document.getElementById("order-history");

const categoryButtons = document.querySelectorAll(".category-btn");

const paymentBtn = document.getElementById("payment-btn");
const paymentStatus = document.getElementById("payment-status");

const checkoutSubtotal = document.getElementById("checkout-subtotal");
const checkoutDelivery = document.getElementById("checkout-delivery");
const checkoutTotal = document.getElementById("checkout-total");

const paymentOptions = document.querySelectorAll(
    'input[name="payment"]'
);

// ==========================================
// APPLICATION STATE
// ==========================================

let cart = JSON.parse(localStorage.getItem("foodCart")) || [];

let orderHistory =
    JSON.parse(localStorage.getItem("foodOrders")) || [];

let selectedCategory = "All";
let isProcessing = false;

const DELIVERY_FEE = 30;
const CANCELLATION_TIME = 2 * 60 * 1000;
const DELIVERY_TIME = 20 * 1000;

const orderTimers = new Map();

// ==========================================
// SAVE DATA
// ==========================================

function saveData() {

    localStorage.setItem(
        "foodCart",
        JSON.stringify(cart)
    );

    localStorage.setItem(
        "foodOrders",
        JSON.stringify(orderHistory)
    );
}

// ==========================================
// UPDATE ORDER STATUS MESSAGE
// ==========================================

function updateOrderStatusMessage() {

    const latestOrder = orderHistory[0];

    if (!latestOrder) {
        orderStatus.textContent = "";
        return;
    }

    if (latestOrder.status === "Preparing") {

        orderStatus.textContent =
            "🎉 Order confirmed! You can cancel it within 2 minutes.";

    } else if (latestOrder.status === "Out for Delivery") {

        orderStatus.textContent =
            "🚚 Your order is out for delivery!";

    } else {

        orderStatus.textContent = "";
    }
}

// ==========================================
// DISPLAY FOOD ITEMS
// ==========================================

function displayFoodItems() {

    foodContainer.innerHTML = "";

    const filteredItems =
        selectedCategory === "All"
            ? foodItems
            : foodItems.filter(
                (item) => item.category === selectedCategory
            );

    filteredItems.forEach((item) => {

        const foodCard = document.createElement("div");

        foodCard.className = "food-card";

        foodCard.innerHTML = `
            <img
                src="${item.image}"
                alt="${item.name}"
                onerror="this.src='https://placehold.co/400x250?text=Food'"
            >

            <div class="food-info">
                <h3>${item.name}</h3>

                <p>${item.description}</p>

                <div class="food-price">
                    ₹${item.price}
                </div>

                <button
                    class="add-btn"
                    data-id="${item.id}"
                    ${isProcessing ? "disabled" : ""}
                >
                    Add to Cart
                </button>
            </div>
        `;

        foodContainer.appendChild(foodCard);
    });
}

// ==========================================
// CATEGORY FILTER
// ==========================================

categoryButtons.forEach((button) => {

    button.addEventListener("click", () => {

        categoryButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        displayFoodItems();
    });
});

// ==========================================
// ADD FOOD TO CART
// ==========================================

foodContainer.addEventListener("click", (event) => {

    const addButton = event.target.closest(".add-btn");

    if (!addButton || isProcessing) return;

    const foodId = Number(addButton.dataset.id);

    const existingItem = cart.find(
        (item) => item.id === foodId
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        const food = foodItems.find(
            (item) => item.id === foodId
        );

        if (!food) return;

        cart.push({
            ...food,
            quantity: 1
        });
    }

    saveData();

    renderCart();

    alert("Food added to cart!");
});

// ==========================================
// RENDER CART
// ==========================================

function renderCart() {

    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {

        cartItemsContainer.innerHTML = `
            <p class="empty-cart">
                Your cart is empty.
            </p>
        `;
    }

    cart.forEach((item) => {

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <div>
                <h4>${item.name}</h4>

                <p>₹${item.price} × ${item.quantity}</p>
            </div>

            <div class="quantity-controls">

                <button
                    data-action="decrease"
                    data-id="${item.id}"
                    ${isProcessing ? "disabled" : ""}
                >
                    −
                </button>

                <span>${item.quantity}</span>

                <button
                    data-action="increase"
                    data-id="${item.id}"
                    ${isProcessing ? "disabled" : ""}
                >
                    +
                </button>

                <button
                    class="remove-btn"
                    data-action="remove"
                    data-id="${item.id}"
                    ${isProcessing ? "disabled" : ""}
                >
                    Remove
                </button>

            </div>
        `;

        cartItemsContainer.appendChild(cartItem);
    });

    updateCartSummary();
}

// ==========================================
// CART QUANTITY AND REMOVE ACTIONS
// ==========================================

cartItemsContainer.addEventListener("click", (event) => {

    if (isProcessing) return;

    const button = event.target.closest("button");

    if (!button) return;

    const action = button.dataset.action;
    const foodId = Number(button.dataset.id);

    if (!action) return;

    const item = cart.find(
        (item) => item.id === foodId
    );

    if (!item) return;

    if (action === "increase") {

        item.quantity++;

    } else if (action === "decrease") {

        item.quantity--;

        if (item.quantity <= 0) {

            cart = cart.filter(
                (item) => item.id !== foodId
            );
        }

    } else if (action === "remove") {

        cart = cart.filter(
            (item) => item.id !== foodId
        );
    }

    saveData();

    renderCart();
});

// ==========================================
// GET SELECTED PAYMENT METHOD
// ==========================================

function getSelectedPaymentMethod() {

    const selectedPayment = document.querySelector(
        'input[name="payment"]:checked'
    );

    return selectedPayment ? selectedPayment.value : "";
}

// ==========================================
// CALCULATE CART TOTAL
// ==========================================

function updateCartSummary() {

    const subtotal = cart.reduce(
        (total, item) =>
            total + item.price * item.quantity,
        0
    );

    const deliveryFee =
        cart.length > 0 ? DELIVERY_FEE : 0;

    const grandTotal = subtotal + deliveryFee;

    subtotalElement.textContent = `₹${subtotal}`;

    deliveryFeeElement.textContent = `₹${deliveryFee}`;

    grandTotalElement.textContent = `₹${grandTotal}`;

    // Update checkout summary

    checkoutSubtotal.textContent = `₹${subtotal}`;

    checkoutDelivery.textContent = `₹${deliveryFee}`;

    checkoutTotal.textContent = `₹${grandTotal}`;

    // Update button states

    placeOrderBtn.disabled =
        cart.length === 0 || isProcessing;

    paymentBtn.disabled =
        cart.length === 0 ||
        isProcessing ||
        !getSelectedPaymentMethod();
}

// ==========================================
// PROCEED TO CHECKOUT
// ==========================================

function proceedToCheckout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;
    }

    const confirmed = confirm(
        "Are you sure you want to proceed to checkout?"
    );

    if (!confirmed) return;

    updateCartSummary();

    document.getElementById("checkout").scrollIntoView({
        behavior: "smooth"
    });
}

placeOrderBtn.addEventListener(
    "click",
    proceedToCheckout
);

// ==========================================
// PAYMENT METHOD SELECTION
// ==========================================

paymentOptions.forEach((option) => {

    option.addEventListener("change", () => {

        updateCartSummary();

        paymentStatus.textContent = "";
    });
});

// ==========================================
// SIMULATED PAYMENT PROCESS
// ==========================================

function processOrder() {

    return new Promise((resolve) => {

        setTimeout(() => {

            resolve("Payment successful!");

        }, 2000);
    });
}

// ==========================================
// CLEAR ORDER TIMERS
// ==========================================

function clearOrderTimers(orderId) {

    const timers = orderTimers.get(orderId);

    if (timers) {

        clearTimeout(timers.preparingTimer);

        clearTimeout(timers.deliveryTimer);

        orderTimers.delete(orderId);
    }
}

// ==========================================
// SCHEDULE ORDER STATUS CHANGES
// ==========================================

function scheduleOrder(order) {

    clearOrderTimers(order.id);

    if (
        order.status !== "Preparing" &&
        order.status !== "Out for Delivery"
    ) {
        return;
    }

    const timers = {};

    // Preparing → Out for Delivery

    if (order.status === "Preparing") {

        const preparingDelay = Math.max(
            0,
            order.cancelUntil - Date.now()
        );

        timers.preparingTimer = setTimeout(() => {

            const currentOrder = orderHistory.find(
                (item) => item.id === order.id
            );

            if (
                !currentOrder ||
                currentOrder.status !== "Preparing"
            ) {
                return;
            }

            currentOrder.status = "Out for Delivery";

            saveData();

            displayOrderHistory();

            updateOrderStatusMessage();

            scheduleOrder(currentOrder);

        }, preparingDelay);
    }

    // Out for Delivery → Delivered

    if (order.status === "Out for Delivery") {

        const deliveryDelay = Math.max(
            0,
            order.deliveryAt - Date.now()
        );

        timers.deliveryTimer = setTimeout(() => {

            const currentOrder = orderHistory.find(
                (item) => item.id === order.id
            );

            if (
                !currentOrder ||
                currentOrder.status !== "Out for Delivery"
            ) {
                return;
            }

            currentOrder.status = "Delivered";

            // COD payment becomes paid after delivery

            if (currentOrder.paymentMethod === "COD") {

                currentOrder.paymentStatus =
                    "Paid (Cash on Delivery)";
            }

            saveData();

            displayOrderHistory();

            updateOrderStatusMessage();

            orderTimers.delete(order.id);

        }, deliveryDelay);
    }

    orderTimers.set(order.id, timers);
}

// ==========================================
// CREATE ORDER AFTER PAYMENT
// ==========================================

async function createOrder(paymentMethod) {

    if (cart.length === 0 || isProcessing) return;

    if (!paymentMethod) return;

    isProcessing = true;

    paymentBtn.textContent = "Processing...";

    updateCartSummary();

    displayFoodItems();

    renderCart();

    paymentStatus.textContent =
        paymentMethod === "COD"
            ? "Confirming your order..."
            : "Processing your payment...";

    try {

        await processOrder();

        const orderedItems = cart.map(
            (item) => ({ ...item })
        );

        const subtotal = orderedItems.reduce(
            (total, item) =>
                total + item.price * item.quantity,
            0
        );

        const now = Date.now();

        const newOrder = {

            id: now,

            items: orderedItems,

            total: subtotal + DELIVERY_FEE,

            date: new Date(now).toLocaleString(),

            paymentMethod: paymentMethod,

            paymentStatus:
                paymentMethod === "COD"
                    ? "Pending (Cash on Delivery)"
                    : "Paid",

            status: "Preparing",

            cancelUntil: now + CANCELLATION_TIME,

            deliveryAt:
                now + CANCELLATION_TIME + DELIVERY_TIME
        };

        orderHistory.unshift(newOrder);

        cart = [];

        // Reset selected payment method

        paymentOptions.forEach((option) => {
            option.checked = false;
        });

        saveData();

        renderCart();

        displayOrderHistory();

        scheduleOrder(newOrder);

        updateOrderStatusMessage();

        paymentStatus.textContent =
            paymentMethod === "COD"
                ? "🎉 Order confirmed! Pay when your order arrives."
                : "✅ Payment successful! Your order is confirmed.";

        document.getElementById("orders").scrollIntoView({
            behavior: "smooth"
        });

    } catch (error) {

        console.error("Order processing error:", error);

        paymentStatus.textContent =
            "Something went wrong. Please try again.";

    } finally {

        isProcessing = false;

        paymentBtn.textContent = "Confirm Payment";

        displayFoodItems();

        renderCart();

        updateCartSummary();
    }
}

// ==========================================
// MAKE PAYMENT
// ==========================================

function makePayment() {

    if (isProcessing) return;

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;
    }

    const paymentMethod = getSelectedPaymentMethod();

    if (!paymentMethod) {

        alert("Please select a payment method!");

        return;
    }

    createOrder(paymentMethod);
}

paymentBtn.addEventListener("click", makePayment);

// ==========================================
// CANCEL ORDER
// ==========================================

function cancelOrder(orderId) {

    const order = orderHistory.find(
        (item) => item.id === orderId
    );

    if (!order) return;

    if (
        order.status !== "Preparing" ||
        Date.now() >= order.cancelUntil
    ) {

        alert(
            "Sorry! The cancellation time for this order has expired."
        );

        return;
    }

    const confirmed = confirm(
        "Are you sure you want to cancel this order?"
    );

    if (!confirmed) return;

    clearOrderTimers(orderId);

    order.status = "Cancelled";

    order.cancelledAt = Date.now();

    // Refund simulation for UPI and Card payments

    if (
        order.paymentMethod === "UPI" ||
        order.paymentMethod === "Card"
    ) {

        order.paymentStatus = "Refunded";

    } else if (order.paymentMethod === "COD") {

        order.paymentStatus = "Not Paid (Order Cancelled)";
    }

    saveData();

    displayOrderHistory();

    updateOrderStatusMessage();

    alert(
        order.paymentStatus === "Refunded"
            ? "Your order has been cancelled successfully. Your payment has been marked as refunded."
            : "Your COD order has been cancelled successfully."
    );
}

// ==========================================
// DISPLAY ORDER HISTORY
// ==========================================

function displayOrderHistory() {

    orderHistoryContainer.innerHTML = "";

    if (orderHistory.length === 0) {

        orderHistoryContainer.innerHTML = `
            <p class="empty-history">
                No orders placed yet.
            </p>
        `;

        return;
    }

    orderHistory.forEach((order) => {

        const orderCard = document.createElement("div");

        orderCard.className = "order-card";

        const itemNames = order.items
            .map(
                (item) =>
                    `${item.name} × ${item.quantity}`
            )
            .join(", ");

        const statusClass = order.status
            .toLowerCase()
            .replaceAll(" ", "-");

        const paymentStatus =
            order.paymentStatus || "Not Available";

        let paymentClass = "payment-status-pending";

        if (paymentStatus.startsWith("Paid")) {

            paymentClass = "payment-status-paid";

        } else if (paymentStatus === "Refunded") {

            paymentClass = "payment-status-refunded";

        } else if (paymentStatus.startsWith("Not Paid")) {

            paymentClass = "payment-status-not-paid";
        }

        let cancellationSection = "";

        // Show Cancel Order only during the cancellation window

        if (
            order.status === "Preparing" &&
            order.cancelUntil &&
            Date.now() < order.cancelUntil
        ) {

            cancellationSection = `
                <p class="cancel-countdown">
                    Cancellation available for:
                    <span data-countdown-id="${order.id}"></span>
                </p>

                <button
                    class="cancel-order-btn"
                    data-cancel-id="${order.id}"
                >
                    Cancel Order
                </button>
            `;
        }

        orderCard.innerHTML = `
            <h3>Order #${order.id}</h3>

            <p>
                <strong>Items:</strong>
                ${itemNames}
            </p>

            <p>
                <strong>Total:</strong>
                ₹${order.total}
            </p>

            <p>
                <strong>Date:</strong>
                ${order.date}
            </p>

            <p>
                <strong>Payment Method:</strong>
                ${order.paymentMethod || "Not Available"}
            </p>

            <p>
                <strong>Payment Status:</strong>

                <span class="payment-status ${paymentClass}">
                    ${paymentStatus}
                </span>
            </p>

            <p>
                <strong>Order Status:</strong>

                <span class="order-status-${statusClass}">
                    ${order.status}
                </span>
            </p>

            ${cancellationSection}
        `;

        orderHistoryContainer.appendChild(orderCard);
    });

    updateCountdowns();
}

// ==========================================
// UPDATE CANCELLATION COUNTDOWN
// ==========================================

function updateCountdowns() {

    const countdownElements = document.querySelectorAll(
        "[data-countdown-id]"
    );

    countdownElements.forEach((element) => {

        const orderId = Number(
            element.dataset.countdownId
        );

        const order = orderHistory.find(
            (item) => item.id === orderId
        );

        if (!order || order.status !== "Preparing") {
            return;
        }

        const remainingTime =
            order.cancelUntil - Date.now();

        const cancelButton = orderHistoryContainer.querySelector(
            `[data-cancel-id="${orderId}"]`
        );

        if (remainingTime <= 0) {

            element.textContent = "00:00";

            if (cancelButton) {
                cancelButton.disabled = true;
                cancelButton.textContent = "Cancellation Expired";
            }

            return;
        }

        const minutes = Math.floor(
            remainingTime / 60000
        );

        const seconds = Math.floor(
            (remainingTime % 60000) / 1000
        );

        element.textContent =
            `${String(minutes).padStart(2, "0")}:` +
            `${String(seconds).padStart(2, "0")}`;
    });
}

// ==========================================
// CANCEL BUTTON CLICK HANDLING
// ==========================================

orderHistoryContainer.addEventListener("click", (event) => {

    const cancelButton = event.target.closest(
        "[data-cancel-id]"
    );

    if (!cancelButton || cancelButton.disabled) return;

    const orderId = Number(
        cancelButton.dataset.cancelId
    );

    cancelOrder(orderId);
});

// ==========================================
// RESTORE ORDERS AFTER PAGE REFRESH
// ==========================================

function restoreOrders() {

    const now = Date.now();

    orderHistory.forEach((order) => {

        // Restore payment status for completed COD orders

        if (
            order.status === "Delivered" &&
            order.paymentMethod === "COD"
        ) {

            order.paymentStatus =
                "Paid (Cash on Delivery)";
        }

        // Restore refund status for cancelled online orders

        if (
            order.status === "Cancelled" &&
            (
                order.paymentMethod === "UPI" ||
                order.paymentMethod === "Card"
            ) &&
            order.paymentStatus === "Paid"
        ) {

            order.paymentStatus = "Refunded";
        }

        // Handle older orders without timer information

        if (!order.cancelUntil || !order.deliveryAt) {

            if (
                order.status === "Preparing" ||
                order.status === "Out for Delivery"
            ) {

                order.status = "Delivered";

                if (order.paymentMethod === "COD") {

                    order.paymentStatus =
                        "Paid (Cash on Delivery)";
                }
            }

            return;
        }

        // Preparing → Out for Delivery

        if (
            order.status === "Preparing" &&
            now >= order.cancelUntil
        ) {

            order.status = "Out for Delivery";
        }

        // Out for Delivery → Delivered

        if (
            order.status === "Out for Delivery" &&
            now >= order.deliveryAt
        ) {

            order.status = "Delivered";

            if (order.paymentMethod === "COD") {

                order.paymentStatus =
                    "Paid (Cash on Delivery)";
            }
        }

        // Restart timers for active orders

        if (
            order.status === "Preparing" ||
            order.status === "Out for Delivery"
        ) {

            scheduleOrder(order);
        }
    });

    saveData();
}

// ==========================================
// INITIAL DISPLAY
// ==========================================

restoreOrders();

updateOrderStatusMessage();

displayFoodItems();

renderCart();

displayOrderHistory();

updateCartSummary();

// ==========================================
// REFRESH COUNTDOWN EVERY SECOND
// ==========================================

setInterval(updateCountdowns, 1000);