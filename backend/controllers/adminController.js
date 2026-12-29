const bcrypt = require('bcryptjs');
const db = require('../config/db');

const getDashboardStats = async (req, res) => {
  try {
    const [[{ total_bookings }]] = await db.query('SELECT COUNT(*) AS total_bookings FROM bookings');
    const [[{ paid_confirmed }]] = await db.query(
      "SELECT COUNT(*) AS paid_confirmed FROM bookings WHERE status IN ('confirmed', 'paid')"
    );
    const [[{ awaiting_confirmation }]] = await db.query(
      "SELECT COUNT(*) AS awaiting_confirmation FROM bookings WHERE visit_mode = 'clinic' AND status = 'pending'"
    );
    const [[{ walk_in_count }]] = await db.query('SELECT COUNT(*) AS walk_in_count FROM walk_in_patients');

    res.json({ total_bookings, paid_confirmed, awaiting_confirmation, walk_in_count });
  } catch (err) {
    console.error('Stats error:', err);
    res.status(500).json({ message: 'Error fetching dashboard stats' });
  }
};

const getDietitians = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT d.dietitian_id, u.name, u.email, d.specialization
      FROM dietitians d
      JOIN users u ON d.user_id = u.user_id
    `);
    res.json(rows);
  } catch (err) {
    console.error('Dietitians error:', err);
    res.status(500).json({ message: 'Error fetching dietitians' });
  }
};

const getBookings = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        b.booking_id, b.booking_type, b.visit_mode, b.booking_date, b.status,
        b.meeting_or_visit_details, pu.name AS patient_name, pu.email AS patient_email,
        p.contact_number, du.name AS dietitian_name, d.specialization,
        pk.package_name, py.amount, py.payment_status, py.payment_date, py.transaction_ref
      FROM bookings b
      JOIN patients p ON b.patient_id = p.patient_id
      JOIN users pu ON p.user_id = pu.user_id
      JOIN dietitians d ON b.dietitian_id = d.dietitian_id
      JOIN users du ON d.user_id = du.user_id
      LEFT JOIN packages pk ON b.package_id = pk.package_id
      LEFT JOIN payments py ON b.booking_id = py.booking_id
      ORDER BY b.booking_id DESC
    `);
    res.json(rows);
  } catch (err) {
    console.error('Bookings error:', err);
    res.status(500).json({ message: 'Error fetching bookings' });
  }
};

const updateBookingStatus = async (req, res) => {
  const { status } = req.body;
  const bookingId = req.params.id;

  if (!['confirmed', 'cancelled', 'pending'].includes(status)) {
    return res.status(400).json({ message: 'Invalid status' });
  }

  try {
    const [result] = await db.query('UPDATE bookings SET status = ? WHERE booking_id = ?', [status, bookingId]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.json({ message: `Booking marked as ${status}` });
  } catch (err) {
    console.error('Update booking status error:', err);
    res.status(500).json({ message: 'Error updating booking status' });
  }
};

const getPayments = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        py.*, b.booking_type, b.visit_mode,
        pu.name AS patient_name, du.name AS dietitian_name
      FROM payments py
      JOIN bookings b ON py.booking_id = b.booking_id
      JOIN patients p ON b.patient_id = p.patient_id
      JOIN users pu ON p.user_id = pu.user_id
      JOIN dietitians d ON b.dietitian_id = d.dietitian_id
      JOIN users du ON d.user_id = du.user_id
      ORDER BY py.payment_id DESC
    `);
    res.json(rows);
  } catch (err) {
    console.error('Payments error:', err);
    res.status(500).json({ message: 'Error fetching payments' });
  }
};

const getPackages = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT pk.*, u.name AS dietitian_name, d.specialization
      FROM packages pk
      JOIN dietitians d ON pk.dietitian_id = d.dietitian_id
      JOIN users u ON d.user_id = u.user_id
      ORDER BY pk.is_active DESC, pk.package_id DESC
    `);
    res.json(rows);
  } catch (err) {
    console.error('Packages error:', err);
    res.status(500).json({ message: 'Error fetching packages' });
  }
};

const createPackage = async (req, res) => {
  const { dietitian_id, package_name, description, duration, price } = req.body;
  const durationNum = parseInt(duration, 10);
  const priceNum = parseFloat(price);

  if (!dietitian_id || !package_name || !durationNum || durationNum <= 0 || isNaN(priceNum) || priceNum <= 0) {
    return res.status(400).json({ message: 'Please provide valid dietitian, package name, duration (months), and price.' });
  }

  try {
    const [result] = await db.query(
      'INSERT INTO packages (dietitian_id, package_name, description, duration, price, is_active) VALUES (?, ?, ?, ?, ?, 1)',
      [dietitian_id, package_name.trim(), description ? description.trim() : null, durationNum, priceNum]
    );
    res.status(201).json({ message: 'Package created successfully', package_id: result.insertId });
  } catch (err) {
    console.error('Create package error:', err);
    res.status(500).json({ message: 'Error creating package' });
  }
};

