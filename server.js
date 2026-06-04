const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const pool = new Pool({ user: 'postgres', host: 'localhost', database: 'postgres', password: '1234', port: 5432 });

app.use(cors());
app.use(express.json());

// 1. Регистрация
app.post('/api/reg', async (req, res) => {
    const { full_name, login, password } = req.body;
    await pool.query('INSERT INTO korochki.users (full_name, login, password) VALUES ($1,$2,$3)', [full_name, login, password]);
    res.send({ ok: true });
});

// 2. Вход
app.post('/api/login', async (req, res) => {
    const { login, password } = req.body;
    const { rows } = await pool.query('SELECT * FROM korochki.users WHERE login=$1 AND password=$2', [login, password]);
    res.send(rows[0] || { error: true });
});

// 3. Сохранить заявку
app.post('/api/order', async (req, res) => {
    const { user_id, room_name, date } = req.body;
    await pool.query('INSERT INTO korochki.orders (user_id, room_name, order_date) VALUES ($1,$2,$3)', [user_id, room_name, date]);
    res.send({ ok: true });
});

// 4. Получить список (простой запрос без JOIN)
app.get('/api/order/:id', async (req, res) => {
    const { rows } = await pool.query('SELECT * FROM korochki.orders WHERE user_id = $1', [req.params.id]);
    res.send(rows);
});

app.listen(5000);