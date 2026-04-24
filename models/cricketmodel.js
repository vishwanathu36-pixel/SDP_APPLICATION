import mongoose from "mongoose";
const cricketSchema = new mongoose.Schema({
    team_name: {
        type: String,
        required: true,
    },
    player_name: {
        type: String,
        required: true,
    },
    runs: {
        type: Number,
        required: true,
    },
    wickets: {
        type: Number,
        required: true,
    }
}, { timestamps: true });   
const cricketModel = mongoose.model("Cricket", cricketSchema);
export default cricketModel;