import express from "express";
import Product from '../models/product.model.js';
import mongoose from 'mongoose';
import { createProduct, delteProduct, getProduct, updateProduct } from "../controllers/product.controller.js";
const router = express.Router();

router.get("/",getProduct)
router.post("/", createProduct);


console.log(process.env.MONGO_URI);

router.put("/:id", updateProduct)

router.delete("/:id", delteProduct)

export default router ;