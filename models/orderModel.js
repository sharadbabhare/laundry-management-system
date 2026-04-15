const db = require("../config/db");

const insertOrder = (data, callback) => {

    const query = `
        INSERT INTO orders 
        (customerName, phone, garmentType, quantity, price, totalBill, status, deliveryDate)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(query, data, callback);
};

const updateStatus = (status, id, callback) => {

    db.query(
        "UPDATE orders SET status = ? WHERE id = ?",
        [status, id],
        callback
    );
};

const getAllOrders = (callback) => {

    db.query("SELECT * FROM orders", callback);
};

const filterOrders = (status, phone, callback) => {

    let query = "SELECT * FROM orders WHERE 1=1";

    if (status) {
        query += ` AND status='${status}'`;
    }

    if (phone) {
        query += ` AND phone='${phone}'`;
    }

    db.query(query, callback);
};

const dashboardStats = (callback) => {

    const query = `
        SELECT 
        COUNT(*) AS totalOrders,
        SUM(totalBill) AS totalRevenue
        FROM orders
    `;

    db.query(query, callback);
};

module.exports = {
    insertOrder,
    updateStatus,
    getAllOrders,
    filterOrders,
    dashboardStats
};