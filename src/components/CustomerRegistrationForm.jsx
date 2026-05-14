import { useState } from 'react';
import { registerCustomer } from '../api/customerApi';

export default function CustomerRegistrationForm() {
  const [form, setForm] = useState({
    name: '', phone: '', email: '', address: '',
    vehicle: { make: '', model: '', year: new Date().getFullYear(), licensePlate: '', vin: '' }
  });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (['make', 'model', 'year', 'licensePlate', 'vin'].includes(name)) {
      setForm(prev => ({ ...prev, vehicle: { ...prev.vehicle, [name]: name === 'year' ? Number(value) : value } }));
    } else {
      setForm(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      await registerCustomer(form);
      setStatus({ type: 'success', msg: '✅ Customer registered successfully!' });
      setForm({ name: '', phone: '', email: '', address: '', vehicle: { make: '', model: '', year: new Date().getFullYear(), licensePlate: '', vin: '' } });
    } catch (err) {
      setStatus({ type: 'error', msg: `❌ ${err.response?.data?.message || 'Registration failed'}` });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 500, margin: '0 auto', padding: 20 }}>
      <h2>Register Customer</h2>
      {status && <div style={{ padding: 10, marginBottom: 15 }}>{status.msg}</div>}
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required style={{ width: '100%', padding: 8, marginBottom: 10 }} />
      <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required style={{ width: '100%', padding: 8, marginBottom: 10 }} />
      <input name="email" placeholder="Email" value={form.email || ''} onChange={handleChange} style={{ width: '100%', padding: 8, marginBottom: 10 }} />
      <input name="address" placeholder="Address" value={form.address || ''} onChange={handleChange} style={{ width: '100%', padding: 8, marginBottom: 20 }} />
      <h3>Vehicle</h3>
      <input name="make" placeholder="Make" value={form.vehicle.make} onChange={handleChange} required style={{ width: '100%', padding: 8, marginBottom: 10 }} />
      <input name="model" placeholder="Model" value={form.vehicle.model} onChange={handleChange} required style={{ width: '100%', padding: 8, marginBottom: 10 }} />
      <input name="year" type="number" placeholder="Year" value={form.vehicle.year} onChange={handleChange} required style={{ width: '100%', padding: 8, marginBottom: 10 }} />
      <input name="licensePlate" placeholder="License Plate" value={form.vehicle.licensePlate} onChange={handleChange} required style={{ width: '100%', padding: 8, marginBottom: 20 }} />
      <button type="submit" disabled={loading} style={{ padding: '10px 20px', background: '#007bff', color: '#fff', border: 'none', borderRadius: 4 }}>
        {loading ? 'Registering...' : 'Register'}
      </button>
    </form>
  );
}