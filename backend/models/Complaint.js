const mongoose = require('mongoose');

const ComplaintSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  complaintId: {
    type: String,
    required: true
  },
  title: {
    type: String,
  },
  category: {
    type: String,
  },
  reporterEmail: {
    type: String,
  },
  description: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  photoData: {
    type: String
  },
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Completed'],
    default: 'Pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Complaint', ComplaintSchema);
