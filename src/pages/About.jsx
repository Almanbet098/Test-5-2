import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Aboutimg from '../images/pic.png';

export default function About() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('http://localhost:3001/about')
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.error("Ошибка:", err));
  }, []);

  if (!data) return <div style={{ textAlign: 'center', padding: '100px' }}>Загрузка...</div>;

  return (
    <div style={{ padding: '80px 0', backgroundColor: '#fff', fontFamily: 'Arial, sans-serif' }}>
      <div className='container'>
        {/* Верхний блок */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px', alignItems: 'center', marginBottom: '120px' }}>
          <div>
            <p style={{ fontSize: '20px', lineHeight: '1.6', color: '#374151', marginBottom: '32px' }}>
              {data.heroText}
            </p>
            <Link to='/'>
              <button style={{ padding: '16px 32px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '9999px', fontSize: '18px', fontWeight: '600', cursor: 'pointer' }}>
                {data.buttonText || "Перейти к задачам"}
              </button>
            </Link>
          </div>
          <div style={{ textAlign: 'right' }}>
            <img src={Aboutimg} alt='О приложении' style={{ maxWidth: '100%', height: 'auto' }} />
          </div>
        </div>

        {/* Блок Ценности */}
        <div>
          <h2 style={{ fontSize: '40px', fontWeight: 'bold', textAlign: 'center', color: '#0475FF', marginBottom: '16px' }}>
            {data.valuesTitle}
          </h2>
          <p style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 64px' }}>
            {data.valuesText}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '48px' }}>
            {data.values && data.values.map((item) => (
              <div key={item.number} style={{ textAlign: 'center', border: '1px solid #eee', padding: '20px', borderRadius: '15px' }}>
                <div style={{ fontSize: '56px', fontWeight: 'bold', color: '#eee' }}>{item.number}</div>
                <h3 style={{ fontSize: '22px', fontWeight: '600', margin: '12px 0' }}>
                  {item.title}
                </h3>
                
                {/* УНИВЕРСАЛЬНЫЙ ВЫВОД: проверяем все возможные ключи */}
                <p style={{ fontSize: '15px', lineHeight: '1.6', color: '#666' }}>
                  {item.description || item.text || item.desc || "Текст описания не найден в db.json"}
                </p>

                <button style={{ marginTop: '15px', padding: '8px 16px', cursor: 'pointer' }}>
                   Изменить
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
