const API_URL = 'http://localhost:5001/api';

const getHeaders = (token) => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${token}`,
});

export const loginApi = async (email, password) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  return { ok: res.ok, status: res.status, data: await res.json() };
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

  if (statsRes.status === 401 || statsRes.status === 403) {
    return { unauthorized: true };
  }

  return {
    unauthorized: false,
    stats: await statsRes.json(),
    bookings: await bookingsRes.json(),
    payments: await paymentsRes.json(),
    packages: await pkgsRes.json(),
    dietitians: await dietRes.json(),
    walkIns: await walkInRes.json(),
  };
};

export const updateBookingStatusApi = async (token, bookingId, status) => {
  const res = await fetch(`${API_URL}/admin/bookings/${bookingId}/status`, {
    method: 'PATCH',
    headers: getHeaders(token),
    body: JSON.stringify({ status }),
  });
  return { ok: res.ok, data: await res.json() };
};

export const createWalkInApi = async (token, payload) => {
  const res = await fetch(`${API_URL}/admin/walk-ins`, {
    method: 'POST',
    headers: getHeaders(token),
    body: JSON.stringify(payload),
  });
  return { ok: res.ok, data: await res.json() };
};

export const savePackageApi = async (token, payload, editingId = null) => {
  const url = editingId ? `${API_URL}/admin/packages/${editingId}` : `${API_URL}/admin/packages`;
  const method = editingId ? 'PUT' : 'POST';
  const res = await fetch(url, {
    method,
    headers: getHeaders(token),
    body: JSON.stringify(payload),
  });
  return { ok: res.ok, data: await res.json() };
};

export const deletePackageApi = async (token, packageId) => {
  const res = await fetch(`${API_URL}/admin/packages/${packageId}`, {
    method: 'DELETE',
    headers: getHeaders(token),
  });
  return { ok: res.ok, data: await res.json() };
};