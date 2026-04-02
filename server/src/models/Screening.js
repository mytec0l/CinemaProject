const mongoose = require('mongoose');

const screeningSchema = new mongoose.Schema(
    {
        movie: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Movie',
            required: [true, 'Фільм обов\'язковий'],
        },
        hall: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Hall',
            required: [true, 'Зал обов\'язковий'],
        },
        dateTime: {
            type: Date,
            required: [true, 'Дата та час обов\'язкові'],
        },
        price: {
            type: Number,
            required: [true, 'Ціна обов\'язкова'],
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Screening', screeningSchema);