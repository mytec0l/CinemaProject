const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        firstName: {
            type: String,
            required: [true, "Ім'я обов'язкове"],
            trim: true,
            minlength: [2, "Ім'я має бути мінімум 2 символи"],
        },
        lastName: {
            type: String,
            required: [true, "Прізвище обов'язкове"],
            trim: true,
            minlength: [2, 'Прізвище має бути мінімум 2 символи'],
        },
        email: {
            type: String,
            required: [true, "Email обов'язковий"],
            unique: true,
            lowercase: true,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, 'Невірний формат email'],
        },
        password: {
            type: String,
            required: [true, "Пароль обов'язковий"],
            minlength: [6, 'Пароль має бути мінімум 6 символів'],
        },
        role: {
            type: String,
            enum: ['user', 'admin'],
            default: 'user',
        },
        isVerified: {
            type: Boolean,
            default: false,
        },
        verificationToken: {
            type: String,
            default: null,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);