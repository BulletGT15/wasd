import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Create() {
    const nav = useNavigate();
    const u = JSON.parse(localStorage.getItem('u'));
    const [f, setF] = useState({ room_name: 'Аудитория' });
    
    // Статичный список комнат прямо в коде (заменяет /api/rooms)
    const rooms = ["Аудитория", "Коворкинг", "Кинозал"];

    const add = async () => {
        await axios.post('http://localhost:5000/api/order', { ...f, user_id: u.id });
        nav('/profile');
    };

    return (
        <div className="pad">
            <h2>Новая заявка</h2>
            <select onChange={e => setF({...f, room_name: e.target.value})}>
                {rooms.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
            <input type="date" onChange={e => setF({...f, date: e.target.value})} />
            <button onClick={add}>Забронировать</button>
            <button onClick={() => nav('/profile')}>Отмена</button>
        </div>
    );
}