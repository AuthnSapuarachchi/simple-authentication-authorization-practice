const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/auth');

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());
app.use('/auth', authRoutes);

mongoose.connect('mongodb+srv://mern-auth-practice:mern-auth-practice@cluster0.lu0oevc.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

app.listen(port, () => console.log(`Server running on port ${port}`));
