import { useState } from 'react';
import CustomerSearchBar from '../components/CustomerSearchBar.jsx';
import CustomerDetailsView from '../components/CustomerDetailsView.jsx';

export default function SearchCustomersPage() {
  // ✅ No TypeScript types - just useState(null)
  const [selectedId, setSelectedId] = useState(null);

  return (
    <div style={{ padding: 30 }}>
      <h1>Customer Search</h1>
      <div style={{ display: 'flex', gap: 30, flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 300px' }}>
          <CustomerSearchBar onSelect={setSelectedId} />
        </div>
        <div style={{ flex: '2 1 400px' }}>
          <CustomerDetailsView customerId={selectedId} />
        </div>
      </div>
    </div>
  );
}