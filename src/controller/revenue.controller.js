import Revenue from '../model/Revenue.model.js';

//get all revenue
const getAllRevenues = async (req, res) => {
  try {
    const revenues = await Revenue.find({ owner: req.user.userId });
    res.json({
      data: revenues,
      message:
        revenues.length > 0 ? 'ចំណូលត្រូវបានរកឃើញ' : 'មិនមានចំណូលណាមួយទេ!',
      status: 200,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Internal server error' });
  }
};

//create revenues
const createRevenue = async (req, res) => {
  try {
    const { date, amount, room } = req.body;
    const newRevenue = new Revenue({
      date,
      amount,
      room,
      owner: req.user.userId,
    });
    await newRevenue.save();
    res.json({
      data: newRevenue,
      message: 'ចំណូលត្រូវបានបង្កើត',
      status: 201,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Internal server error' });
  }
};

//get revenue by id
const getRevenueById = async (req, res) => {
  try {
    const { id } = req.params;
    const revenue = await Revenue.findOne({ _id: id, owner: req.user.userId });
    if (!revenue) {
      return res.status(404).json({ message: 'ចំណូលមិនត្រូវបានរកឃើញ' });
    }
    res.json({
      data: revenue,
      message: 'ចំណូលត្រូវបានរកឃើញ',
      status: 200,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
};

//update revenue
const updateRevenue = async (req, res) => {
  try {
    const { id } = req.params;
    const { date, amount, room } = req.body;
    const revenue = await Revenue.findOne({ _id: id, owner: req.user.userId });
    if (!revenue) {
      return res.status(404).json({ message: 'ចំណូលមិនត្រូវបានរកឃើញ' });
    }
    revenue.date = date;
    revenue.amount = amount;
    revenue.room = room;
    await revenue.save();
    res.json({
      data: revenue,
      message: 'ចំណូលត្រូវបានធ្វើបច្ចុប្បន្នភាព',
      status: 200,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
};

//delete revenue
const deleteRevenue = async (req, res) => {
  try {
    const { id } = req.params;
    const revenue = await Revenue.findOne({ _id: id, owner: req.user.userId });
    if (!revenue) {
      return res.status(404).json({ message: 'ចំណូលមិនត្រូវបានរកឃើញ' });
    }
    await revenue.deleteOne();
    res.json({
      message: 'ចំណូលត្រូវបានលុប',
      status: 200,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export default {
  getAllRevenues,
  createRevenue,
  getRevenueById,
  updateRevenue,
  deleteRevenue,
};
