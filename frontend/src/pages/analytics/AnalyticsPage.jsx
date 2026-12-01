import transactions from '../../data/transactions';
import AnalyticsKpiCards from '../../components/analytics/AnalyticsKpiCards.jsx';
import WeekdaySpendChart from '../../components/analytics/WeekdaySpendChart.jsx';
import TopCategoriesCard from '../../components/analytics/TopCategoriesCard.jsx';
import './AnalyticsPage.css';

function AnalyticsPage() {
  return (
    <div className="analytics-page">
      <div className="analytics-page__header">
        <h1 className="analytics-page__title">Аналітика</h1>
        <p className="analytics-page__subtitle">
          Детальна статистика ваших доходів, витрат і фінансових звичок
        </p>
      </div>

      <AnalyticsKpiCards transactions={transactions} />

      <div className="analytics-page__grid">
        <WeekdaySpendChart transactions={transactions} />
        <TopCategoriesCard transactions={transactions} />
      </div>
    </div>
  );
}

export default AnalyticsPage;