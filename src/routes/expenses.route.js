import expensesController from "../controller/expenses.controller.js";
import { verifyToken } from '../middleware/auth.middleware.js';

const Expenses = (app) => {
    app.get('/api/expenses', verifyToken, expensesController.getAllExpenses);
    app.get('/api/expenses/:id', verifyToken, expensesController.getExpensesDetails);
    app.post('/api/expenses', verifyToken, expensesController.createExpenses);
    app.put('/api/expenses/:id', verifyToken, expensesController.updateExpenses);
    app.delete('/api/expenses/:id', verifyToken, expensesController.deleteExpenses);
}

export default Expenses;

