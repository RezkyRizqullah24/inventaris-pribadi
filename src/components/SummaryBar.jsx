// src/components/SummaryBar.jsx
function SummaryBar({ items }) {
  const totalJenis = items.length;
  const totalUnit = items.reduce((sum, item) => sum + item.quantity, 0);
  const perluPerbaikan = items.filter((item) => item.condition !== 'Baik').length;

  return (
    <section className="ringkasan">
      <div className="kpi">
        <p className="kpi-label">Jenis Barang</p>
        <p className="kpi-nilai">{totalJenis}</p>
      </div>
      <div className="kpi">
        <p className="kpi-label">Total Unit</p>
        <p className="kpi-nilai">{totalUnit}</p>
      </div>
      <div className="kpi">
        <p className="kpi-label">Perlu Perbaikan</p>
        <p className="kpi-nilai" style={{ color: perluPerbaikan > 0 ? '#DC2626' : '#166534' }}>
          {perluPerbaikan}
        </p>
      </div>
    </section>
  );
}

export default SummaryBar;
