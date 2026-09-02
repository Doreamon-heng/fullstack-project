import Booking from '../model/Booking.model.js';
import Room from '../model/Room.model.js';
import mongoose from 'mongoose';

const createBooking = async (req, res) => {
  try {
    const { name, email, phone, roomNumber, checkInDate, checkOutDate, message } = req.body;

    if (!name || !email || !phone || !roomNumber || !checkInDate || !checkOutDate) {
      return res.status(400).json({ success: false, message: 'Missing required booking fields.' });
    }

    const room = await Room.findOne({ roomNumber });
    if (!room) {
      return res.status(404).json({ success: false, message: 'Room not found.' });
    }

    const booking = await Booking.create({
      name,
      email,
      phone,
      roomNumber,
      checkInDate,
      checkOutDate,
      message,
      status: 'pending',
    });

    return res.status(201).json({ success: true, booking });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Unable to create booking.', error: error.message });
  }
};

const createAdminBooking = async (req, res) => {
  try {
    const { name, email, phone, roomNumber, checkInDate, checkOutDate, message, status } = req.body;

    if (!name || !email || !phone || !roomNumber || !checkInDate || !checkOutDate) {
      return res.status(400).json({ message: 'Missing required booking fields.' });
    }

    const room = await Room.findOne({ roomNumber });
    if (!room) {
      return res.status(404).json({ message: 'Room not found.' });
    }

    const booking = new Booking({
      owner: req.user.userId,
      name,
      email,
      phone,
      roomNumber,
      checkInDate,
      checkOutDate,
      message,
      status: status || 'pending',
    });

    await booking.save();
    return res.status(201).json({ data: booking, message: 'Booking created successfully.', status: 201 });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Internal server error' });
  }
};

const getAllBookings = async (req, res) => {
  try {
    const query = req.user?.role === 'admin' ? {} : { owner: req.user.userId };
    const bookings = await Booking.find(query).sort({ createdAt: -1 });
    return res.json({ data: bookings, message: bookings.length > 0 ? 'Bookings found' : 'No bookings found', status: 200 });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Internal server error' });
  }
};

const getBookingById = async (req, res) => {
  try {
    const { id } = req.params;
    const query = { _id: id };
    if (req.user?.role !== 'admin') {
      query.owner = req.user.userId;
    }

    const booking = await Booking.findOne(query);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    return res.json({ data: booking, message: 'Booking found', status: 200 });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Internal server error' });
  }
};

const updateBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, roomNumber, checkInDate, checkOutDate, message, status } = req.body;

    const query = { _id: id };
    if (req.user?.role !== 'admin') {
      query.owner = req.user.userId;
    }

    const updatedBooking = await Booking.findOneAndUpdate(
      query,
      { name, email, phone, roomNumber, checkInDate, checkOutDate, message, status },
      { new: true },
    );

    if (!updatedBooking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    return res.json({ data: updatedBooking, message: 'Booking updated successfully', status: 200 });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Internal server error' });
  }
};

const deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const query = { _id: id };
    if (req.user?.role !== 'admin') {
      query.owner = req.user.userId;
    }

    const deletedBooking = await Booking.findOneAndDelete(query);
    if (!deletedBooking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    return res.json({ data: deletedBooking, message: 'Booking deleted successfully', status: 200 });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Internal server error' });
  }
};

const getPublicRooms = async (req, res) => {
  try {
    const rooms = await Room.find({ status: { $in: ['available', 'Available'] } }).select(
      'roomNumber floor type price status',
    );
    return res.status(200).json({ success: true, rooms });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Unable to load rooms.', error: error.message });
  }
};

export { createBooking, createAdminBooking, getAllBookings, getBookingById, updateBooking, deleteBooking, getPublicRooms };
