# E-commerce Frontend Application

A modern, responsive e-commerce frontend interface built with **React.js** and managed globally using **Redux Toolkit**. This application simulates a live online shopping experience by pulling items dynamically from a public product catalog API.

## Live Demo & Repository
* **GitHub Repository:** https://github.com/guddukumar-gitHub/minor-project-05-unlox

---

## Features Implemented

### 1. Core Pages
* **Home / Product Listing Page:** Features an attractive banner landing area, grid layout showcasing product catalog cards, dynamic search functionality, filtering options by category, and sorting capability by price.
* **Product Details Page:** Offers distinct deep-dive views of individual items, showcasing high-resolution item imagery, full product descriptions, localized pricing metrics, and instant add-to-cart triggers.
* **Shopping Cart Page:** Provides itemized summaries of selected items, dynamic subtotal tracking, custom unit quantity adjustment toggles (+/-), and instantaneous item deletion tools.

### 2. Technical Strengths
* **State Management:** Handled globally using **Redux Toolkit** slices, dispatch hooks, and automated store subscriptions.
* **Persistent Cart (Bonus Feature):** Integrates local storage persistence to save user shopping cart configurations across browser reload sequences.
* **Localization:** Prices converted cleanly from USD to Indian Rupees (₹) to accommodate regional Indian e-commerce layouts.
* **Fully Responsive UI:** Adapts cleanly to mobile viewports, tablet screens, and standard desktop monitor sizes.

---

## 📂 Folder Structure
Following assignment recommendations, the codebase is cleanly partitioned as follows:
```text
src/
├── assets/         # Static visual resources and images
├── components/     # Reusable UI elements (Navbar, Footer, ProductCard)
├── pages/          # Application views (Home, ProductDetails, Cart)
├── store/          # Redux global state configuration & Cart slice 
├── App.jsx         # Main router configurations and layout setups
└── main.jsx        # App DOM mounting point wrapped inside the Redux Provider
```

## Author

**Guddu Kumar**
* **LinkedIn:** 
https://www.linkedin.com/in/guddu-kumar-in/

* **GitHub:** 
https://github.com/guddukumar-gitHub