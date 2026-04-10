import React, { useEffect, useState } from 'react';
import { useAuth } from './context/AuthContext';
import { api } from './services/api';
import { BLOOD_GROUPS } from './utils/bloodGroups';

const emptyDonor = {
  name: '',
  age: '',
  bloodGroup: 'O+',
  phone: '',
  email: '',
  city: '',
  lastDonationDate: '',
  notes: ''
};

const emptyRequest = {
  patientName: '',
  hospital: '',
  bloodGroup: 'O+',
  units: 1,
  contactPhone: '',
  urgency: 'normal',
  requiredBy: '',
  notes: ''
};

function AuthScreen() {
  const { signIn } = useAuth();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'staff' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submitAuth(event) {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signIn(mode, form);
    } catch (authError) {
      setError(authError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-panel">
        <div className="auth-copy">
          <p className="eyebrow">Blood Bank Management System</p>
          <h1>Every unit tracked. Every request visible.</h1>
          <p>Coordinate donors, urgent hospital requests, and blood stock from one staff desk.</p>
          <img
            src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=1200&q=80"
            alt="A clinician preparing a blood donation bag"
          />
        </div>

        <form className="auth-form" onSubmit={submitAuth}>
          <div className="form-heading">
            <p className="eyebrow">{mode === 'login' ? 'Staff Login' : 'Staff Registration'}</p>
            <h2>{mode === 'login' ? 'Welcome back' : 'Create staff account'}</h2>
          </div>

          {mode === 'register' && (
            <label>
              Name
              <input name="name" value={form.name} onChange={updateField} placeholder="Staff name" required />
            </label>
          )}

          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={updateField} placeholder="staff@bloodbank.com" required />
          </label>

          <label>
            Password
            <input name="password" type="password" value={form.password} onChange={updateField} placeholder="Minimum 6 characters" required />
          </label>

          {error && <p className="error-message">{error}</p>}

          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Register'}
          </button>

          <button className="text-button" type="button" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
            {mode === 'login' ? 'Need a staff account?' : 'Already registered?'}
          </button>
        </form>
      </section>
    </main>
  );
}

function StatCard({ label, value, tone }) {
  return (
    <article className={`stat-card ${tone || ''}`}>
      <p>{label}</p>
      <strong>{value}</strong>
    </article>
  );
}

function InventoryForm({ onSaved }) {
  const [form, setForm] = useState({ bloodGroup: 'O+', units: 0, lowStockLimit: 5 });

  async function submitInventory(event) {
    event.preventDefault();
    await api.saveInventory({
      ...form,
      units: Number(form.units),
      lowStockLimit: Number(form.lowStockLimit)
    });
    onSaved();
  }

  return (
    <form className="compact-form" onSubmit={submitInventory}>
      <select value={form.bloodGroup} onChange={(event) => setForm({ ...form, bloodGroup: event.target.value })}>
        {BLOOD_GROUPS.map((group) => <option key={group}>{group}</option>)}
      </select>
      <input type="number" min="0" value={form.units} onChange={(event) => setForm({ ...form, units: event.target.value })} placeholder="Units" />
      <input type="number" min="0" value={form.lowStockLimit} onChange={(event) => setForm({ ...form, lowStockLimit: event.target.value })} placeholder="Low limit" />
      <button type="submit">Save Stock</button>
    </form>
  );
}

function DonorForm({ onCreated }) {
  const [form, setForm] = useState(emptyDonor);

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submitDonor(event) {
    event.preventDefault();
    await api.createDonor({ ...form, age: Number(form.age), lastDonationDate: form.lastDonationDate || undefined });
    setForm(emptyDonor);
    onCreated();
  }

  return (
    <form className="record-form" onSubmit={submitDonor}>
      <h3>Add donor</h3>
      <div className="form-grid">
        <input name="name" value={form.name} onChange={updateField} placeholder="Donor name" required />
        <input name="age" type="number" min="18" max="65" value={form.age} onChange={updateField} placeholder="Age" required />
        <select name="bloodGroup" value={form.bloodGroup} onChange={updateField}>
          {BLOOD_GROUPS.map((group) => <option key={group}>{group}</option>)}
        </select>
        <input name="phone" value={form.phone} onChange={updateField} placeholder="Phone" required />
        <input name="email" type="email" value={form.email} onChange={updateField} placeholder="Email optional" />
        <input name="city" value={form.city} onChange={updateField} placeholder="City" required />
        <input name="lastDonationDate" type="date" value={form.lastDonationDate} onChange={updateField} />
        <input name="notes" value={form.notes} onChange={updateField} placeholder="Notes optional" />
      </div>
      <button type="submit">Add Donor</button>
    </form>
  );
}

function RequestForm({ onCreated }) {
  const [form, setForm] = useState(emptyRequest);

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submitRequest(event) {
    event.preventDefault();
    await api.createRequest({ ...form, units: Number(form.units), requiredBy: form.requiredBy || undefined });
    setForm(emptyRequest);
    onCreated();
  }

  return (
    <form className="record-form" onSubmit={submitRequest}>
      <h3>New blood request</h3>
      <div className="form-grid">
        <input name="patientName" value={form.patientName} onChange={updateField} placeholder="Patient name" required />
        <input name="hospital" value={form.hospital} onChange={updateField} placeholder="Hospital" required />
        <select name="bloodGroup" value={form.bloodGroup} onChange={updateField}>
          {BLOOD_GROUPS.map((group) => <option key={group}>{group}</option>)}
        </select>
        <input name="units" type="number" min="1" value={form.units} onChange={updateField} placeholder="Units" required />
        <input name="contactPhone" value={form.contactPhone} onChange={updateField} placeholder="Contact phone" required />
        <select name="urgency" value={form.urgency} onChange={updateField}>
          <option value="normal">Normal</option>
          <option value="urgent">Urgent</option>
          <option value="critical">Critical</option>
        </select>
        <input name="requiredBy" type="date" value={form.requiredBy} onChange={updateField} />
        <input name="notes" value={form.notes} onChange={updateField} placeholder="Notes optional" />
      </div>
      <button type="submit">Create Request</button>
    </form>
  );
}

function Dashboard() {
  const { signOut, user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [donors, setDonors] = useState([]);
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState('');

  async function loadDashboard() {
    try {
      setError('');
      const [summaryData, donorData, requestData] = await Promise.all([
        api.summary(),
        api.donors(),
        api.requests()
      ]);

      setSummary(summaryData);
      setDonors(donorData);
      setRequests(requestData);
    } catch (dashboardError) {
      setError(dashboardError.message);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  async function markFulfilled(request) {
    await api.updateRequest(request._id, { status: 'fulfilled' });
    loadDashboard();
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Blood Bank Desk</p>
          <h1>Good work, {user.name}</h1>
        </div>
        <button className="secondary-button" onClick={signOut}>Logout</button>
      </header>

      {error && <div className="alert">{error}</div>}

      <section className="stats-grid">
        <StatCard label="Total donors" value={summary?.donorCount ?? 0} />
        <StatCard label="Available donors" value={summary?.availableDonorCount ?? 0} />
        <StatCard label="Blood units" value={summary?.totalUnits ?? 0} />
        <StatCard label="Pending requests" value={summary?.pendingRequestCount ?? 0} tone="warning" />
        <StatCard label="Critical requests" value={summary?.criticalRequestCount ?? 0} tone="danger" />
      </section>

      <section className="workspace-grid">
        <div className="panel">
          <div className="panel-heading">
            <h2>Inventory</h2>
            <p>{summary?.lowStock?.length || 0} groups near low stock</p>
          </div>
          <InventoryForm onSaved={loadDashboard} />
          <div className="blood-grid">
            {(summary?.inventory || []).map((item) => (
              <div className={item.units <= item.lowStockLimit ? 'blood-tile low' : 'blood-tile'} key={item._id}>
                <strong>{item.bloodGroup}</strong>
                <span>{item.units} units</span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel image-panel">
          <img
            src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=80"
            alt="Medical team working in a hospital corridor"
          />
          <div>
            <p className="eyebrow">Urgent queue</p>
            <h2>Match requests with available donors before stock runs low.</h2>
          </div>
        </div>
      </section>

      <section className="workspace-grid">
        <DonorForm onCreated={loadDashboard} />
        <RequestForm onCreated={loadDashboard} />
      </section>

      <section className="workspace-grid">
        <div className="panel">
          <div className="panel-heading">
            <h2>Recent donors</h2>
            <p>{donors.length} records</p>
          </div>
          <div className="record-list">
            {donors.map((donor) => (
              <article className="record-row" key={donor._id}>
                <div>
                  <strong>{donor.name}</strong>
                  <span>{donor.city} | {donor.phone}</span>
                </div>
                <b>{donor.bloodGroup}</b>
              </article>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <h2>Blood requests</h2>
            <p>{requests.length} records</p>
          </div>
          <div className="record-list">
            {requests.map((request) => (
              <article className="record-row request-row" key={request._id}>
                <div>
                  <strong>{request.patientName} | {request.bloodGroup}</strong>
                  <span>{request.hospital} | {request.units} units | {request.urgency}</span>
                </div>
                {request.status !== 'fulfilled' ? (
                  <button onClick={() => markFulfilled(request)}>Fulfill</button>
                ) : (
                  <b className="fulfilled">Fulfilled</b>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default function App() {
  const { user } = useAuth();
  return user ? <Dashboard /> : <AuthScreen />;
}
