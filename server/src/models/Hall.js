const mongoose = require('mongoose');

const hallSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Назва залу обов\'язкова'],
            trim: true,
        },
        rows: {
            type: Number,
            required: [true, 'Кількість рядів обов\'язкова'],
        },
        seatsPerRow: {
            type: Number,
            required: [true, 'Кількість місць у ряду обов\'язкова'],
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Hall', hallSchema);