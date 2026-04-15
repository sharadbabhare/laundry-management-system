const db = require("../config/db");
const calculatePrice = require("../utils/priceCalculator");
const orderModel = require("../models/orderModel");


const createOrder = (req, res) => {

    const { customerName, phone, garmentType, quantity } = req.body;

    const { price, totalBill } = calculatePrice(garmentType, quantity);

    const status = "RECEIVED";

    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 3);

    orderModel.insertOrder(
        [
            customerName,
            phone,
            garmentType,
            quantity,
            price,
            totalBill,
            status,
            deliveryDate
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Order created successfully",
                totalBill
            });
        }
    );
};



const updateOrderStatus = (req, res) => {

    const { id } = req.params;
    const { status } = req.body;

    orderModel.updateStatus(status, id, (err) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Status updated successfully"
        });
    });
};



const getOrders = (req, res) => {

    const { status, phone } = req.query;

    if (status || phone) {

        orderModel.filterOrders(status, phone, (err, data) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(data);
        });

    } else {

        orderModel.getAllOrders((err, data) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(data);
        });

    }
};



const dashboard = (req, res) => {

    orderModel.dashboardStats((err, data) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(data[0]);
    });
};



module.exports = {
    createOrder,
    updateOrderStatus,
    getOrders,
    dashboard
};