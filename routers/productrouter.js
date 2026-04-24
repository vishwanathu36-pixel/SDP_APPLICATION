import express from "express";
import { createProduct } from "../controller/productcontroller.js"; 
const productRouter = express.Router();

// Post Method
productRouter.post("/create-product", createProduct);
export default productRouter;