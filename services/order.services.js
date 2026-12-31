
import Order from '../models/Order.js'
const getAllOrders = async () => {};

const getOrdersById = async () => {};
const createOrder = async (data) => {
return await Order.create(data)

};
const updateOrder = async () => {};
const deleteOrder = async () => {};
export default {
  getAllOrders,
  getOrdersById,
  createOrder,
  updateOrder,
  deleteOrder,
};
