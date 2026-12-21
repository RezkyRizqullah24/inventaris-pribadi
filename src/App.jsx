// src/App.jsx (Inisialisasi Awal)
import { useState, useEffect } from 'react';
import './App.css';

const DEFAULT_ITEMS = [
  { id: 1, name: 'Laptop Asus Vivobook', category: 'Elektronik', quantity: 1, condition: 'Baik' },
  { id: 2, name: 'Meja Belajar Kayu', category: 'Perabot', quantity: 1, condition: 'Baik' },
  { id: 3, name: 'KTP & Kartu Mahasiswa', category: 'Dokumen', quantity: 2, condition: 'Baik' },
];

function App() {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('inventaris-pribadi-items');
    return saved ? JSON.parse(saved) : DEFAULT_ITEMS;
  });

  useEffect(() => {
    localStorage.setItem('inventaris-pribadi-items', JSON.stringify(items));
  }, [items]);

  return (
    <div className="wadah">
      <header className="header-app">
        <h1>Inventaris Pribadi</h1>
        <p>Manajemen Barang Pribadi — Rezky Rizqullah (243040037)</p>
      </header>
      <section className="kartu">
        <h2>Daftar Inventaris</h2>
        <p>Total jenis barang tersimpan: {items.length}</p>
      </section>
    </div>
  );
}

export default App;
