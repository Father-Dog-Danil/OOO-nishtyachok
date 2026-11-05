require('dotenv').config();
const express = require('express');
const cors = require('cors');
const pool = require('./repositories/pool');

// настраиваем сервер
const app = express();
app.use(cors());
app.use(express.json());
// подключаем маршруты
app.use('/api', require('./routes/forum'));

app.get('/', (req, res) => res.json({ message: 'форум работает' }));

// обработка ошибок
app.use((error, req, res, next) => {
    if (error.code === '23503' || error.code === '23505') {
        return res.status(409).json({ error: 'запись связана с другими данными или уже существует' });
    }
    if (error.code === '22P02' || error.code === '22001' || error.status === 400) {
        return res.status(400).json({ error: 'неверные данные' });
    }
    console.error(error);
    res.status(500).json({ error: 'ошибка сервера' });
});

// проверяем связь с бд и запускаем сервер
pool.query('SELECT 1').then(() => {
    app.listen(process.env.PORT || 5001, () => {
        console.log('сервер запущен');
    });
}).catch(error => {
    console.error('ошибка подключения к бд', error.message);
    process.exitCode = 1;
    pool.end();
});
