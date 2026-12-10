/* MOBILE NAVIGATION */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    // TOGGLE MENU VISIBILITY
    navLinks.classList.toggle("active");

    // CHECK IF MENU IS OPEN
    const isOpen = navLinks.classList.contains("active");

    // CHANGE HAMBURGER ICON
    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

    // UPDATE ACCESSIBILITY STATE
    menuToggle.setAttribute("aria-expanded", isOpen);

    // UPDATE ACCESSIBILITY LABEL
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});

/* CLOSE MENU AFTER NAVIGATION */

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

        menuToggle.setAttribute("aria-expanded", false);

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

});

/* CONTINUE SHOPPING */

const continueShoppingButton = document.getElementById("continue-shopping");

continueShoppingButton.addEventListener("click", () => {
    cartOverlay.classList.remove("active");
});

/* CHECKOUT MODAL */

const checkoutButton = document.querySelector(".checkout-btn");
const checkoutOverlay = document.getElementById("checkout-overlay");
const closeCheckoutButton = document.getElementById("close-checkout");

/* UPDATE CHECKOUT ORDER SUMMARY */

function updateCheckoutSummary() {

    // CALCULATE SUBTOTAL
    const subtotal = cart.reduce((total, product) => {
        return total + (product.price * product.quantity);
    }, 0);

    // SHIPPING FEE
    const shipping = subtotal > 0 ? 10 : 0;

    // TAX (7.5%)
    const tax = subtotal * 0.075;

    // FINAL TOTAL
    const total = subtotal + shipping + tax;

    // DISPLAY VALUES
    document.getElementById("checkout-subtotal").textContent =
        `$${subtotal.toFixed(2)}`;

    document.getElementById("checkout-shipping").textContent =
        `$${shipping.toFixed(2)}`;

    document.getElementById("checkout-tax").textContent =
        `$${tax.toFixed(2)}`;

    document.getElementById("checkout-total").textContent =
        `$${total.toFixed(2)}`;
}

// OPEN CHECKOUT
checkoutButton.addEventListener("click", () => {

    // PREVENT CHECKOUT WITH AN EMPTY CART
    if (cart.length === 0) {
        alert("Your cart is empty. Add some products first!");
        return;
    }

    cartOverlay.classList.remove("active");

    updateCheckoutSummary();
    
    checkoutOverlay.classList.add("active");

});

// CLOSE CHECKOUT
closeCheckoutButton.addEventListener("click", () => {
    checkoutOverlay.classList.remove("active");
});

// CLOSE CHECKOUT WHEN CLICKING OUTSIDE
checkoutOverlay.addEventListener("click", (event) => {

    if (event.target === checkoutOverlay) {
        checkoutOverlay.classList.remove("active");
    }

});

/* ORDER SUCCESS MODAL */

    const successOverlay = document.getElementById("success-overlay");
    const successCloseButton = document.getElementById("success-close-btn");

    // CLOSE SUCCESS MODAL
    successCloseButton.addEventListener("click", () => {
        successOverlay.classList.remove("active");
    });

/* HANDLE CHECKOUT FORM SUBMISSION */

const checkoutForm = document.getElementById("checkout-form");

checkoutForm.addEventListener("submit", (event) => {

    // PREVENT PAGE RELOAD
    event.preventDefault();

    // GET CUSTOMER DETAILS
    const customerName = document.getElementById("customer-name").value;
    const customerEmail = document.getElementById("customer-email").value;
    const customerAddress = document.getElementById("customer-address").value;
    const customerPhone = document.getElementById("customer-phone").value;

    // DISPLAY ORDER SUCCESS MESSAGE
   checkoutOverlay.classList.remove("active");
   successOverlay.classList.add("active");

    // CLEAR CART
    cart = [];
    updateCartCount();
    displayCartItems();

    // CLEAR FORM
    checkoutForm.reset();

});

/* KAAYVERSE - PRODUCT CATALOGUE */

// API URL
const API_URL = "https://fakestoreapi.com/products";

// PRODUCT STORAGE
let allProducts = [];

// SHOPPING CART STORAGE
let cart = JSON.parse(localStorage.getItem("kaayVerseCart")) || [];

// CURRENT FILTER
let currentCategory = "all";

