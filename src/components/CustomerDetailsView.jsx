import { useEffect, useState } from 'react';
import { getCustomerById } from '../api/customerApi';
import ServiceHistoryTable from './ServiceHistoryTable';

export default function CustomerDetailsView({ customerId }) {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!customerId) { setCustomer(null); setError(''); return; }
    setLoading(true);
    getCustomerById(customerId)
      .then(data => { setCustomer(data); setError(''); })
      .catch(() => setError('Failed to load customer details.'))
      .finally(() => setLoading(false));
  }, [customerId]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!customer) return <p>Select a customer to view details.</p>;

  return (
    <div style={{ border: '1px solid #ddd', padding: 20 }}>
      <h2>{customer.name}</h2>
      <p>Phone: {customer.phone}</p>
      <p>Email: {customer.email || 'N/A'}</p>
      <h3>Vehicles</h3>
      {customer.vehicles.map(v => (
        <div key={v.id} style={{ background: '#f9f9f9', padding: 15, marginBottom: 15 }}>
          <h4>{v.year} {v.make} {v.model}</h4>
          <ServiceHistoryTable histories={v.serviceHistories} />
        </div>
      ))}
    </div>
  );
}