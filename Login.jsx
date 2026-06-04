import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const [f, setF] = useState({});
    const nav = useNavigate();

    const go = async () => {
        const { data } = await axios.post('http://localhost:5000/api/login', f);
        if (data.id) {
            localStorage.setItem('u', JSON.stringify(data));
            nav('/profile');
        } else alert("Ошибка");
    };

    return (
        <div className="pad">
            <h2>Вход</h2>
            <input placeholder="Логин" onChange={e => setF({...f, login: e.target.value})} />
            <input type="password" placeholder="Пароль" onChange={e => setF({...f, password: e.target.value})} />
            <button onClick={go}>Войти</button>
            <p onClick={() => nav('/reg')}>Создать аккаунт</p>
        </div>
    );
}