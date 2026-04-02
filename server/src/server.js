require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
require('./models/Hall');

const authRoutes = require('./routes/authRoutes');
const movieRoutes = require('./routes/movieRoutes');
const screeningRoutes = require('./routes/screeningRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/movies', movieRoutes);
app.use('/api/screenings', screeningRoutes);
app.use('/api/bookings', bookingRoutes);

app.use((req, res) => {
    res.status(404).json({ message: `Маршрут ${req.originalUrl} не знайдено` });
});

const PORT = process.env.PORT || 5000;

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('✅ MongoDB підключено');
        app.listen(PORT, () => {
            console.log(`🚀 Сервер запущено на порті ${PORT}`);
        });
    })
    .catch((err) => {
        console.error('❌ Помилка підключення до MongoDB:', err.message);
        process.exit(1);
    });