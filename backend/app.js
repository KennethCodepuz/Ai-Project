const express = require('express');
const cors = require('cors');
const prologRouter = require('./routes/prologRoutes.js');
const authRouter = require('./routes/authRoutes.js')
const cookieParser = require('cookie-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use('/auth', authRouter);
app.use('/prolog', prologRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Prolog backend is running' });
});

app.listen(PORT, () => {
  console.log(`Prolog backend running on port ${PORT}`);
});

