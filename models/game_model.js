import mongoose from "mongoose";

const oxygenSchema = new mongoose.Schema({ 
    game_name: {
        type: String,  
        required: true,
    },
    player_name: {
        type: String,
        required: true,
    },
    score: {
        type: Number,
        required: true, 
    },
    level: {
        type: String,
        required: true,
    }
}, { timestamps : true });

const gameModel = mongoose.model("Game", oxygenSchema);
export default gameModel;
