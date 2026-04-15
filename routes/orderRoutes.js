const express = require("express");

const router = express.Router();

const {
    createOrder,
    updateOrderStatus,
    getOrders,
    dashboard
} = require("../controllers/orderController");


router.post("/", createOrder);

router.put("/status/:id", updateOrderStatus);

router.get("/", getOrders);

router.get("/dashboard/stats", dashboard);


module.exports = router;