// =========================
// MOBILE MENU TOGGLE
// =========================

const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("active");

    const icon = menuToggle.querySelector("i");

    if (navbar.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
});

// Close menu when clicking nav links

document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");

        const icon = menuToggle.querySelector("i");
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    });
});


// =========================
// STICKY NAVBAR
// =========================

window.addEventListener("scroll", () => {

    const header = document.querySelector(".header");

    if (window.scrollY > 100) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});


// =========================
// HERO IMAGE SLIDER
// =========================

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function changeSlide() {

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    slides[currentSlide].classList.add("active");
}

setInterval(changeSlide, 2000);


// =========================
// FAVORITE BUTTON
// =========================

const favorites = document.querySelectorAll(".favorite");

favorites.forEach(button => {

    button.addEventListener("click", () => {

        button.classList.toggle("active");

        const icon = button.querySelector("i");

        if (button.classList.contains("active")) {
            icon.classList.remove("far");
            icon.classList.add("fas");
        } else {
            icon.classList.remove("fas");
            icon.classList.add("far");
        }

    });

});


const cartSidebar = document.querySelector(".cart-sidebar");
const cartIcon = document.querySelector(".cart-counter");
const closeCart = document.querySelector(".close-cart");
const cartItemsContainer = document.querySelector(".cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* OPEN CART */

cartIcon.addEventListener("click", () => {
    cartSidebar.classList.add("active");
});

/* CLOSE CART */

closeCart.addEventListener("click", () => {
    cartSidebar.classList.remove("active");
});

/* MENU ITEMS */

const foodCards = document.querySelectorAll(".food-card");

foodCards.forEach(card => {

    const addBtn = card.querySelector(".add-cart");

    addBtn.addEventListener("click", () => {

        const name =
            card.querySelector("h3").innerText;

        const price =
            parseFloat(
                card.querySelector("p")
                .innerText.replace("$","")
            );

        addToCart(name, price);

    });

});

/* ADD TO CART */

function addToCart(name, price){

    const existingItem =
        cart.find(item => item.name === name);

    if(existingItem){

        existingItem.quantity++;

    }else{

        cart.push({
            name,
            price,
            quantity:1
        });

    }

    saveCart();
    renderCart();
}

/* SAVE */

function saveCart(){

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}

/* RENDER */

function renderCart(){

    cartItemsContainer.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach((item,index)=>{

        total += item.price * item.quantity;
        count += item.quantity;

        const cartItem =
        document.createElement("div");

        cartItem.classList.add("cart-item");

        cartItem.innerHTML = `

            <div class="cart-item-info">

                <h4>${item.name}</h4>

                <p>$${item.price}</p>

                <span class="remove-item"
                data-index="${index}">
                Remove
                </span>

            </div>

            <div class="quantity-controls">

                <button class="quantity-btn minus"
                data-index="${index}">
                -
                </button>

                <span>${item.quantity}</span>

                <button class="quantity-btn plus"
                data-index="${index}">
                +
                </button>

            </div>

        `;

        cartItemsContainer.appendChild(cartItem);

    });

    cartTotal.innerText = `$${total.toFixed(2)}`;

    cartCount.innerText = count;

    attachEvents();
}

/* EVENTS */

function attachEvents(){

    document
    .querySelectorAll(".plus")
    .forEach(btn=>{

        btn.onclick = ()=>{

            cart[
                btn.dataset.index
            ].quantity++;

            saveCart();
            renderCart();

        };

    });

    document
    .querySelectorAll(".minus")
    .forEach(btn=>{

        btn.onclick = ()=>{

            const item =
            cart[
                btn.dataset.index
            ];

            item.quantity--;

            if(item.quantity <= 0){

                cart.splice(
                    btn.dataset.index,
                    1
                );

            }

            saveCart();
            renderCart();

        };

    });

    document
    .querySelectorAll(".remove-item")
    .forEach(btn=>{

        btn.onclick = ()=>{

            cart.splice(
                btn.dataset.index,
                1
            );

            saveCart();
            renderCart();

        };

    });

}

/* INITIAL LOAD */

renderCart();


// =========================
// ORDER NOW BUTTON
// =========================

const orderButtons = document.querySelectorAll(".order-food");

orderButtons.forEach(button => {

    button.addEventListener("click", () => {

        document
            .querySelector("#reservation")
            .scrollIntoView({
                behavior: "smooth"
            });

    });

});


// =========================
// SCROLL REVEAL ANIMATION
// =========================

const revealElements = document.querySelectorAll(
    ".about, .food-card, .gallery-item, .reservation, .contact"
);

function revealOnScroll() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const revealTop =
            element.getBoundingClientRect().top;

        const revealPoint = 100;

        if (revealTop < windowHeight - revealPoint) {
            element.classList.add("active");
        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


// =========================
// RESERVATION FORM
// =========================

const reservationForm =
    document.querySelector(".reservation-form");

if (reservationForm) {

    reservationForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const inputs =
            reservationForm.querySelectorAll("input");

        let isValid = true;

        inputs.forEach(input => {

            if (input.value.trim() === "") {
                isValid = false;
            }

        });

        if (!isValid) {

            alert(
                "Please fill all reservation fields."
            );

            return;
        }

        alert(
            "Table Reserved Successfully!"
        );

        reservationForm.reset();

    });

}


// =========================
// CONTACT FORM
// =========================

const contactForm =
    document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const name =
            contactForm.querySelector(
                'input[type="text"]'
            );

        const email =
            contactForm.querySelector(
                'input[type="email"]'
            );

        const message =
            contactForm.querySelector(
                "textarea"
            );

        if (
            name.value.trim() === "" ||
            email.value.trim() === "" ||
            message.value.trim() === ""
        ) {

            alert(
                "Please complete all contact fields."
            );

            return;
        }

        alert(
            "Message Sent Successfully!"
        );

        contactForm.reset();

    });

}


// =========================
// SMOOTH SCROLL
// =========================

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target =
            document.querySelector(
                this.getAttribute("href")
            );

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});



// =========================
// PAGE LOADER EFFECT
// =========================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});