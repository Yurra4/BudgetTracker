import React from 'react';
import Sidebar from '../components/layout/Sidebar';
import DashboardPage from '../pages/DashboardPage';
import './MainLayout.css';
import Sidebar from '../components/layout/Sidebar.jsx'
import Header from '../components/layout/Header.jsx'

import './MainLayout.css'

const MainLayout = () => {
  return (
    <div className="main-layout">
      <aside className="main-layout__sidebar">
        <Sidebar />
      </aside>
function MainLayout({children}) {
    return (
        <div className='main__layout'>

            <Sidebar />

            <div className='main__layout-right'>
                <Header />

      <main className="main-layout__content">
        <DashboardPage />
      </main>
    </div>
  );
};
                <main className='main__layout-content'>
                    {children}
                </main>
            </div>

        </div>
    );
}

export default MainLayout;