import mongoose from "mongoose";

const dashboardSchema = new mongoose.Schema({
    totalRevenue: {
    type: Number,
    required: true,
    },
    totalBookings: {
    type: Number,
    required: true,
    },
    totalRooms: {
    type: Number,
    required: true,
    },
    totalVehicles: {
    type: Number,
    required: true,
    },
    totalPayments: {
    type: Number,
    required: true,
    },
});

const Dashboard = mongoose.models.Dashboard || mongoose.model("Dashboard", dashboardSchema);
export default Dashboard;