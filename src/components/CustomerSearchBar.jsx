import { useState } from 'react';
import { searchCustomers } from '../api/customerApi';

export default function CustomerSearchBar({ onSelect }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    try {
      const data = await searchCustomers(query);
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: 10, marginBottom: 15 }}>
        <input type="text" placeholder="Search by name, phone, or plate..." value={query} onChange={e => setQuery(e.target.value)} style={{ flex: 1, padding: 10 }} />
        <button type="submit" disabled={loading} style={{ padding: '10px 20px', background: '#28a745', color: '#fff', border: 'none' }}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {results.map(c => (
          <li key={c.id} style={{ padding: 12, borderBottom: '1px solid #eee', cursor: 'pointer' }} onClick={() => onSelect(c.id)}>
            <strong>{c.name}</strong> | {c.phone}
          </li>
        ))}
      </ul>
    </div>
  );
}