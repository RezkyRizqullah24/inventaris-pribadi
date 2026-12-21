# Product Requirements Document (PRD) — Inventaris Pribadi

## 1. Tujuan Produk
Membangun aplikasi manajemen inventaris barang pribadi berbasis React + Vite untuk mencatat daftar barang, memantau jumlah dan kondisi barang, melakukan pencarian serta filter kategori, dan menyimpan data secara otomatis di browser (`localStorage`).

## 2. Pembagian Modul Fitur (Iteratif)

### Iterasi 1: `src/components/ItemForm.jsx` (Fondasi Form Tambah Barang)
- Input teks nama barang (`name`), wajib diisi, maksimal 60 karakter.
- Dropdown kategori (`category`): `"Elektronik"`, `"Perabot"`, `"Dokumen"`, atau `"Lainnya"`.
- Input angka jumlah (`quantity`), minimal `1`.
- Dropdown kondisi (`condition`): `"Baik"` atau `"Perlu Perbaikan"`.
- Tombol submit nonaktif (`disabled`) jika nama kosong, lebih dari 60 karakter, atau jumlah < 1.

### Iterasi 2: `src/components/ItemList.jsx` (Daftar, Filter, & Aksi CRUD)
- Menerima props: `items`, `onUpdateQty`, `onToggleCondition`, dan `onDeleteItem`.
- Menyediakan tombol filter kategori: `"Semua"`, `"Elektronik"`, `"Perabot"`, `"Dokumen"`, `"Lainnya"`.
- Menyediakan fitur kontrol jumlah (`-` / `+`), tombol ubah kondisi (`Baik` <-> `Perlu Perbaikan`), dan tombol hapus.

### Iterasi 3: `src/components/SummaryBar.jsx` & Pencarian Barang
- Menampilkan ringkasan KPI: Total Jenis Barang, Total Unit, dan Jumlah Barang Perlu Perbaikan.
- Menyediakan input pencarian (`searchQuery`) berdasarkan nama barang secara real-time (case-insensitive).

## 3. Kontrak Struktur Data (WAJIB DIPATUHI AI & PENGEMBANG)
State array `items` di `src/App.jsx` menyimpan objek dengan kunci persis berikut:
```json
{
  "id": 1734790000000,
  "name": "Laptop Asus Vivobook",
  "category": "Elektronik",
  "quantity": 1,
  "condition": "Baik"
}
```

## 4. Kriteria Penerimaan (Acceptance Criteria)
1. Pembaruan state array wajib immutable (`[...items, newItem]`, `.map()`, `.filter()`).
2. Data `items` tersimpan otomatis di `localStorage` dengan kunci `"inventaris-pribadi-items"`.
3. Proyek lolos `npm run build` tanpa error maupun warning.
