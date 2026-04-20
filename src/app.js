import express from "express";
import productRoutes from "./routes/product.routes.js";

const app = express();

// middleware JSON
app.use(express.json());

// rutas
app.use("/api/products", productRoutes);

export default app;