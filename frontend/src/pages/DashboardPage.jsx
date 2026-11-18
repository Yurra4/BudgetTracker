import React from 'react';
import SummaryCard from '../components/dashboard/SummaryCard';
import './DashboardPage.css';

const ArrowUpIcon = (
  <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
  </svg>
);

const ArrowDownIcon = (
  <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
  </svg>
);

const WalletIcon = (
  <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
  </svg>
);

const PlusIcon = (
  <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
  </svg>
);

const DashboardPage = () => {
  const summaryData = {
    income: { amount: 32500, percentage: 12 },
    expenses: { amount: 12840, percentage: 8 },
    balance: { amount: 19660, percentage: 15 },
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1 className="dashboard-header__title">Головна</h1>
        <p className="dashboard-header__subtitle">Ваші фінанси під контролем 👋</p>
      </header>

      <section className="dashboard-summary">
        <div className="dashboard-summary__cards">
          <SummaryCard
            title="Надходження"
            amount={summaryData.income.amount}
            percentage={summaryData.income.percentage}
            isPositive={true}
            variant="income"
            icon={ArrowUpIcon}
          />

          <SummaryCard
            title="Витрати"
            amount={summaryData.expenses.amount}
            percentage={summaryData.expenses.percentage}
            isPositive={false}
            variant="expense"
            icon={ArrowDownIcon}
          />

          <SummaryCard
            title="Баланс"
            amount={summaryData.balance.amount}
            percentage={summaryData.balance.percentage}
            isPositive={true}
            variant="balance"
            icon={WalletIcon}
          />
        </div>

        <button type="button" className="dashboard-summary__add-btn">
          {PlusIcon}
          Додати транзакцію
        </button>
      </section>
    </div>
  );
};

export default DashboardPage;