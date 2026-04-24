import cricketModel from "../models/cricketmodel.js";

export const createCricket = async (req, res) => {
    try {
        const { team_name, player_name, runs, wickets } = req.body;

        if (!team_name || !player_name || runs === undefined || wickets === undefined) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const newCricket = new cricketModel({ team_name, player_name, runs, wickets });
        const savedCricket = await newCricket.save();
        res.status(201).json(savedCricket);
    }  
    catch (error) {
        res.status(500).json({ message: "Failed to create cricket entry", error: error.message });
    }
};