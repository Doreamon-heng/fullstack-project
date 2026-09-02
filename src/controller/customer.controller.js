import Customer from "../model/Customer.model.js";

//get all customers
const getAllCustomers = async (req, res) => {
    try {
        const customers = await Customer.find({ owner: req.user.userId });
        res.json({
            data: customers,
            message: customers.length > 0 ? 'អតិថិជនត្រូវបានរកឃើញ' : 'មិនមានអតិថិជនណាមួយទេ!',
            status: 200,
        });
    } catch (error) {
        return res.status(500).json({ message: error.message || 'Internal server error' });
    }
};

//get details of customer by id
const getCustomerDetails = async (req, res) => {
    try {
        const { id } = req.params;
        const customer = await Customer.findOne({ _id: id, owner: req.user.userId });
        if (!customer) {
            return res.status(404).json({ message: 'អតិថិជនមិនត្រូវបានរកឃើញ' });
        }  
        res.json({
            data: customer,
            message: 'អតិថិជនត្រូវបានរកឃើញ',
            status: 200,
        });
    } catch (error) {
        return res.status(500).json({ message: error.message || 'Internal server error' });
    }
};

//create customer
const createCustomer = async (req, res) => {
    try {
        const { name, email, phone, address, city, country, national, gender, status } = req.body;
        const newCustomer = new Customer({
            name,
            email,
            phone,
            address,
            city,
            country,
            national,
            gender,
            status,
            owner: req.user.userId,
        });
        const savedCustomer = await newCustomer.save();
        res.status(201).json({
            data: savedCustomer,
            message: 'អតិថិជនត្រូវបានបង្កើត',
            status: 201,
        });
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
};


//update customer
const updateCustomer = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            name,
            email,
            phone,
            address,
            city,
            country,
            national,
            gender,
            status,
        } = req.body;
        const customer = await Customer.findOne({ _id: id, owner: req.user.userId });
        if (!customer) {
            return res.status(404).json({ message: 'អតិថិជនមិនត្រូវបានរកឃើញ' });
        }
        customer.name = name;
        customer.email = email;
        customer.phone = phone;
        customer.address = address;
        customer.city = city;
        customer.country = country;
        customer.national = national;
        customer.gender = gender;
        customer.status = status;
        const updatedCustomer = await customer.save();
        res.json({
            data: updatedCustomer,
            message: 'អតិថិជនត្រូវបានធ្វើបច្ចុប្បន្នភាព',
            status: 200,
        });
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
};

//delete customer
const deleteCustomer = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedCustomer = await Customer.findOneAndDelete({ _id: id, owner: req.user.userId });
        if (!deletedCustomer) {
            return res.status(404).json({ message: 'អតិថិជនមិនត្រូវបានរកឃើញ' });
        }
        res.json({
            data: deletedCustomer,
            message: 'អតិថិជនត្រូវបានលុប',
            status: 200,
        });
    }
    catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
};
 
export default {
    getAllCustomers,
    getCustomerDetails,
    createCustomer,
    updateCustomer,
    deleteCustomer
};
