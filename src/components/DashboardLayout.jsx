import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

// Page title mapping
const pageTitles = {
  '/dashboard': 'Dashboard',
  '/kpis/overview': 'KPIs Overview',
  '/kpis/edit': 'KPIs Edit',
  '/reports/monthly': 'Monthly Reports',
  '/reports/annual': 'Annual Reports',
  '/claims/view': 'View Claims',
  '/claims/process': 'Process Claims',
  '/admin/users': 'User Management',
  '/admin/roles': 'Role Management',
  '/admin/menus': 'Menu Management',
};

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  
  const pageTitle = pageTitles[location.pathname] || 'Dashboard';

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      {/* Main content area */}
      <div className="lg:pl-64 min-h-screen transition-all duration-300">
        <Header onMenuClick={() => setSidebarOpen(true)} title={pageTitle} />
        
        <main className="p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
