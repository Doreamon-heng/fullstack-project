import mongoose from "mongoose";

const vehiclesSchema = new mongoose.Schema({
    vehiclesType: {
    type: String,
    nullable: true,
    },
    plateNumber: {
    type: String,
    required: true,
    },
});
const Vehicle = mongoose.models.Vehicle || mongoose.model("Vehicle", vehiclesSchema);
export default Vehicle;