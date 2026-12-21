// src/components/ItemForm.jsx
import { useState } from 'react';

const CATEGORIES = ['Elektronik', 'Perabot', 'Dokumen', 'Lainnya'];

function ItemForm({ onAddItem }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Elektronik');
  const [quantity, setQuantity] = useState(1);
  const [condition, setCondition] = useState('Baik');

  const terlaluPanjang = name.length > 60;
  const jumlahInvalid = !Number.isFinite(Number(quantity)) || Number(quantity) < 1;
  const tidakValid = name.trim() === '' || terlaluPanjang || jumlahInvalid;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (tidakValid) return;

    onAddItem({
      id: Date.now(),
      name: name.trim(),
      category,
      quantity: Number(quantity),
      condition,
    });

    setName('');
    setCategory('Elektronik');
    setQuantity(1);
    setCondition('Baik');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="baris">
        <input
          className="input"
          type="text"
          placeholder="Nama barang pribadi (maks. 60 karakter)..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <select
          className="select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <input
          className="input-qty"
          type="number"
          min={1}
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <select
          className="select"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
        >
          <option value="Baik">Baik</option>
          <option value="Perlu Perbaikan">Perlu Perbaikan</option>
        </select>
        <button className="tombol" type="submit" disabled={tidakValid}>
          Tambah
        </button>
      </div>
      {terlaluPanjang && (
        <p className="galat">Nama barang maksimal 60 karakter ({name.length}/60).</p>
      )}
    </form>
  );
}

export default ItemForm;
