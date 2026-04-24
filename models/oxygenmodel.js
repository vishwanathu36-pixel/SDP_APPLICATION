
import mongoose from "mongoose";

const oxygenSchema = new mongoose.Schema({ 
    city_name: {
        type: String,
        required: true,
    },
    hospital: {
        type: String,
        required: true,
    },
    oxygen_content: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    }
}, { timestamps: true });

const oxygenModel = mongoose.model("Oxygen", oxygenSchema);
export default oxygenModel;