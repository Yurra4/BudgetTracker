import { useState, useEffect } from 'react';
import { CurrencyProvider } from './context/CurrencyContext.jsx';
import MainLayout from './layouts/MainLayout';
import DashboardPage from './pages/DashboardPage.jsx';
import AnalyticsPage from './pages/analytics/AnalyticsPage.jsx';
import BudgetsPage from './pages/budgets/BudgetsPage.jsx';
import SettingsPage from './pages/settings/SettingsPage.jsx';

import './App.css';

function App() {
  const [activePage, setActivePage] = useState('dashboard');

  useEffect(() => {
    const savedTheme = localStorage.getItem('app_theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  return (
    <CurrencyProvider>
      <MainLayout activePage={activePage} onSelectPage={setActivePage}>
        {activePage === 'dashboard' && <DashboardPage />}
        {activePage === 'analytics' && <AnalyticsPage />}
        {(activePage === 'budget' || activePage === 'budgets') && <BudgetsPage />}
        {activePage === 'settings' && <SettingsPage />}
        {activePage !== 'dashboard' &&
          activePage !== 'analytics' &&
          activePage !== 'budget' &&
          activePage !== 'budgets' &&
          activePage !== 'settings' && (
            <div style={{ padding: '32px', color: 'var(--text-muted)' }}>
              Ця сторінка ще в розробці
            </div>
          )}
      </MainLayout>
    </CurrencyProvider>
  );
}

export default App;