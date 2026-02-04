
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// Layout Components
import Sidebar from './components/Sidebar.tsx';
import Dashboard from './pages/Dashboard.tsx';
import Campaigns from './pages/Campaigns.tsx';
import LeadManager from './pages/LeadManager.tsx';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/leads" element={<LeadManager />} />
            <Route path="/campaigns" element={<Campaigns />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
