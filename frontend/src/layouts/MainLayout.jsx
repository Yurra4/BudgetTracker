import React from 'react';
import Sidebar from '../components/layout/Sidebar';
import DashboardPage from '../pages/DashboardPage';
import './MainLayout.css';

const MainLayout = () => {
  return (
    <div className="main-layout">
      <aside className="main-layout__sidebar">
        <Sidebar />
      </aside>

      <main className="main-layout__content">
        <DashboardPage />
      </main>
    </div>
  );
};

export default MainLayout;