// STORE PRODUCT WAITING FOR CONFIRMATION
let pendingProduct = null;

// ADD TO CART CONFIRMATION ELEMENTS
const addConfirmationOverlay = document.getElementById("add-confirmation-overlay");
const confirmProductName = document.getElementById("confirm-product-name");


/* FETCH PRODUCTS FROM API */

async function fetchProducts() {

    try {

        const response = await fetch(API_URL);

        // CHECK IF REQUEST WAS SUCCESSFUL
        if (!response.ok) {
            throw new Error("Failed to fetch products.");
        }

        // CONVERT RESPONSE TO JSON
        const products = await response.json();

        // STORE PRODUCTS
        allProducts = products;

        // DISPLAY PRODUCTS
        displayProducts(allProducts);

    } catch (error) {

        console.error("Error fetching products:", error);

    }

}


/* DISPLAY PRODUCTS */

function displayProducts(products) {

    const productGrid = document.getElementById("product-grid");

    // CLEAR EXISTING PRODUCTS
    productGrid.innerHTML = "";

    // CHECK IF PRODUCTS ARE AVAILABLE
    if (products.length === 0) {
        productGrid.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-box-open"></i>
                <h3>No products found</h3>
                <p>Try searching for something else.</p>
            </div>
        `;

        return;
    }

    // LOOP THROUGH PRODUCTS
    products.forEach(product => {

        const productCard = document.createElement("div");

        productCard.classList.add("product-card");

        // CREATE PRODUCT CARD HTML
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.title}">
            </div>

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3>${product.title}</h3>

                <div class="product-rating">
                    <i class="fa-solid fa-star"></i>
                    <span>${product.rating.rate}</span>
                    <small>(${product.rating.count} reviews)</small>
                </div>

                <div class="product-bottom">
                    <strong>$${product.price.toFixed(2)}</strong>

                    <button class="add-to-cart-btn" aria-label="Add ${product.title} to cart">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>

            </div>
        `;

        // FIND ADD TO CART BUTTON
        const addToCartButton = productCard.querySelector(".add-to-cart-btn");

        // ADD CLICK EVENT
        addToCartButton.addEventListener("click", () => {

            // STORE SELECTED PRODUCT
            pendingProduct = product;

          // DISPLAY PRODUCT NAME IN CONFIRMATION POPUP
          confirmProductName.textContent = product.title;

         // OPEN CONFIRMATION MODAL
          addConfirmationOverlay.classList.add("active");

        });

        // ADD PRODUCT CARD TO THE PAGE
        productGrid.appendChild(productCard);

    });

}

/* UPDATE CART COUNT */

function updateCartCount() {

    const cartCount = document.querySelector(".cart-count");
    const cartItemCount = document.getElementById("cart-item-count");

    // CALCULATE TOTAL QUANTITY
    const totalQuantity = cart.reduce((total, product) => {
        return total + product.quantity;
    }, 0);

    // UPDATE NAVBAR CART BADGE
    cartCount.textContent = totalQuantity;

    // UPDATE CART PANEL ITEM COUNT
    cartItemCount.textContent = totalQuantity;

    // SAVE CART TO LOCAL STORAGE
    localStorage.setItem("kaayVerseCart", JSON.stringify(cart));

}


/* DISPLAY CART ITEMS */