const updatePackage = async (req, res) => {
  const { dietitian_id, package_name, description, duration, price } = req.body;
  const durationNum = parseInt(duration, 10);
  const priceNum = parseFloat(price);
  const packageId = req.params.id;

  if (!dietitian_id || !package_name || !durationNum || durationNum <= 0 || isNaN(priceNum) || priceNum <= 0) {
    return res.status(400).json({ message: 'Please provide valid package fields.' });
  }

  try {
    const [result] = await db.query(
      'UPDATE packages SET dietitian_id = ?, package_name = ?, description = ?, duration = ?, price = ? WHERE package_id = ?',
      [dietitian_id, package_name.trim(), description ? description.trim() : null, durationNum, priceNum, packageId]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Package not found' });
    }
    res.json({ message: 'Package updated successfully' });
  } catch (err) {
    console.error('Update package error:', err);
    res.status(500).json({ message: 'Error updating package' });
  }
};

const archivePackage = async (req, res) => {
  const packageId = req.params.id;
  try {
    const [rows] = await db.query('SELECT is_active FROM packages WHERE package_id = ?', [packageId]);
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Package not found' });
    }
    const nextStatus = rows[0].is_active ? 0 : 1;
    await db.query('UPDATE packages SET is_active = ? WHERE package_id = ?', [nextStatus, packageId]);
    res.json({
      message: nextStatus ? 'Package restored successfully' : 'Package archived successfully',
      is_active: nextStatus,
    });
  } catch (err) {
    console.error('Archive package error:', err);
    res.status(500).json({ message: 'Error updating package status' });
  }
};

const deletePackage = async (req, res) => {
  const packageId = req.params.id;
  try {
    const [[{ ref_count }]] = await db.query(
      'SELECT COUNT(*) AS ref_count FROM bookings WHERE package_id = ?',
      [packageId]
    );
    if (ref_count > 0) {
      return res.status(409).json({
        message: 'Cannot delete this package because existing bookings reference it. Archive it instead.',
      });
    }

    const [result] = await db.query('DELETE FROM packages WHERE package_id = ?', [packageId]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Package not found' });
    }
    res.json({ message: 'Package deleted successfully' });
  } catch (err) {
    console.error('Delete package error:', err);
    res.status(500).json({ message: 'Error deleting package' });
  }
};

const createWalkInPatient = async (req, res) => {
  const { name, email, password, contact_number, district, dietitian_id, package_type, mode, payment_received } = req.body;

  if (!name || !email || !password || !dietitian_id) {
    return res.status(400).json({ message: 'Name, email, password, and dietitian are required.' });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();

    const [existing] = await conn.query('SELECT user_id FROM users WHERE email = ?', [normalizedEmail]);
    if (existing.length > 0) {
      await conn.rollback();
      return res.status(400).json({ message: 'Email already exists.' });
    }

    const [admins] = await conn.query('SELECT admin_id FROM admins WHERE user_id = ?', [req.user.user_id]);
    if (admins.length === 0) {
      await conn.rollback();
      return res.status(403).json({ message: 'Admin profile not found.' });
    }

    const password_hash = await bcrypt.hash(password, 10);
    const [userRes] = await conn.query(
      'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
      [name.trim(), normalizedEmail, password_hash, 'patient']
    );
    const userId = userRes.insertId;

    const [patientRes] = await conn.query(
      'INSERT INTO patients (user_id, contact_number, district) VALUES (?, ?, ?)',
      [userId, contact_number ? contact_number.trim() : null, district ? district.trim() : null]
    );
    const patientId = patientRes.insertId;

    await conn.query(
      `INSERT INTO walk_in_patients 
        (patient_id, dietitian_id, admin_id, entry_date, package_type, mode, payment_received) 
       VALUES (?, ?, ?, NOW(), ?, ?, ?)`,
      [patientId, dietitian_id, admins[0].admin_id, package_type || 'counselling', mode || 'clinic', payment_received ? 1 : 0]
    );

    await conn.commit();
    res.status(201).json({ message: 'Walk-in patient created and assigned to dietitian!' });
  } catch (err) {
    await conn.rollback();
    console.error('Walk-in error:', err);
    res.status(500).json({ message: 'Error adding walk-in patient' });
  } finally {
    conn.release();
  }
};

const getWalkInPatients = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        w.walk_in_id, w.entry_date, w.package_type, w.mode, w.payment_received,
        pu.name AS patient_name, pu.email AS patient_email,
        p.contact_number, p.district, du.name AS dietitian_name, d.specialization
      FROM walk_in_patients w
      LEFT JOIN patients p ON w.patient_id = p.patient_id
      LEFT JOIN users pu ON p.user_id = pu.user_id
      JOIN dietitians d ON w.dietitian_id = d.dietitian_id
      JOIN users du ON d.user_id = du.user_id
      ORDER BY w.walk_in_id DESC
    `);
    res.json(rows);
  } catch (err) {
    console.error('Walk-ins fetch error:', err);
    res.status(500).json({ message: 'Error fetching walk-in patients' });
  }
};

module.exports = {
  getDashboardStats,
  getDietitians,
  getBookings,
  updateBookingStatus,
  getPayments,
  getPackages,
  createPackage,
  updatePackage,
  archivePackage,
  deletePackage,
  createWalkInPatient,
  getWalkInPatients,
};