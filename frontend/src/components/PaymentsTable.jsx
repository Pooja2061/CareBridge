import React from 'react';

export default function PaymentsTable({ payments }) {
  return (
    <div className="bg-white rounded-xl border border-[#EAE5DC] p-6 mb-8 overflow-x-auto">
      <h3 className="text-lg font-serif font-bold text-[#112A22] mb-4">Payment Records</h3>
      <table className="w-full text-left text-sm">
        <thead className="border-b border-[#EAE5DC] text-xs uppercase text-[#8A948F]">
          <tr>
            <th className="py-2">ID</th>
            <th className="py-2">Patient</th>
            <th className="py-2">Dietitian</th>
            <th className="py-2">Amount</th>
            <th className="py-2">Status</th>
            <th className="py-2">Date</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0ECE4]">
          {payments.map((p) => (
            <tr key={p.payment_id}>
              <td className="py-3">#{p.payment_id}</td>
              <td className="py-3 font-medium">{p.patient_name}</td>
              <td className="py-3">{p.dietitian_name}</td>
              <td className="py-3 font-medium">Rs {Number(p.amount).toLocaleString()}</td>
              <td className="py-3 capitalize">{p.payment_status}</td>
              <td className="py-3 text-[#6B726E]">
                {p.payment_date ? new Date(p.payment_date).toLocaleDateString() : 'Pending'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}