import React, { useState } from 'react';

export default function BookingsTable({ bookings }) {
  const [filter, setFilter] = useState('all');

  const filtered = bookings.filter((b) => {
    if (filter === 'counselling') return b.booking_type === 'counselling';
    if (filter === 'package') return b.booking_type === 'package';
    return true;
  });

  return (
    <div className="bg-white rounded-xl border border-[#EAE5DC] p-6 mb-8 overflow-x-auto">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-serif font-bold text-[#112A22]">Recent bookings</h3>
        <div className="flex gap-3 text-xs">
          {['all', 'counselling', 'package'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`capitalize pb-1 ${
                filter === tab
                  ? 'font-bold text-[#112A22] border-b-2 border-[#112A22]'
                  : 'text-[#8A948F]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <table className="w-full text-left text-sm">
        <thead className="border-b border-[#EAE5DC] text-xs uppercase text-[#8A948F]">
          <tr>
            <th className="py-2">Patient</th>
            <th className="py-2">Dietitian</th>
            <th className="py-2">Type</th>
            <th className="py-2">Mode</th>
            <th className="py-2">Amount</th>
            <th className="py-2">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0ECE4]">
          {filtered.map((b) => (
            <tr key={b.booking_id}>
              <td className="py-3 font-medium">{b.patient_name}</td>
              <td className="py-3">{b.dietitian_name}</td>
              <td className="py-3 capitalize">{b.booking_type}</td>
              <td className="py-3 capitalize">{b.visit_mode}</td>
              <td className="py-3">{b.amount ? `Rs ${Number(b.amount).toLocaleString()}` : '—'}</td>
              <td className="py-3">
                <span
                  className={`text-xs px-2.5 py-0.5 rounded-full font-medium capitalize ${
                    b.status === 'confirmed' || b.status === 'paid'
                      ? 'bg-green-50 text-green-700'
                      : b.status === 'cancelled'
                      ? 'bg-red-50 text-red-700'
                      : 'bg-[#FDF3DC] text-[#A87918]'
                  }`}
                >
                  {b.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}