function displayCartItems() {

    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    // CLEAR EXISTING CART ITEMS
    cartItems.innerHTML = "";

    // CHECK IF CART IS EMPTY
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fa-solid fa-bag-shopping"></i>
                <h3>Your cart is empty</h3>
                <p>Looks like you haven't added anything yet.</p>
            </div>
        `;

        cartTotal.textContent = "$0.00";

        return;
    }

    // CALCULATE CART TOTAL
    let total = 0;

    // DISPLAY EACH CART PRODUCT
    cart.forEach((product, index) => {

        total += product.price * product.quantity;

        const cartItem = document.createElement("div");

        cartItem.classList.add("cart-item");

        cartItem.innerHTML = `
            <img src="${product.image}" alt="${product.title}">

            <div class="cart-item-info">
                <h4>${product.title}</h4>
                <strong>$${product.price.toFixed(2)}</strong>

                <div class="quantity-controls">
                    <button class="quantity-btn decrease-quantity" data-index="${index}">
                        <i class="fa-solid fa-minus"></i>
                    </button>

                    <span class="quantity">${product.quantity}</span>

                    <button class="quantity-btn increase-quantity" data-index="${index}">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>

            <button class="remove-cart-item" data-index="${index}" aria-label="Remove ${product.title}">
                <i class="fa-solid fa-trash"></i>
            </button>
        `;

        cartItems.appendChild(cartItem);

    });

    // INCREASE PRODUCT QUANTITY
    const increaseButtons = document.querySelectorAll(".increase-quantity");

    increaseButtons.forEach(button => {

        button.addEventListener("click", () => {

            const index = Number(button.dataset.index);

            cart[index].quantity++;

            updateCartCount();
            displayCartItems();

        });

    });

    // DECREASE PRODUCT QUANTITY
    const decreaseButtons = document.querySelectorAll(".decrease-quantity");

    decreaseButtons.forEach(button => {

        button.addEventListener("click", () => {

            const index = Number(button.dataset.index);

            cart[index].quantity--;

            // REMOVE PRODUCT IF QUANTITY REACHES ZERO
            if (cart[index].quantity === 0) {
                cart.splice(index, 1);
            }

            updateCartCount();
            displayCartItems();

        });

    });

    // DISPLAY TOTAL PRICE
    cartTotal.textContent = `$${total.toFixed(2)}`;

    // REMOVE PRODUCTS FROM CART
   const removeButtons = document.querySelectorAll(".remove-cart-item");

      removeButtons.forEach(button => {

      button.addEventListener("click", () => {

          // GET PRODUCT INDEX
          const index = Number(button.dataset.index);

          // REMOVE SELECTED PRODUCT
          cart.splice(index, 1);

          // UPDATE CART COUNT
          updateCartCount();

         // REFRESH CART DISPLAY
         displayCartItems();
        });
    });

}

/* OPEN AND CLOSE SHOPPING CART */

const cartButton = document.querySelector(".cart-button");
const cartOverlay = document.getElementById("cart-overlay");
const closeCartButton = document.getElementById("close-cart");

// OPEN CART
cartButton.addEventListener("click", () => {
    cartOverlay.classList.add("active");

    // DISPLAY CART PRODUCTS
    displayCartItems();
});

// CLOSE CART
closeCartButton.addEventListener("click", () => {
    cartOverlay.classList.remove("active");
});

// CLOSE CART WHEN OVERLAY IS CLICKED
cartOverlay.addEventListener("click", (event) => {

    if (event.target === cartOverlay) {
        cartOverlay.classList.remove("active");
    }

});

/* FILTER PRODUCTS BY CATEGORY */

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // GET SELECTED CATEGORY
        currentCategory = button.dataset.category;

        // REMOVE ACTIVE CLASS FROM ALL BUTTONS
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // ACTIVATE SELECTED BUTTON
        button.classList.add("active");

        // FILTER PRODUCTS
        if (currentCategory === "all") {

            displayProducts(allProducts);

        } else {

            const filteredProducts = allProducts.filter(product => {
                return product.category === currentCategory;
            });

            displayProducts(filteredProducts);

        }

    });

});

/* SORT PRODUCTS */

const sortSelect = document.getElementById("sort-products");

sortSelect.addEventListener("change", () => {

    // CREATE A COPY OF ALL PRODUCTS
    let sortedProducts = [...allProducts];

    // APPLY CURRENT CATEGORY FILTER
    if (currentCategory !== "all") {

        sortedProducts = sortedProducts.filter(product => {
            return product.category === currentCategory;
        });

    }

    // SORT PRODUCTS BASED ON SELECTION
    switch (sortSelect.value) {

        case "low-high":

            sortedProducts.sort((a, b) => {
                return a.price - b.price;
            });

            break;

        case "high-low":

            sortedProducts.sort((a, b) => {
                return b.price - a.price;
            });

            break;

        case "rating":

            sortedProducts.sort((a, b) => {
                return b.rating.rate - a.rating.rate;
            });

            break;

        default:

            // KEEP ORIGINAL API ORDER
            break;

    }

    // DISPLAY SORTED PRODUCTS
    displayProducts(sortedProducts);

});

/* SEARCH PRODUCTS */

const searchInput = document.getElementById("product-search");

searchInput.addEventListener("input", () => {

    // GET THE SEARCH TERM
    const searchTerm = searchInput.value.toLowerCase().trim();

    // FILTER PRODUCTS BY NAME
    let filteredProducts = allProducts.filter(product => {
        return product.title.toLowerCase().includes(searchTerm);
    });

    // APPLY CURRENT CATEGORY FILTER
    if (currentCategory !== "all") {
        filteredProducts = filteredProducts.filter(product => {
            return product.category === currentCategory;
        });
    }

    // DISPLAY SEARCH RESULTS
    displayProducts(filteredProducts);

});

/* NAVBAR SEARCH BUTTON */

const searchToggle = document.getElementById("search-toggle");

searchToggle.addEventListener("click", () => {

    // SCROLL TO THE SEARCH FIELD
    searchInput.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    // FOCUS THE SEARCH INPUT
    searchInput.focus();

});

/* INITIALIZE PRODUCT CATALOGUE */

fetchProducts();

// INITIALIZE CART COUNT
updateCartCount();


/* BACK TO TOP BUTTON */

const backToTopButton = document.getElementById("back-to-top");

// SHOW BUTTON WHEN SCROLLING DOWN
window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        backToTopButton.classList.add("show");
    } else {
        backToTopButton.classList.remove("show");
    }

});

// SCROLL BACK TO TOP
backToTopButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* ADD TO CART CONFIRMATION LOGIC */

const confirmAddButton = document.getElementById("confirm-add-to-cart");
const cancelAddButton = document.getElementById("cancel-add-to-cart");
const cartAddedOverlay = document.getElementById("cart-added-overlay");

// CONFIRM ADD TO CART
confirmAddButton.addEventListener("click", () => {

    // CHECK THAT A PRODUCT IS SELECTED
    if (!pendingProduct) return;

    // CHECK IF PRODUCT ALREADY EXISTS IN CART
    const existingProduct = cart.find(
        item => item.id === pendingProduct.id
    );

    if (existingProduct) {

        // INCREASE EXISTING PRODUCT QUANTITY
        existingProduct.quantity++;

    } else {

        // ADD NEW PRODUCT WITH QUANTITY
        cart.push({
            ...pendingProduct,
            quantity: 1
        });

    }

    // UPDATE CART COUNT
    updateCartCount();

    // DISPLAY CART ITEMS
    displayCartItems();

    // CLOSE CONFIRMATION POPUP
    addConfirmationOverlay.classList.remove("active");

    // OPEN SUCCESS POPUP
    cartAddedOverlay.classList.add("active");

    // CLEAR PENDING PRODUCT
    pendingProduct = null;

});

// CANCEL ADD TO CART
cancelAddButton.addEventListener("click", () => {

    addConfirmationOverlay.classList.remove("active");

    pendingProduct = null;

});


/* CART ADDED SUCCESS MODAL */

const goToCartButton = document.getElementById("go-to-cart");
const closeCartAddedButton = document.getElementById("close-cart-added");

// GO TO SHOPPING CART
goToCartButton.addEventListener("click", () => {

    // CLOSE SUCCESS POPUP
    cartAddedOverlay.classList.remove("active");

    // OPEN SHOPPING CART
    cartOverlay.classList.add("active");

    // DISPLAY UPDATED CART ITEMS
    displayCartItems();

});

// CLOSE SUCCESS POPUP
closeCartAddedButton.addEventListener("click", () => {

    cartAddedOverlay.classList.remove("active");

});

// CLOSE ADD CONFIRMATION WHEN CLICKING OUTSIDE
addConfirmationOverlay.addEventListener("click", (event) => {
    if (event.target === addConfirmationOverlay) {
        addConfirmationOverlay.classList.remove("active");
        pendingProduct = null;
    }
});

// CLOSE SUCCESS POPUP WHEN CLICKING OUTSIDE
cartAddedOverlay.addEventListener("click", (event) => {
    if (event.target === cartAddedOverlay) {
        cartAddedOverlay.classList.remove("active");
    }
});