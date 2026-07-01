import { useState } from 'react';

export default function App() {
  const [isClicked, setIsClicked] = useState(false);

  const handleButtonClick = () => {
    setIsClicked(true);
    alert('Tombol sudah diklik');
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif', textAlign: 'center' }}>

      <h1 style={{ color: '#0070f3' }}>React Onboarding - Day 1</h1>

      <h2>Nama Siswa: <span style={{ color: '#ff4081' }}>[Bisma]</span></h2>

      <hr style={{ width: '50%', margin: '20px auto', opacity: 0.3 }} />

      <p style={{ maxWidth: '600px', margin: '0 auto 24px auto', lineHeight: '1.6', color: '#555' }}>
        Hari ini saya belajar fundamental React.js. Saya belajar mengenai Single Page Application (SPA),
        cara menulis elemen menggunakan JSX, memecah UI menjadi Component, mengirim data lewat Props,
        menyimpan data dinamis di State, dan menangani interaksi user menggunakan Event Handling.
      </p>

      {/* 4. Tombol dengan minimal satu event onClick */}
      <button
        onClick={handleButtonClick}
        style={{
          padding: '12px 24px',
          fontSize: '1rem',
          backgroundColor: isClicked ? '#4caf50' : '#0070f3',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          fontWeight: 'bold'
        }}
      >
        {isClicked ? 'Status: Sudah diklik' : 'Klik'}
      </button>

    </div>
  );
}