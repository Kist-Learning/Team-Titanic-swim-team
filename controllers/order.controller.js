import orderServices from "../services/order.services.js";
const getAllOrders = async (req,res) =>{
try {
    const orders = await orderServices.getAllOrders();

    res.json(orders)
} catch (error) {
    res.status(400).json({error:error.message})
}
};

const getOrdersById = async (req,res) =>{
try {
    const order = await orderServices.getOrdersById();

    res.json(order)
} catch (error) {
    res.status(400).json({error:error.message})
}
};
const createOrder = async (req,res) =>{
try {
    const data = await orderServices.createOrder(req.body);

    res.json(data)
} catch (error) {
    res.status(400).json({error:error.message})
}
};
const updateOrder = async (req,res) =>{
try {
    const orders = await orderServices.updateOrder();

    res.json(orders)
} catch (error) {
    res.status(400).json({error:error.message})
}
};

const deleteOrder = async (req,res) =>{
try {
    const orders = await orderServices.deleteOrder();

    res.json(orders)
} catch (error) {
    res.status(400).json({error:error.message})
}
};

export default { getAllOrders, getOrdersById, createOrder, updateOrder, deleteOrder};