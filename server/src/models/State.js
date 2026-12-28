import mongoose from "mongoose";

const stateSchema = new mongoose.Schema({
    columns: Number,
    speed: Number,
    volume: Number,
    isLooping: Boolean,
    instrumentIds: [String],
    activeCells: [String],
});

export default mongoose.model("State", stateSchema);