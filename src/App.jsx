// src/App.jsx
import { useState, useEffect } from 'react';
import './App.css';
import SummaryBar from './components/SummaryBar';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';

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

  const handleAddItem = (newItem) => {
    setItems([...items, newItem]);
  };

  const handleUpdateQty = (id, delta) => {
    setItems(
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const handleToggleCondition = (id) => {
    setItems(
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              condition: item.condition === 'Baik' ? 'Perlu Perbaikan' : 'Baik',
            }
          : item
      )
    );
  };

  const handleDeleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="wadah">
      <header className="header-app">
        <h1>Inventaris Pribadi</h1>
        <p>Manajemen Barang Pribadi — Rezky Rizqullah (243040037)</p>
      </header>

      <SummaryBar items={items} />

      <section className="kartu">
        <h2>Tambah Barang Baru</h2>
        <ItemForm onAddItem={handleAddItem} />
      </section>

      <section className="kartu">
        <h2>Daftar Inventaris</h2>
        <ItemList
          items={items}
          onUpdateQty={handleUpdateQty}
          onToggleCondition={handleToggleCondition}
          onDeleteItem={handleDeleteItem}
        />
      </section>
    </div>
  );
}

export default App;
