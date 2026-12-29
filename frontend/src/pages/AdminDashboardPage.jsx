import React, { useState, useEffect, useCallback } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import StatCards from '../components/StatCards';
import PendingConfirmations from '../components/PendingConfirmations';
import WalkInPatientForm from '../components/WalkInPatientForm';
import BookingsTable from '../components/BookingsTable';
import PaymentsTable from '../components/PaymentsTable';
import PackagesSection from '../components/PackagesSection';
import {
  fetchAdminDashboardData,
  updateBookingStatusApi,
  createWalkInApi,
  savePackageApi,
  archivePackageApi,
  deletePackageApi,
} from '../services/adminApi';

export default function AdminDashboardPage({ token, user, onLogout }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState({
    total_bookings: 0,
    paid_confirmed: 0,
    awaiting_confirmation: 0,
    walk_in_count: 0,
  });
  const [bookings, setBookings] = useState([]);
  const [payments, setPayments] = useState([]);
  const [packages, setPackages] = useState([]);
  const [dietitians, setDietitians] = useState([]);
  const [walkIns, setWalkIns] = useState([]);
  const [feedback, setFeedback] = useState({ type: '', msg: '' });

  const showNotice = (msg, type = 'success') => {
    setFeedback({ msg: msg || 'Action completed', type });
    setTimeout(() => setFeedback({ msg: '', type: '' }), 4000);
  };

  const loadData = useCallback(async () => {
    try {
      const result = await fetchAdminDashboardData(token);
      if (result.unauthorized) {
        onLogout();
        return;
      }
      setStats(result.stats);
      setBookings(result.bookings);
      setPayments(result.payments);
      setPackages(result.packages);
      setDietitians(result.dietitians);
      setWalkIns(result.walkIns);
    } catch (err) {
      console.error('Failed to load admin dashboard:', err);
      showNotice('Failed to load admin dashboard data.', 'error');
    }
  }, [token, onLogout]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleBookingAction = async (bookingId, status) => {
    const { ok, data } = await updateBookingStatusApi(token, bookingId, status);
    showNotice(data.message, ok ? 'success' : 'error');
    if (ok) loadData();
  };

  const handleWalkInSubmit = async (formData) => {
    const { ok, data } = await createWalkInApi(token, formData);
    showNotice(data.message, ok ? 'success' : 'error');
    if (ok) {
      loadData();
      return true;
    }
    return false;
  };

  const handleSavePackage = async (formData, editingId) => {
    const { ok, data } = await savePackageApi(token, formData, editingId);
    showNotice(data.message, ok ? 'success' : 'error');
    if (ok) {
      loadData();
      return true;
    }
    return false;
  };

  const handleArchivePackage = async (packageId) => {
    const { ok, data } = await archivePackageApi(token, packageId);
    showNotice(data.message, ok ? 'success' : 'error');
    if (ok) loadData();
  };

  const handleDeletePackage = async (packageId) => {
    if (!window.confirm('Are you sure you want to delete this package?')) return;
    const { ok, data } = await deletePackageApi(token, packageId);
    showNotice(data.message, ok ? 'success' : 'error');
    if (ok) loadData();
  };

  return (
    <div className="min-h-screen flex bg-[#FBF8F3] text-[#1F2D27] font-sans">
      <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} user={user} onLogout={onLogout} />

      <main className="flex-1 p-8 overflow-y-auto">
        {feedback.msg && (
          <div
            className={`mb-6 p-3.5 rounded-lg text-sm font-medium border ${
              feedback.type === 'error'
                ? 'bg-red-50 border-red-200 text-red-700'
                : 'bg-green-50 border-green-200 text-green-800'
            }`}
          >
            {feedback.msg}
          </div>
        )}

        <div className="flex justify-between items-center mb-8">
          <div>
            <p className="text-xs text-[#6B726E]">{new Date().toDateString()}</p>
            <h2 className="text-3xl font-serif font-bold text-[#112A22]">Admin panel</h2>
          </div>
          <button
            onClick={() => setActiveTab('walkins')}
            className="px-4 py-2.5 bg-[#D9A73E] hover:bg-[#C59530] text-[#112A22] font-semibold text-sm rounded-lg"
          >
            + Add walk-in patient
          </button>
        </div>

        {activeTab === 'dashboard' && (
          <>
            <StatCards stats={stats} />
            <PendingConfirmations
              bookings={bookings}
              onAction={handleBookingAction}
              onViewAll={() => setActiveTab('bookings')}
            />
          </>
        )}

        {(activeTab === 'dashboard' || activeTab === 'walkins') && (
          <WalkInPatientForm
            dietitians={dietitians}
            walkIns={walkIns}
            showList={activeTab === 'walkins'}
            onSubmitWalkIn={handleWalkInSubmit}
          />
        )}

        {(activeTab === 'dashboard' || activeTab === 'bookings') && (
          <BookingsTable bookings={bookings} />
        )}

        {activeTab === 'payments' && <PaymentsTable payments={payments} />}

        {(activeTab === 'dashboard' || activeTab === 'packages') && (
          <PackagesSection
            packages={packages}
            dietitians={dietitians}
            onSavePackage={handleSavePackage}
            onArchivePackage={handleArchivePackage}
            onDeletePackage={handleDeletePackage}
          />
        )}
      </main>
    </div>
  );
}