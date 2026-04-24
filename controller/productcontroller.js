import Product from "../models/productsmodel.js";

export const createProduct = async (req, res) => {
    try {
        const { name, description, price, category } = req.body;
        if (!name || !description || !price || !category) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const newProduct = new Product({ name, description, price, category });
        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to create product", error: error.message });
    }
};
