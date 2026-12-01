import { useState } from 'react';
import transactions from '../../data/transactions';
import CategoryBudgets from '../../components/budgets/CategoryBudgets.jsx';
import FinancialGoals from '../../components/budgets/FinancialGoals.jsx';
import SubscriptionsTracker from '../../components/budgets/SubscriptionsTracker.jsx';
import './BudgetsPage.css';

const TABS = [
  { id: 'limits', label: 'Ліміти витрат' },
  { id: 'goals', label: 'Фінансові цілі' },
  { id: 'subscriptions', label: 'Підписки' },
];

function BudgetsPage() {
  const [activeTab, setActiveTab] = useState('limits');

  return (
    <div className="budgets-page">
      <div className="budgets-page__header">
        <div>
          <h1 className="budgets-page__title">Бюджети та планування</h1>
          <p className="budgets-page__subtitle">
            Контролюйте місячні ліміти, накопичуйте на цілі та стежте за регулярними підписками
          </p>
        </div>

        <div className="budgets-tabs">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`budgets-tabs__btn ${
                activeTab === tab.id ? 'active' : ''
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'limits' && (
        <CategoryBudgets transactions={transactions} />
      )}

      {activeTab === 'goals' && <FinancialGoals />}

      {activeTab === 'subscriptions' && <SubscriptionsTracker />}
    </div>
  );
}

export default BudgetsPage;