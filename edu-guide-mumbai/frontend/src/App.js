import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Layout Components
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import HomePage from './pages/HomePage';
// Additional pages would be imported here
// import CollegesPage from './pages/CollegesPage';
// import CollegeDetailPage from './pages/CollegeDetailPage';
// import ComparePage from './pages/ComparePage';
// import DashboardPage from './pages/DashboardPage';
// import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#fff',
              color: '#343A40',
              boxShadow: '0 4px 12px rgba(51, 102, 255, 0.1)',
            },
            success: {
              iconTheme: {
                primary: '#28A745',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#DC3545',
                secondary: '#fff',
              },
            },
          }}
        />
        
        <Header />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            {/* Add more routes here as pages are created */}
            {/* <Route path="/colleges" element={<CollegesPage />} /> */}
            {/* <Route path="/colleges/:id" element={<CollegeDetailPage />} /> */}
            {/* <Route path="/compare" element={<ComparePage />} /> */}
            {/* <Route path="/dashboard" element={<DashboardPage />} /> */}
            {/* <Route path="/admin" element={<AdminDashboard />} /> */}
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;
