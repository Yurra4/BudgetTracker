import { useMemo } from 'react';
import { useCurrency } from '../../context/CurrencyContext.jsx';
import './TopCategoriesCard.css';

const CATEGORY_COLORS = {
  Продукти: '#3b82f6',
  Транспорт: '#f59e0b',
  Розваги: '#8b5cf6',
  Ресторани: '#ec4899',
  'Кафе та ресторани': '#ec4899',
  Житло: '#f43f5e',
  "Здоров'я": '#14b8a6',
  Покупки: '#6366f1',
  Інше: '#94a3b8',
};

const FALLBACK_COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#f43f5e', '#14b8a6'];

function getCategoryColor(name, index) {
  return CATEGORY_COLORS[name] || FALLBACK_COLORS[index % FALLBACK_COLORS.length];
}

function getOperationsLabel(count) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} операція`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} операції`;
  return `${count} операцій`;
}

function TopCategoriesCard({ transactions }) {
  const { formatMoney } = useCurrency();

  const { categories, totalExpense } = useMemo(() => {
    const map = {};
    let total = 0;

    transactions.forEach((tx) => {
      const isIncome =
        tx.type === 'income' ||
        tx.type === 'Надходження' ||
        (tx.type === undefined && Number(tx.amount) > 0);

      if (isIncome) return;

      const amount = Math.abs(Number(tx.amount ?? tx.sum ?? 0));
      const name = tx.category || 'Інше';

      if (!map[name]) {
        map[name] = { name, amount: 0, count: 0 };
      }

      map[name].amount += amount;
      map[name].count += 1;
      total += amount;
    });

    const sorted = Object.values(map)
      .sort((a, b) => b.amount - a.amount)
      .map((item, idx) => ({
        ...item,
        share: total > 0 ? Math.round((item.amount / total) * 100) : 0,
        avgCheck: Math.round(item.amount / item.count),
        color: getCategoryColor(item.name, idx),
      }));

    return { categories: sorted, totalExpense: total };
  }, [transactions]);

  return (
    <div className="top-categories-card">
      <div className="top-categories-card__header">
        <div>
          <h2 className="top-categories-card__title">Рейтинг категорій</h2>
          <p className="top-categories-card__subtitle">
            Розподіл витрат від найбільшої до найменшої
          </p>
        </div>
        <span className="top-categories-card__total">
          {formatMoney(totalExpense)}
        </span>
      </div>

      {categories.length === 0 ? (
        <div className="top-categories-card__empty">
          Поки що немає витрат для відображення
        </div>
      ) : (
        <ul className="top-categories-card__list">
          {categories.map((cat) => (
            <li key={cat.name} className="top-cat-item">
              <div className="top-cat-item__row">
                <div className="top-cat-item__name-wrap">
                  <span
                    className="top-cat-item__dot"
                    style={{ backgroundColor: cat.color }}
                  />
                  <span className="top-cat-item__name">{cat.name}</span>
                  <span className="top-cat-item__share">{cat.share}%</span>
                </div>
                <span className="top-cat-item__amount">
                  {formatMoney(cat.amount)}
                </span>
              </div>

              <div className="top-cat-item__bar-track">
                <div
                  className="top-cat-item__bar-fill"
                  style={{
                    width: `${cat.share}%`,
                    backgroundColor: cat.color,
                  }}
                />
              </div>

              <div className="top-cat-item__meta">
                <span>{getOperationsLabel(cat.count)}</span>
                <span>Сер. чек: {formatMoney(cat.avgCheck)}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TopCategoriesCard;