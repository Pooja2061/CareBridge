import React, { useState } from 'react';

const EMPTY_PKG = { dietitian_id: '', package_name: '', duration: '1', price: '' };

export default function PackagesSection({ packages, dietitians, onSavePackage, onDeletePackage }) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_PKG);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onSavePackage(form, editingId);
    if (ok) {
      setShowForm(false);
      setEditingId(null);
      setForm(EMPTY_PKG);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-[#EAE5DC] p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-serif font-bold text-[#112A22]">Packages</h3>
        <button
          onClick={() => {
            setEditingId(null);
            setForm(EMPTY_PKG);
            setShowForm(!showForm);
          }}
          className="text-xs font-semibold text-[#C59530] hover:underline"
        >
          {showForm ? 'Close form' : '+ Add package'}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-6 p-4 rounded-lg bg-[#FBF8F3] border border-[#EAE5DC] grid grid-cols-1 md:grid-cols-4 gap-3"
        >
          <select
            required
            value={form.dietitian_id}
            onChange={(e) => setForm({ ...form, dietitian_id: e.target.value })}
            className="px-3 py-2 rounded-lg border border-[#DCD6CC] text-sm bg-white"
          >
            <option value="">Dietitian...</option>
            {dietitians.map((d) => (
              <option key={d.dietitian_id} value={d.dietitian_id}>{d.name}</option>
            ))}
          </select>
          <input
            type="text"
            required
            placeholder="Package name"
            value={form.package_name}
            onChange={(e) => setForm({ ...form, package_name: e.target.value })}
            className="px-3 py-2 rounded-lg border border-[#DCD6CC] text-sm"
          />
          <input
            type="number"
            min="1"
            required
            placeholder="Duration (months)"
            value={form.duration}
            onChange={(e) => setForm({ ...form, duration: e.target.value })}
            className="px-3 py-2 rounded-lg border border-[#DCD6CC] text-sm"
          />
          <input
            type="number"
            min="1"
            step="0.01"
            required
            placeholder="Price (NPR)"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="px-3 py-2 rounded-lg border border-[#DCD6CC] text-sm"
          />
          <div className="md:col-span-4">
            <button type="submit" className="px-4 py-2 bg-[#112A22] text-white text-xs font-semibold rounded-lg">
              {editingId ? 'Update Package' : 'Save Package'}
            </button>
          </div>
        </form>
      )}

      {packages.length === 0 ? (
        <p className="text-sm text-[#6B726E]">No packages created yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {packages.map((pkg) => (
            <div key={pkg.package_id} className="p-4 rounded-xl border border-[#EAE5DC] bg-[#FBF8F3]/40">
              <p className="text-xs font-medium text-[#6B726E]">{pkg.dietitian_name}</p>
              <h4 className="font-semibold text-[#112A22] mt-1">{pkg.package_name}</h4>
              <p className="text-xs text-[#8A948F]">
                {pkg.duration} {Number(pkg.duration) === 1 ? 'Month' : 'Months'}
              </p>
              <p className="text-xl font-bold text-[#112A22] mt-3">
                <span className="text-xs font-normal text-[#6B726E] mr-1">NPR</span>
                {Number(pkg.price).toLocaleString()}
              </p>
              <div className="mt-3 flex gap-3 text-xs">
                <button
                  onClick={() => {
                    setEditingId(pkg.package_id);
                    setForm({
                      dietitian_id: pkg.dietitian_id,
                      package_name: pkg.package_name,
                      duration: pkg.duration,
                      price: pkg.price,
                    });
                    setShowForm(true);
                  }}
                  className="text-[#112A22] underline"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDeletePackage(pkg.package_id)}
                  className="text-red-600 underline"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}