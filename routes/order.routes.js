import express from "express";
import orderController from "../controllers/order.controller.js";
import auth from '../middleware/auth.js'
import roleBasedAuth from '../middleware/roleBasedAuth.js'
import {ROLE_CUSTOMER} from '../constants/roles.js'
const router = express.Router()

router.get("/",orderController.getAllOrders);
router.get("/:id",orderController.getOrdersById);
router.post("/",auth,roleBasedAuth(ROLE_CUSTOMER), orderController.createOrder);
router.put("/:id",orderController.updateOrder);
router.delete("/:id",orderController.deleteOrder);

export default router;