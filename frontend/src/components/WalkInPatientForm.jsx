import React, { useState } from 'react';

const NEPAL_DISTRICTS = [
  'Morang', 'Sunsari', 'Jhapa', 'Kathmandu', 'Lalitpur', 'Bhaktapur',
  'Kaski', 'Chitwan', 'Rupandehi', 'Banke', 'Surkhet', 'Kailali',
];

const INITIAL_FORM = {
  name: '',
  contact_number: '',
  email: '',
  district: '',
  dietitian_id: '',
  package_type: 'counselling',
  mode: 'clinic',
  password: '',
  payment_received: false,
};

export default function WalkInPatientForm({ dietitians, walkIns, showList, onSubmitWalkIn }) {
  const [form, setForm] = useState(INITIAL_FORM);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await onSubmitWalkIn(form);
    if (success) setForm(INITIAL_FORM);
  };

  return (
    <div className="bg-white rounded-xl border border-[#EAE5DC] p-6 mb-8">
      <h3 className="text-lg font-serif font-bold text-[#112A22]">Add walk-in patient</h3>
      <p className="text-xs text-[#6B726E] mt-1 mb-5">
        Manually record a walk-in patient and assign a dietitian.
      </p>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1">Full name</label>
          <input
            type="text"
            required
            placeholder="Sunita Shrestha"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-3.5 py-2 rounded-lg border border-[#DCD6CC] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Contact number</label>
          <input
            type="text"
            placeholder="+977 98XXXXXXXX"
            value={form.contact_number}
            onChange={(e) => setForm({ ...form, contact_number: e.target.value })}
            className="w-full px-3.5 py-2 rounded-lg border border-[#DCD6CC] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Email address</label>
          <input
            type="email"
            required
            placeholder="sunita@email.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-3.5 py-2 rounded-lg border border-[#DCD6CC] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">District</label>
          <select
            value={form.district}
            onChange={(e) => setForm({ ...form, district: e.target.value })}
            className="w-full px-3.5 py-2 rounded-lg border border-[#DCD6CC] text-sm bg-white"
          >
            <option value="">Select district...</option>
            {NEPAL_DISTRICTS.map((dist) => (
              <option key={dist} value={dist}>{dist}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Assign to dietitian</label>
          <select
            required
            value={form.dietitian_id}
            onChange={(e) => setForm({ ...form, dietitian_id: e.target.value })}
            className="w-full px-3.5 py-2 rounded-lg border border-[#DCD6CC] text-sm bg-white"
          >
            <option value="">Select dietitian...</option>
            {dietitians.map((d) => (
              <option key={d.dietitian_id} value={d.dietitian_id}>
                {d.name} ({d.specialization})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Package / Counselling type</label>
          <select
            value={form.package_type}
            onChange={(e) => setForm({ ...form, package_type: e.target.value })}
            className="w-full px-3.5 py-2 rounded-lg border border-[#DCD6CC] text-sm bg-white"
          >
            <option value="counselling">Counselling</option>
            <option value="package">Package</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Mode</label>
          <select
            value={form.mode}
            onChange={(e) => setForm({ ...form, mode: e.target.value })}
            className="w-full px-3.5 py-2 rounded-lg border border-[#DCD6CC] text-sm bg-white"
          >
            <option value="clinic">Clinic visit</option>
            <option value="online">Online</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Set login password</label>
          <input
            type="password"
            required
            minLength={6}
            placeholder="Min. 6 characters"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full px-3.5 py-2 rounded-lg border border-[#DCD6CC] text-sm"
          />
        </div>
        <div className="md:col-span-2 flex items-center justify-between pt-2">
          <label className="flex items-center gap-2 text-xs text-[#1F2D27]">
            <input
              type="checkbox"
              checked={form.payment_received}
              onChange={(e) => setForm({ ...form, payment_received: e.target.checked })}
            />
            Payment received in-clinic
          </label>
          <button
            type="submit"
            className="px-5 py-2.5 bg-[#D9A73E] hover:bg-[#C59530] text-[#112A22] font-semibold text-sm rounded-lg"
          >
            Create account
          </button>
        </div>
      </form>

      {showList && (
        <div className="mt-8 overflow-x-auto">
          <h4 className="font-semibold text-sm mb-3">Walk-in Patients List</h4>
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#EAE5DC] text-xs uppercase text-[#8A948F]">
              <tr>
                <th className="py-2">Patient</th>
                <th className="py-2">Contact / District</th>
                <th className="py-2">Dietitian</th>
                <th className="py-2">Type / Mode</th>
                <th className="py-2">Paid</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0ECE4]">
              {walkIns.map((w) => (
                <tr key={w.walk_in_id}>
                  <td className="py-3 font-medium">
                    {w.patient_name || 'N/A'}
                    <div className="text-xs text-[#6B726E]">{w.patient_email}</div>
                  </td>
                  <td className="py-3 text-xs text-[#6B726E]">
                    {w.contact_number || '—'} {w.district ? `• ${w.district}` : ''}
                  </td>
                  <td className="py-3">{w.dietitian_name}</td>
                  <td className="py-3 capitalize text-xs">
                    {w.package_type || '—'} ({w.mode || '—'})
                  </td>
                  <td className="py-3 text-xs">{w.payment_received ? 'Yes' : 'No'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}