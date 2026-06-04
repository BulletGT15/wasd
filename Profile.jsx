import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
    const nav = useNavigate();
    const u = JSON.parse(localStorage.getItem('u'));
    const [list, setList] = useState([]);
    const [s, setS] = useState(0);
    const imgs = ["https://picsum.photos/350/150?1", "https://picsum.photos/350/150?2"];

    useEffect(() => {
        if (!u) return nav('/login');
        axios.get('http://localhost:5000/api/order/' + u.id).then(r => setList(r.data));
        const i = setInterval(() => setS(v => (v + 1) % 2), 3000);
        return () => clearInterval(i);
    }, []);

    return (
        <div className="pad">
            <img src={imgs[s]} className="slid" alt="" />
            <h3>Кабинет: {u?.full_name}</h3>
            <button onClick={() => nav('/create')}>+ Создать заявку</button>
            
            <h4>Мои заявки:</h4>
            {list.map(i => (
                <div key={i.id} className="card">
                    {i.room_name} | {i.order_date}
                </div>
            ))}
            <button className="red" onClick={() => {localStorage.clear(); nav('/login')}}>Выйти</button>
        </div>
    );
}