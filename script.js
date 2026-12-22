let cart = [];

const cartCount = document.getElementById("cartCount");
const cartBtn = document.getElementById("cartBtn");
const cartSection = document.getElementById("cart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const clearCart = document.getElementById("clearCart");
const search = document.getElementById("search");
const orderForm = document.getElementById("orderForm");
const orderMessage = document.getElementById("orderMessage");

// Ақша форматы

function money(value) {
    return value.toLocaleString("kk-KZ") + " ₸";
}

// Себетті жаңарту

function updateCart() {
    cartCount.textContent = cart.length;
    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(function(product, index) {
        const li = document.createElement("li");

        li.textContent =
            product.name + " — " + money(product.price);

        const removeButton = document.createElement("button");

        removeButton.textContent = " ✖";
        removeButton.className = "remove-btn";

        removeButton.addEventListener("click", function() {
            cart.splice(index, 1);
            updateCart();
        });

        li.appendChild(removeButton);
        cartItems.appendChild(li);

        total += product.price;
    });

    cartTotal.textContent = "Жалпы сома: " + money(total);
}

// Тауарды себетке қосу

document.querySelectorAll(".add-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        const product = {
            name: button.dataset.name,
            price: Number(button.dataset.price)
        };

        cart.push(product);
        updateCart();

        button.textContent = "Қосылды! ✓";

        setTimeout(function() {
            button.textContent = "Себетке қосу";
        }, 1000);
    });
});

// Себетті ашу

cartBtn.addEventListener("click", function() {

    cartSection.hidden = !cartSection.hidden;

    if (!cartSection.hidden) {
        cartSection.scrollIntoView({
            behavior: "smooth"
        });
    }
});

// Себетті тазалау

clearCart.addEventListener("click", function() {
    cart = [];
    updateCart();
});

// Тауарды іздеу

search.addEventListener("input", function() {

    const query = search.value.trim().toLowerCase();

    document.querySelectorAll(".product-card").forEach(function(card) {

        const name = card.querySelector("h3").textContent.toLowerCase();
        const category = card.querySelector(".category").textContent.toLowerCase();

        card.hidden = !name.includes(query) && !category.includes(query);
    });
});

// Тапсырыс рәсімдеу (демонстрациялық)

orderForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        orderMessage.textContent = "Алдымен себетке тауар қосыңыз!";
        return;
    }

    const customerName = document.getElementById("customerName").value.trim();
    const customerPhone = document.getElementById("customerPhone").value.trim();

    if (!customerName || !customerPhone) {
        orderMessage.textContent = "Барлық жолдарды толтырыңыз.";
        return;
    }

    const total = cart.reduce(function(sum, product) {
        return sum + product.price;
    }, 0);

    orderMessage.textContent =
        "Рақмет, " + customerName +
        "! Тапсырысыңыз демонстрациялық түрде қабылданды. Жалпы сома: " +
        money(total);

    cart = [];
    updateCart();
    orderForm.reset();
});

// Бастапқы себет

updateCart();