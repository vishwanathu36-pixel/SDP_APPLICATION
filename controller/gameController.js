import gameModel from "../models/game_model.js";

export const createGame = async (req, res) => {
    try {
        const { game_name, player_name, score, level } = req.body;
        if (!game_name || !player_name || !score || !level) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const newGame = new gameModel({ game_name, player_name, score, level });
        const savedGame = await newGame.save();
        res.status(201).json(savedGame);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to create game record", error: error.message });
    }
};