import {Router} from 'express';
import {getProducts, getProductById, createProduct, updateProduct, deleteProduct} from '../controllers/products.controller.js';

import { auth } from '../middlewares/auth.middleware.js';

const router = Router();

const products = [
    {
        id: 1,
        name: "Product 1",
        price: 1000,
    },
    {
        id: 2,
        name: "Product 2",
        price: 2000,
    }
];

//routers for GET
router.get('/', getProducts);

router.get('/:id', getProductById);

router.post('/', auth, createProduct);

router.put('/:id', auth, updateProduct);

router.delete('/:id', auth, deleteProduct);


export default router