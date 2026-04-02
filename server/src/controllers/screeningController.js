const Screening = require('../models/Screening');
const Booking = require('../models/Booking');

const getAllScreenings = async (req, res) => {
    try {
        const { movieId } = req.query;
        const filter = {};

        if (movieId) filter.movie = movieId;

        const screenings = await Screening.find(filter)
            .populate('movie', 'title poster duration')
            .populate('hall', 'name rows seatsPerRow')
            .sort({ dateTime: 1 });

        res.json(screenings);
    } catch (error) {
        res.status(500).json({ message: 'Помилка сервера' });
    }
};

const getScreeningById = async (req, res) => {
    try {
        const screening = await Screening.findById(req.params.id)
            .populate('movie', 'title poster duration')
            .populate('hall', 'name rows seatsPerRow');

        if (!screening) {
            return res.status(404).json({ message: 'Сеанс не знайдено' });
        }

        const bookings = await Booking.find({
            screening: req.params.id,
            status: 'active',
        }).select('seats');

        const takenSeats = bookings.flatMap((b) => b.seats);

        res.json({ ...screening.toObject(), takenSeats });
    } catch (error) {
        res.status(500).json({ message: 'Помилка сервера' });
    }
};

const createScreening = async (req, res) => {
    try {
        const { movie, hall, dateTime, price } = req.body;

        if (!movie || !hall || !dateTime || !price) {
            return res.status(400).json({ message: 'Всі поля обов\'язкові' });
        }

        const screening = await Screening.create({ movie, hall, dateTime, price });
        res.status(201).json(screening);
    } catch (error) {
        res.status(500).json({ message: 'Помилка сервера' });
    }
};

const updateScreening = async (req, res) => {
    try {
        const screening = await Screening.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!screening) {
            return res.status(404).json({ message: 'Сеанс не знайдено' });
        }
        res.json(screening);
    } catch (error) {
        res.status(500).json({ message: 'Помилка сервера' });
    }
};

const deleteScreening = async (req, res) => {
    try {
        const screening = await Screening.findByIdAndDelete(req.params.id);
        if (!screening) {
            return res.status(404).json({ message: 'Сеанс не знайдено' });
        }
        res.json({ message: 'Сеанс видалено' });
    } catch (error) {
        res.status(500).json({ message: 'Помилка сервера' });
    }
};

const toggleScreeningActive = async (req, res) => {
    try {
        const screening = await Screening.findById(req.params.id);
        if (!screening) {
            return res.status(404).json({ message: 'Сеанс не знайдено' });
        }
        screening.isActive = !screening.isActive;
        await screening.save();
        res.json(screening);
    } catch (error) {
        res.status(500).json({ message: 'Помилка сервера' });
    }
};

module.exports = {
    getAllScreenings,
    getScreeningById,
    createScreening,
    updateScreening,
    deleteScreening,
    toggleScreeningActive,
};