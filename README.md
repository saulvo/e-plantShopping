# 🌿 Paradise Nursery Shopping Application

The **Paradise Nursery Shopping Application** is a web app built with **React** and **Redux Toolkit**, simulating an online shopping interface for Paradise Nursery's indoor plant store.
It allows users to browse a collection of indoor plants, add products to the cart, adjust quantities, view the total cost, and prepare for checkout.

The application is designed with a focus on **intuitive, visually appealing, and user-friendly experiences**, while applying **advanced React techniques** for state management and complex interaction handling.

---

## 🖼 Features & User Flow

The app consists of **three main pages**:

### **1. Landing Page**

**Purpose:** Make a strong first impression and guide users into the shopping experience.

**Components:**

- Full-screen background image evoking a natural atmosphere.
- Logo and brand name **"Paradise Nursery"**.
- A short introduction about the company and products.
- **Get Started** button that navigates to the **Product Listing Page**.

---

### **2. Product Listing Page**

**Purpose:** Display plant products with relevant information and purchasing options.

**Components:**

**Header:**

- Logo + company name (click to return to Landing Page).
- Brand tagline.
- Cart icon showing the current number of items.

**Product List:**

- Products grouped by common features (e.g., air-purifying, fragrant).
- Each **Product Card** includes:

  - Thumbnail image.
  - Product name.
  - Price.
  - Short description.
  - **Add to Cart** button (changes to "Added to Cart" and becomes disabled after adding).

**Behavior:**

- Clicking **Add to Cart** increases the cart count.
- Once a product is in the cart, it cannot be added again unless removed from the cart.

---

### **3. Shopping Cart Page**

**Purpose:** Allow users to view, edit, and confirm their orders.

**Components:**

**Cart Item List:**

- Each **Cart Item** includes:

  - Thumbnail image.
  - Unit price.
  - Increase/decrease quantity buttons.
  - Remove item button.
  - Subtotal (price × quantity).

**Cart Overview:**

- Total number of products.
- Total cost of all products.
- **Checkout** button.

**Header:** Same as Product Listing Page.

**Behavior:**

- Adjusting quantities updates the number and price immediately.
- If quantity decreases to 0, the product is removed from the cart.
- Removing a product reactivates its **Add to Cart** button on the Product Listing Page.

---

## 🔄 Data Flow & State Management

The application uses **Redux Toolkit** for cart state management:

- **`CartSlice.jsx`**: Contains reducer and actions (`addItem`, `removeItem`, `updateQuantity`).
- State includes:

  - `items`: List of products in the cart.
  - `numOfItems`: Total number of products.

**Logic ensures:**

- No negative product quantities.
- State synchronization across pages.
- Accurate total price calculation.

---

## 🛠 Technologies & Libraries Used

- **React 18** – Component-based UI development.
- **Redux Toolkit** – Centralized state management and updates.
- **React Redux** – Connecting components to the store.
- **Vite** – Fast build and development tool.
- **ESLint** – Code linting and style enforcement.
- **gh-pages** – Deploying the app to GitHub Pages.

---

## 📂 Project Structure

```
├── index.html
├── LICENSE
├── package.json
├── package-lock.json
├── public/
│   └── vite.svg
├── src/
│   ├── AboutUs.css
│   ├── AboutUs.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── assets/
│   │   └── react.svg
│   ├── CartItem.css
│   ├── CartItem.jsx
│   ├── CartSlice.jsx
│   ├── index.css
│   ├── main.jsx
│   ├── ProductList.css
│   ├── ProductList.jsx
│   └── store.js
└── vite.config.js
```

---

## 🚀 Installation & Run

**1. Clone the repository:**

```bash
git clone https://github.com/your-username/paradise-nursery.git
cd paradise-nursery
```

**2. Install dependencies:**

```bash
npm install
```

**3. Run in development mode:**

```bash
npm run dev
```

Visit: **[http://localhost:5174](http://localhost:5174)**

**4. Build for production:**

```bash
npm run build
```

**5. Deploy to GitHub Pages:**

```bash
npm run deploy
```

---

## 📸 Demo & Screenshots

[image](./public/screenshot-1.png)
[image](./public/screenshot-2.png)
[image](./public/screenshot-3.png)

---
