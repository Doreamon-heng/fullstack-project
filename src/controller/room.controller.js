import Room from '../model/room.model.js';
import mongoose from 'mongoose';

// Get all Rooms

const getAllRooms = async (req, res) => {
  try {
    const rooms = await Room.find({ owner: req.user.userId });
    res.json({
      data: rooms,
      message:
        rooms.length > 0 ? 'បន្ទប់ត្រូវបានរកឃើញ' : 'មិនមានបន្ទប់ណាមួយទេ!',
      status: 200,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Internal server error' });
  }
};

// Get Room by ID
const getRoomById = async (req, res) => {
  try {
    const { id } = req.params;

    let room = null;
    if (mongoose.Types.ObjectId.isValid(id)) {
      room = await Room.findOne({ _id: id, owner: req.user.userId });
    }

    // fallback: allow querying by roomNumber
    if (!room) {
      room = await Room.findOne({ roomNumber: id, owner: req.user.userId });
    }

    if (!room) {
      return res.status(404).json({ message: 'បន្ទប់មិនត្រូវបានរកឃើញ' });
    }

    res.json({
      data: room,
      message: 'បន្ទប់ត្រូវបានរកឃើញ',
      status: 200,
    });
  } catch (error) {
    console.error('getRoomById error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

//create rooms
const createRoom = async (req, res) => {
  try {
    const { number, floor, type, price, status } = req.body;
    const newRoom = new Room({
      roomNumber: number,
      floor,
      type,
      price,
      status,
      owner: req.user.userId,
    });
    await newRoom.save();
    res.json({
      data: newRoom,
      message: 'បន្ទប់ត្រូវបានបង្កើត',
      status: 201,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
};

//update rooms
const updateRoom = async (req, res) => {
  try {
    const { id } = req.params;
    const { number, floor, type, price, status } = req.body;

    let updatedRoom = null;

    if (mongoose.Types.ObjectId.isValid(id)) {
      // treat id as Mongo _id
      updatedRoom = await Room.findOneAndUpdate(
        { _id: id, owner: req.user.userId },
        { roomNumber: number, floor, type, price, status },
        { new: true },
      );
    } else {
      // fallback: treat id as roomNumber and update by roomNumber
      updatedRoom = await Room.findOneAndUpdate(
        { roomNumber: id, owner: req.user.userId },
        { roomNumber: number, floor, type, price, status },
        { new: true },
      );
    }

    if (!updatedRoom) {
      return res.status(404).json({ message: 'បន្ទប់មិនត្រូវបានរកឃើញ' });
    }

    res.json({ data: updatedRoom, message: 'បន្ទប់ត្រូវបានធ្វើបច្ចុប្បន្នភាព', status: 200 });
  } catch (error) {
    console.error('updateRoom error:', error);
    return res.status(500).json({ message: error.message || 'Internal server error' });
  }
};

//delete rooms
const deleteRoom = async (req, res) => {
  try {
    const { id } = req.params;
    let deletedRoom = null;

    if (mongoose.Types.ObjectId.isValid(id)) {
      deletedRoom = await Room.findOneAndDelete({ _id: id, owner: req.user.userId });
    } else {
      deletedRoom = await Room.findOneAndDelete({ roomNumber: id, owner: req.user.userId });
    }

    if (!deletedRoom) {
      return res.status(404).json({ message: 'បន្ទប់មិនត្រូវបានរកឃើញ' });
    }

    res.json({
      data: deletedRoom,
      message: 'បន្ទប់ត្រូវបានលុប',
      status: 200,
    });
  } catch (error) {
    console.error('deleteRoom error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export default {
  getAllRooms,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom,
};
