import mongoose from "mongoose";

const expensesSchema = new mongoose.Schema({
    date: {
    type: Date,
    required: true,
    },
    category: {
    type: String,
    required: true,
    },
    description: {
    type: String,
    required: true,
    },
    price: {
    type: Number,
    required: true,
    },
    owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true,
    }
});

const Expenses = mongoose.models.Expenses || mongoose.model("Expenses", expensesSchema);
export default Expenses;
