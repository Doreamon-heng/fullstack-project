import revenueController from '../controller/revenue.controller.js';
import express from 'express';
import { verifyToken } from '../middleware/auth.middleware.js';

const Revenue = (app) => {
    app.get('/api/revenues', verifyToken, revenueController.getAllRevenues);
    app.get('/api/revenues/:id', verifyToken, revenueController.getRevenueById);
    app.post('/api/revenues', verifyToken, revenueController.createRevenue);
    app.put('/api/revenues/:id', verifyToken, revenueController.updateRevenue);
    app.delete('/api/revenues/:id', verifyToken, revenueController.deleteRevenue);
}

export default Revenue;
