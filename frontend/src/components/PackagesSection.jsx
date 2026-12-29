import React, { useState } from 'react';

const PACKAGE_PRESETS = [
  {
    package_name: 'A thoughtful start',
    duration: '1',
    price: '4500',
    description:
      'A complete assessment, one personalised plan, and the structure to begin with confidence.',
  },
  {
    package_name: 'Build your foundation',
    duration: '3',
    price: '11000',
    description:
      'Regular sessions, practical revisions, and between-session support for lasting early progress.',
  },
  {
    package_name: 'Create steady change',
    duration: '6',
    price: '19500',
    description:
      'Ongoing guidance for condition management, deeper habits, and goals that need more time.',
  },
  {
    package_name: 'Long-term care',
    duration: '12',
    price: '34000',
    description:
      'A full year of seasonal updates, regular check-ins, and priority appointment access.',
  },
];

const EMPTY_PKG = {
  dietitian_id: '',
  package_name: '',
  description: '',
  duration: '',
  price: '',
};

export default function PackagesSection({
  packages,
  dietitians,
  onSavePackage,
  onArchivePackage,
  onDeletePackage,
}) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_PKG);

  const handlePackageSelect = (selectedName) => {
    const preset = PACKAGE_PRESETS.find((p) => p.package_name === selectedName);
    if (preset) {
      setForm((prev) => ({
        ...prev,
        package_name: preset.package_name,
        duration: preset.duration,
        price: preset.price,
        description: preset.description,
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        package_name: selectedName,
      }));
    }
  };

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
          <div>
            <label className="block text-[11px] font-medium text-[#6B726E] mb-1">Dietitian</label>
            <select
              required
              value={form.dietitian_id}
              onChange={(e) => setForm({ ...form, dietitian_id: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-[#DCD6CC] text-sm bg-white"
            >
              <option value="">Select dietitian...</option>
              {dietitians.map((d) => (
                <option key={d.dietitian_id} value={d.dietitian_id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[#6B726E] mb-1">Package</label>
            <select
              required
              value={form.package_name}
              onChange={(e) => handlePackageSelect(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#DCD6CC] text-sm bg-white"
            >
              <option value="">Select package...</option>
              {PACKAGE_PRESETS.map((p) => (
                <option key={p.package_name} value={p.package_name}>
                  {p.package_name} ({Number(p.duration) === 12 ? '1 Year' : `${p.duration}M`})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[#6B726E] mb-1">
              Duration (months)
            </label>
            <input
              type="number"
              min="1"
              required
              placeholder="e.g. 1, 3, 6, 12"
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-[#DCD6CC] text-sm bg-white"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[#6B726E] mb-1">Price (NPR)</label>
            <input
              type="number"
              min="1"
              step="0.01"
              required
              placeholder="e.g. 4500"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-[#DCD6CC] text-sm bg-white"
            />
          </div>

          <div className="md:col-span-4">
            <label className="block text-[11px] font-medium text-[#6B726E] mb-1">Description</label>
            <input
              type="text"
              placeholder="Package description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-[#DCD6CC] text-sm bg-white"
            />
          </div>

          <div className="md:col-span-4">
            <button
              type="submit"
              className="px-4 py-2 bg-[#112A22] text-white text-xs font-semibold rounded-lg"
            >
              {editingId ? 'Update Package' : 'Save Package'}
            </button>
          </div>
        </form>
      )}

      {packages.length === 0 ? (
        <p className="text-sm text-[#6B726E]">No packages created yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {packages.map((pkg) => {
            const isArchived = Number(pkg.is_active) === 0;
            return (
              <div
                key={pkg.package_id}
                className={`p-4 rounded-xl border border-[#EAE5DC] ${
                  isArchived ? 'bg-gray-100/80 opacity-75' : 'bg-[#FBF8F3]/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-medium text-[#6B726E]">{pkg.dietitian_name}</p>
                  {isArchived && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                      Archived
                    </span>
                  )}
                </div>
                <h4 className="font-semibold text-[#112A22] mt-1">{pkg.package_name}</h4>
                <p className="text-xs text-[#8A948F]">
                  {Number(pkg.duration) === 12
                    ? '1 Year'
                    : `${pkg.duration} ${Number(pkg.duration) === 1 ? 'Month' : 'Months'}`}
                </p>
                <p className="text-xl font-bold text-[#112A22] mt-3">
                  <span className="text-xs font-normal text-[#6B726E] mr-1">NPR</span>
                  {Number(pkg.price).toLocaleString()}
                </p>
                {pkg.description && (
                  <p className="text-xs text-[#6B726E] mt-2 line-clamp-2">{pkg.description}</p>
                )}
                <div className="mt-3 flex gap-3 text-xs">
                  <button
                    onClick={() => {
                      setEditingId(pkg.package_id);
                      setForm({
                        dietitian_id: pkg.dietitian_id,
                        package_name: pkg.package_name,
                        description: pkg.description || '',
                        duration: pkg.duration,
                        price: pkg.price,
                      });
                      setShowForm(true);
                    }}
                    className="text-[#112A22] underline"
                  >
                    Edit
                  </button>
                  {onArchivePackage && (
                    <button
                      onClick={() => onArchivePackage(pkg.package_id)}
                      className="text-amber-700 underline"
                    >
                      {isArchived ? 'Restore' : 'Archive'}
                    </button>
                  )}
                  <button
                    onClick={() => onDeletePackage(pkg.package_id)}
                    className="text-red-600 underline"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}