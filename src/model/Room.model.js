import mongoose from "mongoose";

const authSchema = new mongoose.Schema({
    roomNumber: {
    type: String,
    required: true,
    },
    floor: {
    type: String,
    required: true,
    },
    type: {
    type: String,
    required: true,
    },
    price: {
    type: Number,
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
    }

});

const Room = mongoose.models.Room || mongoose.model("Room", authSchema);
export default Room;
