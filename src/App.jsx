import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import RegisterCustomerPage from './pages/RegisterCustomerPage';
import SearchCustomersPage from './pages/SearchCustomersPage';
import './index.css'; // ← Make sure this matches your CSS file name

function App() {
  return (
    <BrowserRouter>
      {/* Navigation Bar */}
      <nav style={{ 
        background: '#1a1a1a', 
        padding: '15px 30px', 
        display: 'flex', 
        gap: 25, 
        alignItems: 'center',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <span style={{ color: '#fff', fontWeight: 'bold', fontSize: 18 }}>🚗 Auto-Hub</span>
        <Link to="/" style={{ color: '#ccc', textDecoration: 'none', fontWeight: 500 }}>Home</Link>
        <Link to="/register" style={{ color: '#ccc', textDecoration: 'none', fontWeight: 500 }}>Register Customer</Link>
        <Link to="/search" style={{ color: '#ccc', textDecoration: 'none', fontWeight: 500 }}>Search Customers</Link>
      </nav>
      
      {/* Main Content Area */}
      <main style={{ minHeight: 'calc(100vh - 60px)', background: '#f5f5f5' }}>
        <Routes>
          {/* Home Page */}
          <Route path="/" element={
            <div style={{ padding: 40, textAlign: 'center' }}>
              <h1>Welcome to Auto-Hub Management</h1>
              <p style={{ color: '#666' }}>Select an option from the navigation bar to get started.</p>
            </div>
          } />
          
          {/* Register Customer Page */}
          <Route path="/register" element={<RegisterCustomerPage />} />
          
          {/* Search Customers Page */}
          <Route path="/search" element={<SearchCustomersPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;