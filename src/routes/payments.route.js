import paymentsController from "../controller/payments.controller.js";
import { verifyToken } from '../middleware/auth.middleware.js';

const Payments = (app) => {
    app.get('/api/payments', verifyToken, paymentsController.getAllPayments);
    app.get('/api/payments/:id', verifyToken, paymentsController.getPaymentsDetails);
    app.post('/api/payments', verifyToken, paymentsController.createPayments);
    app.put('/api/payments/:id', verifyToken, paymentsController.updatePayments);
    app.delete('/api/payments/:id', verifyToken, paymentsController.deletePayments);
}
export default Payments;
