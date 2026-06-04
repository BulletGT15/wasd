import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Reg() {
    const [f, setF] = useState({});
    const nav = useNavigate();

    const reg = async () => {
        if (f.login?.length < 6) return alert("Логин короткий");
        await axios.post('http://localhost:5000/api/reg', f);
        nav('/login');
    };

    return (
        <div className="pad">
            <h2>Регистрация</h2>
            <input placeholder="ФИО" onChange={e => setF({...f, full_name: e.target.value})} />
            <input placeholder="Логин" onChange={e => setF({...f, login: e.target.value})} />
            <input type="password" placeholder="Пароль" onChange={e => setF({...f, password: e.target.value})} />
            <button onClick={reg}>Готово</button>
            <p onClick={() => nav('/login')}>Назад</p>
        </div>
    );
}