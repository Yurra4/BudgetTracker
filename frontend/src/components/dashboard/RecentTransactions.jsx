import React, { useMemo } from 'react';
import transactions from '../../data/transactions';
import { useCurrency } from '../../context/CurrencyContext.jsx';
import './RecentTransactions.css';

import productsIcon from '../../assets/icons/products_logo.svg';
import salaryIcon from '../../assets/icons/salary_logo.svg';
import transportIcon from '../../assets/icons/transport_logo.svg';
import funIcon from '../../assets/icons/fun_logo.svg';
import healthIcon from '../../assets/icons/health_logo.svg';

// Допоміжна функція для вибору класу категорії (для кольору іконки та бейджа)
const getCategoryModifier = (category) => {
  switch (category) {
    case 'Продукти':
      return 'food';
    case 'Зарплата':
    case 'Додатковий дохід':
      return 'salary';
    case 'Транспорт':
      return 'transport';
    case 'Розваги':
      return 'entertainment';
    default:
      return 'other';
  }
};

// SVG-іконки для кожної категорії
const CategoryIcon = ({ category }) => {
  switch (category) {
    case 'Продукти':
      return <img src={productsIcon} alt="Продукти" />;
    case 'Зарплата':
      return <img src={salaryIcon} alt="Зарплата" />;
    case 'Додатковий дохід':
      return <img src={salaryIcon} alt="Додатковий дохід" />;
    case 'Транспорт':
      return <img src={transportIcon} alt="Транспорт" />;
    case 'Розваги':
      return <img src={funIcon} alt="Розваги" />;
    case "Здоров'я":
      return <img src={healthIcon} alt="Здоров'я" />;
    default:
      return <img src={productsIcon} alt={category || 'Інше'} />;
  }
};

// Форматування дати "2026-11-12" -> "12 листопада 2026"
const formatUkrainianDate = (dateString) => {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('uk-UA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

const RecentTransactions = () => {
  const { formatMoney } = useCurrency();

  const sortedTransactions = useMemo(() => {
    return [...transactions]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);
  }, []);

  return (
    <section className="recent-transactions">
      <div className="recent-transactions__header">
        <h2 className="recent-transactions__title">Останні транзакції</h2>

        <a href="#transactions" className="recent-transactions__link">
          Всі транзакції
          <svg className="recent-transactions__arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </a>
      </div>

      <div className="recent-transactions__table-wrap">
        <table className="recent-transactions__table">
          <thead>
            <tr>
              <th className="col-checkbox">
                <input type="checkbox" aria-label="Обрати всі" />
              </th>
              <th>Назва</th>
              <th>Категорія</th>
              <th>Сума</th>
              <th>Тип</th>
              <th>Дата</th>
              <th className="col-action">Дія</th>
            </tr>
          </thead>

          <tbody>
            {sortedTransactions.map((item) => {
              const isIncome =
                item.type === 'income' ||
                item.type === 'Надходження' ||
                (item.type === undefined && Number(item.amount) > 0);
              const catMod = getCategoryModifier(item.category);
              const rawAmount = Math.abs(Number(item.amount ?? item.sum ?? 0));

              return (
                <tr key={item.id}>
                  <td className="col-checkbox">
                    <input type="checkbox" aria-label={`Обрати ${item.title}`} />
                  </td>

                  <td>
                    <div className="tx-name">
                      <span className={`tx-name__icon tx-name__icon--${catMod}`}>
                        <CategoryIcon category={item.category} />
                      </span>
                      <span className="tx-name__text">{item.title}</span>
                    </div>
                  </td>

                  <td>
                    <span className={`tx-badge tx-badge--${catMod}`}>
                      {item.category}
                    </span>
                  </td>

                  <td>
                    <span className={`tx-amount ${isIncome ? 'tx-amount--income' : 'tx-amount--expense'}`}>
                      {isIncome ? '+' : '-'} {formatMoney(rawAmount)}
                    </span>
                  </td>

                  <td>
                    <span className={`tx-type ${isIncome ? 'tx-type--income' : 'tx-type--expense'}`}>
                      {isIncome ? 'Надходження' : 'Витрата'}
                    </span>
                  </td>

                  <td className="tx-date">
                    {formatUkrainianDate(item.date)}
                  </td>

                  <td className="col-action">
                    <button type="button" className="tx-action-btn" aria-label="Дії">
                      •••
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default RecentTransactions;