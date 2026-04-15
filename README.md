# Laundry Management System API

## Project Overview

This project is a backend Laundry Management System developed as part of an internship assignment.

The system allows a laundry shop to:

- Create customer laundry orders
- Automatically calculate order billing
- Track order processing status
- Filter orders by status or phone number
- View dashboard statistics such as total orders and total revenue
- Automatically generate expected delivery date

The backend is implemented using **Node.js, Express.js, and MySQL** with a structured modular architecture.

---

## 🛠 Tech Stack Used

- Node.js
- Express.js
- MySQL
- mysql2 package
- dotenv
- REST API architecture

---

## Project Structure

```
projects/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── orderController.js
│
├── models/
│   └── orderModel.js
│
├── routes/
│   └── orderRoutes.js
│
├── utils/
│   └── priceCalculator.js
│
├── server.js
├── package.json
└── README.md
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone repository

```
git clone <repository-link>
cd projects
```

### 2️⃣ Install dependencies

```
npm install
```

### 3️⃣ Setup MySQL database

Create database:

```
CREATE DATABASE laundry_db;
```

Select database:

```
USE laundry_db;
```

Create table:

```
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customerName VARCHAR(100),
    phone VARCHAR(15),
    garmentType VARCHAR(50),
    quantity INT,
    price INT,
    totalBill INT,
    status VARCHAR(20),
    deliveryDate DATE,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

### 4️⃣ Configure database connection

Open:

```
config/db.js
```

Update credentials if required:

```
user: "root"
password: "your_mysql_password"
database: "laundry_db"
```

---

### 5️⃣ Run the server

```
node server.js
```

Server runs at:

```
http://localhost:5000
```

---

## 📡 Implemented API Endpoints

### Create Order

POST `/orders`

Example request body:

```
{
  "customerName": "Sharad",
  "phone": "9876543210",
  "garmentType": "shirt",
  "quantity": 3
}
```

Features:

- Automatically calculates total bill
- Sets default order status to RECEIVED
- Automatically assigns delivery date (+3 days)

---

### Get All Orders

GET `/orders`

Returns list of all orders.

---

### Update Order Status

PUT `/orders/status/:id`

Example:

```
PUT /orders/status/1
```

Request body:

```
{
  "status": "PROCESSING"
}
```

Supported statuses:

```
RECEIVED
PROCESSING
READY
DELIVERED
```

---

### Filter Orders

Filter by status:

```
GET /orders?status=PROCESSING
```

Filter by phone:

```
GET /orders?phone=9876543210
```

---

### Dashboard Statistics

GET `/orders/dashboard/stats`

Returns:

```
totalOrders
totalRevenue
```

---

## 💰 Pricing Logic Implemented

Billing is automatically calculated based on garment type:

```
shirt → ₹10
pants → ₹15
saree → ₹25
```

Total bill:

```
price × quantity
```

This logic is implemented in:

```
utils/priceCalculator.js
```

---

## 📅 Additional Features Implemented

- Automatic delivery date generation (+3 days)
- Default order status initialization
- Filtering functionality
- Dashboard summary API
- Modular MVC-style folder structure
- MySQL database integration

---

## 🤖 AI Usage Report (As Required in Assignment)

AI tools (ChatGPT) were used during development for:

- Designing backend folder structure
- Generating Express.js API boilerplate
- Writing MySQL connection setup
- Creating REST API route structure
- Implementing pricing utility logic
- Debugging module path errors
- Fixing package.json configuration issue
- Writing documentation structure

All generated code was reviewed, tested, and adjusted manually during implementation.

---

## ⚖️ Tradeoffs and Design Decisions

- Focused on backend API implementation instead of frontend UI
- Used simple garment-based pricing logic for clarity and maintainability
- Selected MySQL for structured relational storage and easier aggregation queries
- Implemented modular architecture for readability and scalability

---

## 👨‍💻 Author

Sharad Babhare
