export default function ServiceHistoryTable({ histories }) {
  if (!histories || histories.length === 0) return <p style={{ color: '#666', fontStyle: 'italic' }}>No service history recorded.</p>;

  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 10 }}>
      <thead>
        <tr style={{ background: '#f4f4f4', textAlign: 'left' }}>
          <th style={{ padding: 8, borderBottom: '2px solid #ddd' }}>Date</th>
          <th style={{ padding: 8, borderBottom: '2px solid #ddd' }}>Description</th>
          <th style={{ padding: 8, borderBottom: '2px solid #ddd' }}>Cost</th>
          <th style={{ padding: 8, borderBottom: '2px solid #ddd' }}>Status</th>
        </tr>
      </thead>
      <tbody>
        {histories.map(sh => (
          <tr key={sh.id} style={{ borderBottom: '1px solid #eee' }}>
            <td style={{ padding: 8 }}>{new Date(sh.serviceDate).toLocaleDateString()}</td>
            <td style={{ padding: 8 }}>{sh.description}</td>
            <td style={{ padding: 8 }}>${sh.cost.toFixed(2)}</td>
            <td style={{ padding: 8 }}>
              <span style={{ 
                padding: '2px 8px', borderRadius: 12, fontSize: 12, 
                background: sh.status === 'Completed' ? '#d4edda' : '#fff3cd', 
                color: sh.status === 'Completed' ? '#155724' : '#856404' 
              }}>
                {sh.status}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}