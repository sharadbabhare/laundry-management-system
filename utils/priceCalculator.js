const calculatePrice = (garmentType, quantity) => {

    const priceList = {
        shirt: 10,
        pants: 15,
        saree: 25
    };

    const price = priceList[garmentType.toLowerCase()] || 10;

    return {
        price,
        totalBill: price * quantity
    };
};

module.exports = calculatePrice;