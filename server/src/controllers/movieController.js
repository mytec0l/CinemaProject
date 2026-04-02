const Movie = require('../models/Movie');

const getAllMovies = async (req, res) => {
    try {
        const { genre, search, active } = req.query;

        const filter = {};

        if (active === 'true') filter.isActive = true;
        if (genre) filter.genre = genre;
        if (search) filter.title = { $regex: search, $options: 'i' };

        const movies = await Movie.find(filter).sort({ createdAt: -1 });
        res.json(movies);
    } catch (error) {
        res.status(500).json({ message: 'Помилка сервера' });
    }
};

const getMovieById = async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (!movie) {
            return res.status(404).json({ message: 'Фільм не знайдено' });
        }
        res.json(movie);
    } catch (error) {
        res.status(500).json({ message: 'Помилка сервера' });
    }
};

const createMovie = async (req, res) => {
    try {
        const { title, description, genre, duration, poster } = req.body;

        if (!title || !description || !genre || !duration) {
            return res.status(400).json({ message: 'Всі поля обов\'язкові' });
        }

        const movie = await Movie.create({ title, description, genre, duration, poster });
        res.status(201).json(movie);
    } catch (error) {
        res.status(500).json({ message: 'Помилка сервера' });
    }
};

const updateMovie = async (req, res) => {
    try {
        const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!movie) {
            return res.status(404).json({ message: 'Фільм не знайдено' });
        }
        res.json(movie);
    } catch (error) {
        res.status(500).json({ message: 'Помилка сервера' });
    }
};

const deleteMovie = async (req, res) => {
    try {
        const movie = await Movie.findByIdAndDelete(req.params.id);
        if (!movie) {
            return res.status(404).json({ message: 'Фільм не знайдено' });
        }
        res.json({ message: 'Фільм видалено' });
    } catch (error) {
        res.status(500).json({ message: 'Помилка сервера' });
    }
};

const toggleMovieActive = async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (!movie) {
            return res.status(404).json({ message: 'Фільм не знайдено' });
        }
        movie.isActive = !movie.isActive;
        await movie.save();
        res.json(movie);
    } catch (error) {
        res.status(500).json({ message: 'Помилка сервера' });
    }
};

module.exports = { getAllMovies, getMovieById, createMovie, updateMovie, deleteMovie, toggleMovieActive };