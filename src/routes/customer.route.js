import customerController from "../controller/customer.controller.js";
import { verifyToken } from '../middleware/auth.middleware.js';

const Customer = (app) => {
    app.get('/api/customers', verifyToken, customerController.getAllCustomers);
    app.get('/api/customers/:id', verifyToken, customerController.getCustomerDetails);
    app.post('/api/customers', verifyToken, customerController.createCustomer);
    app.put('/api/customers/:id', verifyToken, customerController.updateCustomer);
    app.delete('/api/customers/:id', verifyToken, customerController.deleteCustomer);
}

export default Customer;
