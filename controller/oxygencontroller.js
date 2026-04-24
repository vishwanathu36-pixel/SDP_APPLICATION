import oxygenModel from "../models/oxygenmodel.js";

export const createOxygen = async (req, res) => {
    try {
        const { city_name, hospital, oxygen_content, price } = req.body;   
        if (!city_name || !hospital || !oxygen_content || !price) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const newOxygen = new oxygenModel({ city_name, hospital, oxygen_content, price });
        const savedOxygen = await newOxygen.save();
        res.status(201).json(savedOxygen);
    }  
    catch (error) {
        res.status(500).json({ message: "Failed to create oxygen entry", error: error.message });
    }   
};
