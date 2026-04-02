const Booking = require('../models/Booking');
const Screening = require('../models/Screening');

const createBooking = async (req, res) => {
    try {
        const { screeningId, seats } = req.body;

        if (!screeningId || !seats || seats.length === 0) {
            return res.status(400).json({ message: 'Вкажіть сеанс та місця' });
        }

        const screening = await Screening.findById(screeningId);
        if (!screening || !screening.isActive) {
            return res.status(404).json({ message: 'Сеанс не знайдено або неактивний' });
        }

        const existingBookings = await Booking.find({
            screening: screeningId,
            status: 'active',
        });

        const takenSeats = existingBookings.flatMap((b) => b.seats);

        const conflict = seats.some((newSeat) =>
            takenSeats.some((taken) => taken.row === newSeat.row && taken.seat === newSeat.seat)
        );

        if (conflict) {
            return res.status(409).json({ message: 'Деякі місця вже зайняті' });
        }

        const totalPrice = seats.length * screening.price;

        const booking = await Booking.create({
            user: req.user._id,
            screening: screeningId,
            seats,
            totalPrice,
        });

        res.status(201).json(booking);
    } catch (error) {
        res.status(500).json({ message: 'Помилка сервера' });
    }
};

const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id })
            .populate({
                path: 'screening',
                populate: [
                    { path: 'movie', select: 'title poster' },
                    { path: 'hall', select: 'name' },
                ],
            })
            .sort({ createdAt: -1 });

        res.json(bookings);
    } catch (error) {
        console.error('getMyBookings error:', error);
        res.status(500).json({ message: 'Помилка сервера' });
    }
};

const cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({ message: 'Бронювання не знайдено' });
        }

        if (booking.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Немає доступу' });
        }

        booking.status = 'cancelled';
        await booking.save();

        res.json({ message: 'Бронювання скасовано' });
    } catch (error) {
        res.status(500).json({ message: 'Помилка сервера' });
    }
};

const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate('user', 'firstName lastName email')
            .populate({
                path: 'screening',
                populate: { path: 'movie', select: 'title' },
            })
            .sort({ createdAt: -1 });

        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: 'Помилка сервера' });
    }
};

module.exports = { createBooking, getMyBookings, cancelBooking, getAllBookings };