import { Router } from "express";

import {
  getProducts,
  createProduct,
  searchProducts
} from "../controllers/product.controller.js";
import { auth } from "../middlewares/auth.middleware.js"


//faltaba crear la instancia del router antes de usarla 

const router = Router();

router.get("/", getProducts);
router.get("/search", searchProducts);

// protegido
router.post("/", auth, createProduct);

export default router;