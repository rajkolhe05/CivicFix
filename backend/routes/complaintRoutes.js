const express = require('express');
const router = express.Router();
const Complaint = require('../models/Complaint');

// Create Complaint
router.post('/complaints', async (req, res) => {
  try {
    const complaintId = 'REQ-' + Math.floor(Math.random() * 90000 + 10000);
    const newComplaint = new Complaint({
      ...req.body,
      complaintId
    });
    const savedComplaint = await newComplaint.save();
    res.status(201).json(savedComplaint);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
});

// Get All Complaints (with optional email filter)
router.get('/complaints', async (req, res) => {
  try {
    const query = {};
    if (req.query.email) {
      query.reporterEmail = req.query.email;
    }
    const complaints = await Complaint.find(query).sort({ createdAt: -1 });
    res.status(200).json(complaints);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
});

// Update Complaint Status
router.put('/complaints/:id', async (req, res) => {
  try {
    const { status } = req.body;
    
    // Support matching by either complaintId (REQ-...) or MongoDB _id
    const query = req.params.id.startsWith('REQ-') 
      ? { complaintId: req.params.id }
      : { _id: req.params.id };
      
    const complaint = await Complaint.findOneAndUpdate(
      query,
      { status },
      { new: true }
    );
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }
    res.status(200).json(complaint);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
});

module.exports = router;
