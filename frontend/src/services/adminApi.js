const API_URL = 'http://localhost:5001/api';

const getHeaders = (token) => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${token}`,
});

const safeJson = async (res) => {
  try {
    return await res.json();
  } catch {
    return {};
  }
};

export const loginApi = async (email, password) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  return { ok: res.ok, status: res.status, data: await safeJson(res) };
};

export const fetchAdminDashboardData = async (token) => {
  const headers = getHeaders(token);
  const [statsRes, bookingsRes, paymentsRes, pkgsRes, dietRes, walkInRes] = await Promise.all([
    fetch(`${API_URL}/admin/dashboard-stats`, { headers }),
    fetch(`${API_URL}/admin/bookings`, { headers }),
    fetch(`${API_URL}/admin/payments`, { headers }),
    fetch(`${API_URL}/admin/packages`, { headers }),
    fetch(`${API_URL}/admin/dietitians`, { headers }),
    fetch(`${API_URL}/admin/walk-ins`, { headers }),
  ]);

  if (
    [statsRes, bookingsRes, paymentsRes, pkgsRes, dietRes, walkInRes].some(
      (r) => r.status === 401 || r.status === 403
    )
  ) {
    return { unauthorized: true };
  }

  const [stats, bookings, payments, packages, dietitians, walkIns] = await Promise.all([
    safeJson(statsRes),
    safeJson(bookingsRes),
    safeJson(paymentsRes),
    safeJson(pkgsRes),
    safeJson(dietRes),
    safeJson(walkInRes),
  ]);

  return {
    unauthorized: false,
    stats: stats || { total_bookings: 0, paid_confirmed: 0, awaiting_confirmation: 0, walk_in_count: 0 },
    bookings: Array.isArray(bookings) ? bookings : [],
    payments: Array.isArray(payments) ? payments : [],
    packages: Array.isArray(packages) ? packages : [],
    dietitians: Array.isArray(dietitians) ? dietitians : [],
    walkIns: Array.isArray(walkIns) ? walkIns : [],
  };
};

export const updateBookingStatusApi = async (token, bookingId, status) => {
  const res = await fetch(`${API_URL}/admin/bookings/${bookingId}/status`, {
    method: 'PATCH',
    headers: getHeaders(token),
    body: JSON.stringify({ status }),
  });
  return { ok: res.ok, data: await safeJson(res) };
};

export const createWalkInApi = async (token, payload) => {
  const res = await fetch(`${API_URL}/admin/walk-ins`, {
    method: 'POST',
    headers: getHeaders(token),
    body: JSON.stringify(payload),
  });
  return { ok: res.ok, data: await safeJson(res) };
};

export const savePackageApi = async (token, payload, editingId = null) => {
  const url = editingId ? `${API_URL}/admin/packages/${editingId}` : `${API_URL}/admin/packages`;
  const method = editingId ? 'PUT' : 'POST';
  const res = await fetch(url, {
    method,
    headers: getHeaders(token),
    body: JSON.stringify(payload),
  });
  return { ok: res.ok, data: await safeJson(res) };
};

export const archivePackageApi = async (token, packageId) => {
  const res = await fetch(`${API_URL}/admin/packages/${packageId}/archive`, {
    method: 'PATCH',
    headers: getHeaders(token),
  });
  return { ok: res.ok, data: await safeJson(res) };
};

export const deletePackageApi = async (token, packageId) => {
  const res = await fetch(`${API_URL}/admin/packages/${packageId}`, {
    method: 'DELETE',
    headers: getHeaders(token),
  });
  return { ok: res.ok, data: await safeJson(res) };
};