import Payments from "../model/Payments.model.js";

//get all payments
export const getAllPayments = async (req, res) => {
    try {
        const payments = await Payments.find({ owner: req.user.userId });
        res.json({
            data: payments,
            message: payments.length > 0 ? 'ការទូទាត់ត្រូវបានរកឃើញ' : 'មិនមានការទូទាត់ណាមួយទេ!',
            status: 200,
        });
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
};

//get details of payments by id
export const getPaymentsDetails = async (req, res) => {
    try {
        const { id } = req.params;
        const payment = await Payments.findOne({ _id: id, owner: req.user.userId });
        if (!payment) {
            return res.status(404).json({ message: 'ការទូទាត់មិនត្រូវបានរកឃើញ' });
        }
        res.json({
            data: payment,
            message: 'ការទូទាត់ត្រូវបានរកឃើញ',
            status: 200,
        });
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
};

//create payments
export const createPayments = async (req, res) => {
    try {
        const {date, amount, room, method, status} = req.body;
        const newPayment = new Payments({
            date,
            amount,
            room,
            method,
            status,
            owner: req.user.userId,
        });
        await newPayment.save();
        res.status(201).json({
            data: newPayment,
            message: 'ការទូទាត់ត្រូវបានបង្កើតដោយជោគជ័យ',
            status: 201,
        });
    }
    catch (error) {
        return res.status(500).json({ message: error.message || 'Internal server error' });
    }
}

//update payments
export const updatePayments = async (req, res) => {
    try {
        const { id } = req.params;
        const {date, amount, room, method, status} = req.body;
        const payment = await Payments.findOne({ _id: id, owner: req.user.userId });
        if (!payment) {
            return res.status(404).json({ message: 'ការទូទាត់មិនត្រូវបានរកឃើញ' });
        }
        payment.date = date;
        payment.amount = amount;
        payment.room = room;
        payment.method = method;
        payment.status = status;
        await payment.save();
        res.status(200).json({
            data: payment,
            message: 'ការទូទាត់ត្រូវបានធ្វើបច្ចុប្បន្នភាពដោយជោគជ័យ',
            status: 200,
        });
    }
    catch (error) {
        return res.status(500).json({ message: error.message || 'Internal server error' });
    }
}

//delete payments
export const deletePayments = async (req, res) => {
    try {
        const { id } = req.params;
        const payment = await Payments.findOneAndDelete({ _id: id, owner: req.user.userId });
        if (!payment) {
            return res.status(404).json({ message: 'ការទូទាត់មិនត្រូវបានរកឃើញ' });
        }
        res.status(200).json({
            message: 'ការទូទាត់ត្រូវបានលុបដោយជោគជ័យ',
            status: 200,
        });
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
}

export default {
    getAllPayments,
    getPaymentsDetails,
    createPayments,
    updatePayments,
    deletePayments
}
