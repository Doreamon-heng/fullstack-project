import roomController from "../controller/room.controller.js";
import express from "express";
import { verifyToken } from '../middleware/auth.middleware.js';

const room = (app) => {
    app.get("/api/rooms", verifyToken, roomController.getAllRooms);
    app.get("/api/rooms/:id", verifyToken, roomController.getRoomById);
    app.post("/api/rooms", verifyToken, roomController.createRoom);
    app.put("/api/rooms/:id", verifyToken, roomController.updateRoom);
    app.delete("/api/rooms/:id", verifyToken, roomController.deleteRoom);
}

export default room;
