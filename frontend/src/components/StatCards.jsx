import React from 'react';

export default function StatCards({ stats }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
      <div className="bg-white p-5 rounded-xl border border-[#EAE5DC]">
        <p className="text-xs text-[#6B726E]">Total bookings</p>
        <p className="text-4xl font-bold text-[#112A22] mt-2">{stats.total_bookings}</p>
        <p className="text-[11px] text-[#8A948F] mt-1">All recorded sessions</p>
      </div>
      <div className="bg-white p-5 rounded-xl border border-[#EAE5DC]">
        <p className="text-xs text-[#6B726E]">Paid & confirmed</p>
        <p className="text-4xl font-bold text-[#112A22] mt-2">{stats.paid_confirmed}</p>
        <p className="text-[11px] text-[#8A948F] mt-1">Confirmed bookings</p>
      </div>
      <div className="bg-white p-5 rounded-xl border border-[#EAE5DC]">
        <p className="text-xs text-[#6B726E]">Clinic-visit awaiting</p>
        <p className="text-4xl font-bold text-[#112A22] mt-2">{stats.awaiting_confirmation}</p>
        <p className="text-[11px] text-[#8A948F] mt-1">Action required</p>
      </div>
      <div className="bg-white p-5 rounded-xl border border-[#EAE5DC]">
        <p className="text-xs text-[#6B726E]">Walk-in patients</p>
        <p className="text-4xl font-bold text-[#112A22] mt-2">{stats.walk_in_count}</p>
        <p className="text-[11px] text-[#8A948F] mt-1">Assigned to dietitians</p>
      </div>
    </div>
  );
}