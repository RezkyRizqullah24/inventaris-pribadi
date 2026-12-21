// src/components/ItemList.jsx
import { useState } from 'react';

const FILTERS = ['Semua', 'Elektronik', 'Perabot', 'Dokumen', 'Lainnya'];

function ItemList({ items, onUpdateQty, onToggleCondition, onDeleteItem }) {
  const [filterCategory, setFilterCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = items.filter((item) => {
    const matchesCategory =
      filterCategory === 'Semua' || item.category === filterCategory;
    const matchesQuery =
      normalizedQuery === '' ||
      item.name.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  return (
    <div>
      <div className="baris" style={{ marginBottom: '12px' }}>
        <input
          className="input"
          type="text"
          placeholder="Cari nama barang..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="baris">
        {FILTERS.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`tombol tombol-filter ${filterCategory === cat ? 'aktif' : ''}`}
            onClick={() => setFilterCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredItems.length === 0 ? (
        <p className="kosong">Tidak ada barang pada kategori atau pencarian ini.</p>
      ) : (
        <ul className="daftar-item">
          {filteredItems.map((item) => (
            <li key={item.id} className="item-baris">
              <div className="item-info">
                <span className="item-nama">{item.name}</span>
                <span className="item-meta">
                  {item.category} &bull; {item.quantity} unit
                </span>
              </div>

              <span
                className={`badge ${
                  item.condition === 'Baik' ? 'badge-Baik' : 'badge-Rusak'
                }`}
              >
                {item.condition}
              </span>

              <div className="baris">
                <button
                  type="button"
                  className="tombol tombol-kecil"
                  onClick={() => onUpdateQty(item.id, -1)}
                  disabled={item.quantity <= 1}
                >
                  -
                </button>
                <button
                  type="button"
                  className="tombol tombol-kecil"
                  onClick={() => onUpdateQty(item.id, 1)}
                >
                  +
                </button>
                <button
                  type="button"
                  className="tombol tombol-kecil"
                  onClick={() => onToggleCondition(item.id)}
                >
                  Ubah Kondisi
                </button>
                <button
                  type="button"
                  className="tombol tombol-hapus"
                  onClick={() => onDeleteItem(item.id)}
                >
                  Hapus
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ItemList;
