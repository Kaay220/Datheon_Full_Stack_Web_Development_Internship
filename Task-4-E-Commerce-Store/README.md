# Task 4 - KaayVerse — Style Beyond Limits

## Project Overview

A modern, responsive e-commerce storefront built with HTML, CSS, and JavaScript. KaayVerse delivers an interactive shopping experience where users can explore products, filter categories, manage their shopping cart, and complete a demo checkout.

## Features

### Product Catalogue
- Fetches products dynamically from the FakeStoreAPI.
- Displays product images, names, prices, ratings, and product details.
- Supports category filtering for Electronics, Jewelry, Men's Clothing, and Women's Clothing.
- Search products by name.
- Sort products by price.

### Shopping Cart
- Add products to the shopping cart with a confirmation prompt.
- Display a success notification after adding a product.
- Choose to go directly to the cart or dismiss the success notification.
- Increase or decrease product quantities.
- Remove individual products.
- Automatically calculate cart totals.
- Persist cart items using Local Storage, even after refreshing the page.

### Checkout
- Checkout modal with customer information form.
- Order summary showing subtotal, shipping, tax, and grand total.
- Demo shipping charge of $10.
- Demo tax calculation of 7.5%.
- Order success confirmation modal.
- Automatically clears the cart after a successful demo order.

### User Experience
- Responsive layouts for mobile, tablet, and desktop screens.
- Mobile navigation menu.
- Interactive product category filters and sorting.
- Floating Back to Top button.
- Modern dark-themed interface with smooth transitions and hover effects.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- FakeStoreAPI
- Local Storage
- Font Awesome
- Google Fonts (DM Sans and Space Grotesk)

## API Integration

Product information is retrieved from the [FakeStoreAPI](https://fakestoreapi.com/).

The API provides sample product data used to populate the storefront dynamically.

## Getting Started

To run the project locally:

1. Clone the repository:

   ```bash
   git clone https://github.com/Kaay220/Datheon_Full_Stack_Web_Development_Internship.git
   ```

2. Navigate to the project folder:

   ```bash
   cd Datheon_Full_Stack_Web_Development_Internship/Task-4-E-Commerce-Store
   ```

3. Open `index.html` in your browser or use the VS Code Live Server extension.

4. Ensure you have an active internet connection to load products from the API and external resources.

## Project Structure

```text
Task-4-E-Commerce-Store/
│
├── index.html
├── style.css
├── script.js
├── favicon.svg
└── README.md
```

## Demo Checkout Notice

KaayVerse currently uses a simulated checkout process for demonstration purposes.

It does not process real payments, store customer orders on a server, or send order confirmation emails.

Shipping and tax values are sample calculations.

## Learning Objectives

This project demonstrates practical application of:

- DOM Manipulation
- Fetch API
- Asynchronous JavaScript (async/await)
- Event Handling
- Array Methods
- Dynamic Content Rendering
- Local Storage
- Responsive Web Design
- Form Validation

## Live Demo

[View KaayVerse Live](https://kaayverse-store.netlify.app/)

## Author

**Gift Kamsiyochi Egbunine**

Software Developer

Built as part of the *Datheon Full Stack Web Development Internship* - Task 4.

---

*KaayVerse — Style Beyond Limits.*
