
// =====================================
// CAFE DEL SOL SHOPPING CART
// =====================================

// Prices for drink sizes
const sizePrices = {
    Small: 2.99,
    Medium: 3.99,
    Large: 4.99
};

// Get saved cart
function getCart() {
    return JSON.parse(sessionStorage.getItem("cafeCart") || "[]");
}

// Save cart
function saveCart(cart) {
    sessionStorage.setItem("cafeCart", JSON.stringify(cart));
}

// Add an item to cart
function addToCart(name, price, quantity = 1, size = "", temperature = "") {

    const cart = getCart();

    // Find the same product with the same options
    const existingItem = cart.find(item =>
        item.name === name &&
        item.size === size &&
        item.temperature === temperature
    );

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            name: name,
            price: Number(price),
            quantity: quantity,
            size: size,
            temperature: temperature
        });
    }

    saveCart(cart);
}

// Format money
function money(amount) {
    return "$" + Number(amount).toFixed(2);
}

// Display shopping cart
function updateCartDisplay() {

    const cartItems = document.getElementById("cartItems");

    // Only display cart on Order page
    if (!cartItems) return;

    const totalElement = document.getElementById("cartTotal");
    const emptyMessage = document.getElementById("emptyCartMessage");

    const cart = getCart();

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        if (emptyMessage) {
            emptyMessage.style.display = "block";
        }

        if (totalElement) {
            totalElement.textContent = money(0);
        }

        return;
    }

    if (emptyMessage) {
        emptyMessage.style.display = "none";
    }

    cart.forEach(item => {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        const row = document.createElement("div");
        row.className = "cart-row";

        const product = document.createElement("span");

        product.textContent =
            item.name +
            (item.size ? " | " + item.size : "") +
            (item.temperature ? " | " + item.temperature : "") +
            " x " + item.quantity;

        const price = document.createElement("strong");
        price.textContent = money(itemTotal);

        row.appendChild(product);
        row.appendChild(price);

        cartItems.appendChild(row);
    });

    if (totalElement) {
        totalElement.textContent = money(total);
    }
}

// =====================================
// PAGE BUTTONS
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    // ADD TO CART BUTTONS
    document.querySelectorAll(".add-cart").forEach(button => {

        button.addEventListener("click", function () {

            const name = this.dataset.name;

            let price = Number(this.dataset.price) || 0;

            let selectedSize = "";
            let selectedTemperature = "";

            // Get selected size
            const sizeSelectId = this.dataset.sizeSelect;

            if (sizeSelectId) {

                const sizeSelect = document.getElementById(sizeSelectId);

                selectedSize = sizeSelect.value;

                if (!selectedSize) {
                    alert("Please select a size first.");
                    sizeSelect.focus();
                    return;
                }
            }

            // Get selected temperature
            const temperatureSelectId = this.dataset.tempSelect;

            if (temperatureSelectId) {

                const temperatureSelect =
                    document.getElementById(temperatureSelectId);

                selectedTemperature = temperatureSelect.value;

                if (!selectedTemperature) {
                    alert("Please choose hot or iced.");
                    temperatureSelect.focus();
                    return;
                }
            }

            // Fixed temperature for iced-only drinks
            if (this.dataset.temperature) {
                selectedTemperature = this.dataset.temperature;
            }

            // Calculate drink price from selected size
            if (this.dataset.priceBySize === "true") {
                price = sizePrices[selectedSize];
            }

            // Add product to cart
            addToCart(
                name,
                price,
                1,
                selectedSize,
                selectedTemperature
            );

            // Show confirmation
            const originalText = this.textContent;

            this.textContent = "Added!";

            setTimeout(() => {
                this.textContent = originalText;
            }, 1200);

        });

    });

    // CLEAR SHOPPING CART
    const clearButton = document.getElementById("clearCartButton");

    if (clearButton) {

        clearButton.addEventListener("click", function () {

            sessionStorage.removeItem("cafeCart");

            updateCartDisplay();

            alert("Your shopping cart has been cleared!");

        });

    }

    // DISPLAY CART ON ORDER PAGE
    updateCartDisplay();

});
