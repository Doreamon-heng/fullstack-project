import mongoose from "mongoose";

const revenueSchema = new mongoose.Schema({
    date: {
    type: Date,
    required: true,
    },
    amount: {
    type: Number,
    required: true,
    },
    room: {
    type: String,
    required: true,
    },
    owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true,
    },
    
});

const Revenue = mongoose.models.Revenue || mongoose.model("Revenue", revenueSchema);
export default Revenue;
