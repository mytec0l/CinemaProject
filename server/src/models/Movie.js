const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Назва фільму обов\'язкова'],
            trim: true,
        },
        description: {
            type: String,
            required: [true, 'Опис фільму обов\'язковий'],
        },
        genre: {
            type: String,
            required: [true, 'Жанр обов\'язковий'],
        },
        duration: {
            type: Number,
            required: [true, 'Тривалість обов\'язкова'],
        },
        poster: {
            type: String,
            default: '',
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Movie', movieSchema);