const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const User = require('../models/User');
const { sendVerificationEmail } = require('../utils/email');

const generateToken = (userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

const register = async (req, res) => {
    try {
        const { firstName, lastName, email, password } = req.body;

        if (!firstName || !lastName || !email || !password) {
            return res.status(400).json({ message: "Всі поля обов'язкові" });
        }
        if (!/^\S+@\S+\.\S+$/.test(email)) {
            return res.status(400).json({ message: 'Невірний формат email' });
        }
        if (password.length < 6) {
            return res.status(400).json({ message: 'Пароль має бути мінімум 6 символів' });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: 'Користувач з таким email вже існує' });
        }

        const hashedPassword = await bcrypt.hash(password, 12);
        const verificationToken = crypto.randomBytes(32).toString('hex');

        const user = await User.create({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            verificationToken,
        });

        await sendVerificationEmail(user.email, user.firstName, verificationToken);

        res.status(201).json({
            message: 'Реєстрація успішна! Перевірте вашу пошту для підтвердження акаунту.',
        });
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({ message: 'Помилка сервера' });
    }
};

const verifyEmail = async (req, res) => {
    try {
        const { token } = req.params;

        const user = await User.findOne({ verificationToken: token });
        if (!user) {
            return res.status(400).json({ message: 'Невірний або прострочений токен підтвердження' });
        }

        user.isVerified = true;
        user.verificationToken = null;
        await user.save();

        res.redirect(`${process.env.CLIENT_URL}/login?verified=true`);
    } catch (error) {
        console.error('Verify email error:', error);
        res.status(500).json({ message: 'Помилка сервера' });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Вкажіть email та пароль' });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: 'Невірний email або пароль' });
        }

        if (!user.isVerified) {
            return res.status(403).json({ message: 'Підтвердіть вашу електронну пошту' });
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            return res.status(401).json({ message: 'Невірний email або пароль' });
        }

        const token = generateToken(user._id);

        res.json({
            token,
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Помилка сервера' });
    }
};

const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password -verificationToken');
        if (!user) {
            return res.status(404).json({ message: 'Користувача не знайдено' });
        }
        res.json(user);
    } catch (error) {
        console.error('GetMe error:', error);
        res.status(500).json({ message: 'Помилка сервера' });
    }
};

module.exports = { register, verifyEmail, login, getMe };