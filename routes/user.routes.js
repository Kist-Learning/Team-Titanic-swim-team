import express from "express";
import userController from '../controllers/user.controller.js'
import validate from '../middleware/validator.js'
import auth from '../middleware/auth.js'
import {userSchema} from '../libs/schema/user.schema.js'
import roleBasedAuth from "../middleware/roleBasedAuth.js";
import { ROLE_ADMIN } from "../constants/roles.js";
const router = express.Router();

router.post("/Users",auth,roleBasedAuth(ROLE_ADMIN), validate(userSchema),userController.createUser)

export default router;
