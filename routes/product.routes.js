import express from 'express'
import auth from '../middleware/auth.js'
import ProductController from '../controllers/product.controllers.js'
import roleBasedAuth from '../middleware/roleBasedAuth.js'
import { productSchema } from '../libs/schema/product.schema.js'
import validate from '../middleware/validator.js'
const router = express.Router()
router.get('/', ProductController.getProducts);


router.post("/", auth, roleBasedAuth("MERCHANT"), validate(productSchema), ProductController.createProduct);
router.get('/brands',ProductController.getBrands);
router.get('/:id', ProductController.getProductById);
router.put('/:id', auth, roleBasedAuth("MERCHANT"), ProductController.updateProduct)

router.delete('/:id', auth, roleBasedAuth("MERCHANT"), ProductController.deleteProduct)



export default router;