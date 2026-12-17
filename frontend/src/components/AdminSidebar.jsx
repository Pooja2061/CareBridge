import React from 'react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'bookings', label: 'Bookings' },
  { id: 'packages', label: 'Packages' },
  { id: 'payments', label: 'Payments' },
  { id: 'walkins', label: 'Walk-in Patients' },
];

export default function AdminSidebar({ activeTab, setActiveTab, user, onLogout }) {
  return (
    <aside className="w-64 bg-[#112A22] text-white flex flex-col justify-between min-h-screen shrink-0">
      <div>
        <div className="p-6">
          <h1 className="text-2xl font-serif font-bold text-[#D9A73E]">CareBridge.</h1>
          <p className="text-[11px] tracking-widest uppercase text-[#9AB0A7] mt-1">Admin Panel</p>
        </div>
        <nav className="mt-2 px-3 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition ${
                activeTab === item.id
                  ? 'bg-[#1D3E33] text-[#D9A73E]'
                  : 'text-[#C5D4CE] hover:bg-[#19352B] hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="p-5 border-t border-[#1D3E33]">
        <p className="text-[10px] tracking-wider uppercase text-[#8DA39A]">Logged in as</p>
        <p className="text-sm font-semibold mt-0.5">{user?.name || 'Pooja Admin'}</p>
        <p className="text-xs text-[#9AB0A7]">Clinic Administrator</p>
        <button onClick={onLogout} className="mt-3 text-xs text-[#D9A73E] hover:underline">
          Log out
        </button>
      </div>
    </aside>
  );
}