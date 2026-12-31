import express from "express";
import authController from "../controllers/auth.controller.js";
import logger from "../middleware/logger.js";
import validate from '../middleware/validator.js'
import { loginSchema, registerSchema } from "../libs/schema/auth.schema.js";
const router = express.Router();

router.post('/login', validate(loginSchema), authController.login);
router.post('/register',validate(registerSchema) ,authController.register);
router.post('/logout',authController.logout);
export default router;