import Expenses from "../model/Expenses.model.js";

//get all expenses
const getAllExpenses = async(req, res) => {
    try {
        const expenses = await Expenses.find({ owner: req.user.userId });
        res.json({
            data: expenses,
            message: expenses.length > 0 ? 'ចំណាយត្រូវបានរកឃើញ' : 'មិនមានចំណាយណាមួយទេ!',
            status: 200,
        });
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
}

//get details of expenses by id
const getExpensesDetails = async(req, res) => {
    try {
        const { id } = req.params;
        const expenses = await Expenses.findOne({ _id: id, owner: req.user.userId });
        res.json({
            data: expenses,
            message: expenses ? 'ចំណាយត្រូវបានរកឃើញ' : 'មិនមានចំណាយណាមួយទេ!',
            status: expenses ? 200 : 404,
        })

    } catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
}

//create expenses
const createExpenses = async(req, res) => {
    try {
        const { date, amount, category, description, price } = req.body;
        const newExpenses = new Expenses({
            date,
            amount,
            category,
            description,
            price,
            owner: req.user.userId,
        });
        await newExpenses.save();
        res.status(201).json({
            data: newExpenses,
            message: newExpenses ? 'ចំណាយត្រូវបានបង្កើតដោយជោគជ័យ' : 'មិនមានចំណាយណាមួយទេ!',
            status: 201
        });
    } catch (error) {
        return res.status(500).json({ message: error.message || 'Internal server error!' });
    }
}

//update expenses
const updateExpenses = async(req, res) => {
    try {
        const { id } = req.params;
        const { date, amount, category, description, price } = req.body;
        const expenses = await Expenses.findOne({ _id: id, owner: req.user.userId });
        if (!expenses) {
            return res.status(404).json({ message: 'ចំណាយមិនត្រូវបានរកឃើញ' });
        }
        expenses.date = date;
        expenses.amount = amount;
        expenses.category = category;
        expenses.description = description;
        expenses.price = price;
        await expenses.save();
        res.json({
            data: expenses,
            message: 'ចំណាយត្រូវបានធ្វើបច្ចុប្បន្នភាពដោយជោគជ័យ',
            status: 200,
        });
    } catch (error) {
        return res.status(500).json({ message: error.message || 'Internal server error' });
    }
}

//delete expenses
const deleteExpenses = async(req, res) => {
    try {
        const { id } = req.params;
        const expenses = await Expenses.findOne({ _id: id, owner: req.user.userId });
        if (!expenses) {
            return res.status(404).json({ message: 'ចំណាយមិនត្រូវបានរកឃើញ' });
        }
        await expenses.deleteOne();
        res.json({
            message: 'ចំណាយត្រូវបានលុបដោយជោគជ័យ',
            status: 200,
        });
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
}

export default {
    getAllExpenses,
    getExpensesDetails,
    createExpenses,
    updateExpenses,
    deleteExpenses
}