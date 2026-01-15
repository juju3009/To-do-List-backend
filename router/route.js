const express = require('express')

 const adminController = require('../controllers/adminController')
const eventController = require('../controllers/eventController')


 const adminModel = require('../models/adminModel')
const eventModel = require('../models/eventModel')
const jwtMidddleware = require('../middleware/jwtMiddleware')


 const router = express.Router();

// Register User
router.post('/api/register', adminController.registerUser);

// Login User
router.post('/api/login', adminController.loginUser);

//Add Event
router.post('/api/addevent',jwtMidddleware ,eventController.addEvent);

//Get all Events
router.get('/api/getevent' ,eventController.getEvents);

//delete event
router.delete('/api/delete/:id',jwtMidddleware ,eventController.deleteEvent);

//update event
router.put('/api/update/:id',jwtMidddleware ,eventController.updateEvent);
module.exports = router;