const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');
const complaintRoutes = require('./routes/complaintRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', userRoutes);
app.use('/api', complaintRoutes);

// Database Connection
const MONGO_URI = 'mongodb://raj_kolhe:mypass123@ac-gkgz1tp-shard-00-00.9uv3erm.mongodb.net:27017,ac-gkgz1tp-shard-00-01.9uv3erm.mongodb.net:27017,ac-gkgz1tp-shard-00-02.9uv3erm.mongodb.net:27017/sirr?ssl=true&replicaSet=atlas-ulj81b-shard-0&authSource=admin&appName=Cluster0';

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => console.error('MongoDB connection error:', err.message));

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});