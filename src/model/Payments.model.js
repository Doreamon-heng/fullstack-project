import mongoose from "mongoose";

const paymentsSchema = new mongoose.Schema({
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
    method: {
    type: String,
    required: true,
    },
    status: {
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

const Payments = mongoose.models.Payments || mongoose.model("Payments", paymentsSchema);
export default Payments;
