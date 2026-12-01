import { useMemo } from 'react';
import { useCurrency } from '../../context/CurrencyContext.jsx';
import './AnalyticsKpiCards.css';

function AnalyticsKpiCards({ transactions }) {
  const { formatMoney } = useCurrency();

  const stats = useMemo(() => {
    let totalIncome = 0;
    let totalExpense = 0;
    let expenseCount = 0;
    const expenseDays = new Set();
    const categoryTotals = {};

    transactions.forEach((tx) => {
      const amount = Math.abs(Number(tx.amount ?? tx.sum ?? 0));
      const isIncome =
        tx.type === 'income' ||
        tx.type === 'Надходження' ||
        (tx.type === undefined && Number(tx.amount) > 0);

      if (isIncome) {
        totalIncome += amount;
      } else {
        totalExpense += amount;
        expenseCount += 1;

        const date = new Date(tx.date);
        if (!isNaN(date)) {
          expenseDays.add(date.toISOString().slice(0, 10));
        }

        const category = tx.category || 'Інше';
        categoryTotals[category] = (categoryTotals[category] || 0) + amount;
      }
    });

    const savings = totalIncome - totalExpense;
    const savingsRate = totalIncome > 0 ? Math.round((savings / totalIncome) * 100) : 0;
    const activeDays = Math.max(1, expenseDays.size);
    const avgDailyExpense = Math.round(totalExpense / activeDays);
    const avgCheck = expenseCount > 0 ? Math.round(totalExpense / expenseCount) : 0;

    let topCategory = '—';
    let topCategoryAmount = 0;
    Object.entries(categoryTotals).forEach(([cat, sum]) => {
      if (sum > topCategoryAmount) {
        topCategory = cat;
        topCategoryAmount = sum;
      }
    });

    const topCategoryShare =
      totalExpense > 0 ? Math.round((topCategoryAmount / totalExpense) * 100) : 0;

    return {
      savings,
      savingsRate,
      avgDailyExpense,
      activeDays: expenseDays.size,
      avgCheck,
      expenseCount,
      topCategory,
      topCategoryAmount,
      topCategoryShare,
    };
  }, [transactions]);

  return (
    <div className="analytics-kpi-grid">
      {/* 1. Норма заощаджень */}
      <div className="kpi-card">
        <div className="kpi-card__top">
          <span className="kpi-card__label">Норма заощаджень</span>
          <span
            className={`kpi-card__badge ${
              stats.savingsRate >= 0 ? 'kpi-card__badge--positive' : 'kpi-card__badge--negative'
            }`}
          >
            {stats.savingsRate >= 20 ? 'Відмінно' : stats.savingsRate >= 0 ? 'У плюсі' : 'Дефіцит'}
          </span>
        </div>
        <div className="kpi-card__value">{stats.savingsRate}%</div>
        <div className="kpi-card__sub">
          {stats.savings >= 0 ? 'Залишок: ' : 'Перевитрата: '}
          {formatMoney(Math.abs(stats.savings))}
        </div>
      </div>

      {/* 2. Середні витрати на день */}
      <div className="kpi-card">
        <div className="kpi-card__top">
          <span className="kpi-card__label">Середні витрати / день</span>
          <span className="kpi-card__badge kpi-card__badge--neutral">Витрати</span>
        </div>
        <div className="kpi-card__value">
          {formatMoney(stats.avgDailyExpense)}
        </div>
        <div className="kpi-card__sub">
          За {stats.activeDays} {stats.activeDays === 1 ? 'активний день' : 'активних днів'}
        </div>
      </div>

      {/* 3. Середній чек */}
      <div className="kpi-card">
        <div className="kpi-card__top">
          <span className="kpi-card__label">Середній чек</span>
          <span className="kpi-card__badge kpi-card__badge--info">Операції</span>
        </div>
        <div className="kpi-card__value">
          {formatMoney(stats.avgCheck)}
        </div>
        <div className="kpi-card__sub">Всього витрат: {stats.expenseCount}</div>
      </div>

      {/* 4. Топ-категорія */}
      <div className="kpi-card">
        <div className="kpi-card__top">
          <span className="kpi-card__label">Топ-категорія витрат</span>
          <span className="kpi-card__badge kpi-card__badge--warning">
            {stats.topCategoryShare}%
          </span>
        </div>
        <div className="kpi-card__value kpi-card__value--text">{stats.topCategory}</div>
        <div className="kpi-card__sub">
          {formatMoney(stats.topCategoryAmount)} витрачено
        </div>
      </div>
    </div>
  );
}

export default AnalyticsKpiCards;