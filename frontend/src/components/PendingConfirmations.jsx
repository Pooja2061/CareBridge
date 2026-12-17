import React from 'react';

export default function PendingConfirmations({ bookings, onAction, onViewAll }) {
  const pending = bookings.filter((b) => b.visit_mode === 'clinic' && b.status === 'pending');

  return (
    <div className="bg-white rounded-xl border border-[#EAE5DC] p-6 mb-8">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-serif font-bold text-[#112A22]">Pending confirmations</h3>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#FDF3DC] text-[#A87918] font-medium">
            {pending.length} pending
          </span>
        </div>
        <button onClick={onViewAll} className="text-xs font-medium text-[#C59530] hover:underline">
          View all bookings
        </button>
      </div>

      {pending.length === 0 ? (
        <p className="text-sm text-[#6B726E] py-4">No pending clinic-visit requests.</p>
      ) : (
        <div className="divide-y divide-[#F0ECE4]">
          {pending.map((b) => (
            <div key={b.booking_id} className="py-4 flex flex-wrap justify-between items-center gap-4">
              <div>
                <p className="font-semibold text-sm">{b.patient_name}</p>
                <p className="text-xs text-[#6B726E]">{b.contact_number || b.patient_email}</p>
              </div>
              <div>
                <p className="font-medium text-sm">{b.dietitian_name}</p>
                <p className="text-xs text-[#6B726E]">{b.specialization}</p>
              </div>
              <div className="text-sm">
                <span className="font-medium">{new Date(b.booking_date).toLocaleDateString()}</span>
                <span className="ml-2 text-[11px] px-2 py-0.5 bg-[#F4F1EA] rounded">Clinic visit</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => onAction(b.booking_id, 'cancelled')}
                  className="px-3.5 py-1.5 text-xs font-medium border border-[#D4B5A9] text-[#A44A3F] rounded-lg hover:bg-red-50"
                >
                  Decline
                </button>
                <button
                  onClick={() => onAction(b.booking_id, 'confirmed')}
                  className="px-3.5 py-1.5 text-xs font-medium bg-[#1D4E3E] text-white rounded-lg hover:bg-[#112A22]"
                >
                  Confirm
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}