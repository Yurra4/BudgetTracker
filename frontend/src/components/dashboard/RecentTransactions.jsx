
import React, { useMemo, useState } from 'react';
import './RecentTransactions.css';

import productsIcon from '../../assets/icons/products_logo.svg';
import salaryIcon from '../../assets/icons/salary_logo.svg';
import transportIcon from '../../assets/icons/transport_logo.svg';
import funIcon from '../../assets/icons/fun_logo.svg';
import healthIcon from '../../assets/icons/health_logo.svg';

// Імпортуємо функції для роботи з localStorage
import {
  getTransactions,
  saveTransactions
} from '../../utils/transactionStorage';

// Допоміжна функція для вибору класу категорії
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

    case 'Здоров\'я':
      return <img src={healthIcon} alt="Здоров'я" />;

    default:
      return null;
  }
};

// Форматування дати "2026-11-12" -> "12 листопада 2026"
const formatUkrainianDate = (dateString) => {
  if (!dateString) return '';

  // Розбираємо дату вручну, щоб уникнути зсуву дня через часовий пояс
  const [year, month, day] = dateString.split('-').map(Number);

  const date = new Date(year, month - 1, day);

  return date.toLocaleDateString('uk-UA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

const RecentTransactions = ({
  transactions = [],
  onDelete
}) => {

  // Зберігаємо ID транзакції, для якої відкрите меню
  const [openMenuId, setOpenMenuId] = useState(null);

  // Сортуємо транзакції та залишаємо тільки 5 останніх
  const sortedTransactions = useMemo(() => {
    return [...transactions]
      .sort((a, b) => {
        // Дати зберігаються у форматі YYYY-MM-DD
        return b.date.localeCompare(a.date);
      })
      .slice(0, 5);
  }, [transactions]);

  // Функція видалення транзакції
  const handleDelete = (transactionId) => {

    // Питаємо користувача, чи справді він хоче видалити транзакцію
    const isConfirmed = window.confirm(
      'Ви справді хочете видалити цю транзакцію?'
    );

    // Якщо користувач скасував — нічого не робимо
    if (!isConfirmed) {
      setOpenMenuId(null);
      return;
    }

    // Отримуємо всі транзакції з localStorage
    const allTransactions = getTransactions();

    // Створюємо новий масив без вибраної транзакції
    const updatedTransactions = allTransactions.filter(
      transaction => String(transaction.id) !== String(transactionId)
    );

    // Зберігаємо оновлений масив у localStorage
    saveTransactions(updatedTransactions);

    // Закриваємо меню
    setOpenMenuId(null);

    // Повідомляємо Dashboard, що транзакції змінилися
    if (onDelete) {
      onDelete();
    }
  };

  return (
    <section className="recent-transactions">

      <div className="recent-transactions__header">

        <h2 className="recent-transactions__title">
          Останні транзакції
        </h2>

        <a href="#transactions" className="recent-transactions__link">
          Всі транзакції

          <svg
            className="recent-transactions__arrow"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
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

              const isIncome = item.type === 'income';
              const catMod = getCategoryModifier(item.category);
              const rawAmount = Math.abs(Number(item.amount ?? item.sum ?? 0));

              return (
                <tr key={item.id}>

                  <td className="col-checkbox">
                    <input
                      type="checkbox"
                      aria-label={`Обрати ${item.title}`}
                    />
                  </td>

                  <td>
                    <div className="tx-name">

                      <span className={`tx-name__icon tx-name__icon--${catMod}`}>
                        <CategoryIcon category={item.category} />
                      </span>

                      <span className="tx-name__text">
                        {item.title}
                      </span>

                    </div>
                  </td>

                  <td>
                    <span className={`tx-badge tx-badge--${catMod}`}>
                      {item.category}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`tx-amount ${
                        isIncome
                          ? 'tx-amount--income'
                          : 'tx-amount--expense'
                      }`}
                    >
                      {isIncome ? '+' : '-'}{' '}
                      {Number(item.amount).toLocaleString('uk-UA')} ₴
                    </span>
                  </td>

                  <td>
                    <span
                      className={`tx-type ${
                        isIncome
                          ? 'tx-type--income'
                          : 'tx-type--expense'
                      }`}
                    >
                      {isIncome ? 'Надходження' : 'Витрата'}
                    </span>
                  </td>

                  <td className="tx-date">
                    {formatUkrainianDate(item.date)}
                  </td>

                  <td className="col-action">

                    {/* Контейнер кнопки та меню */}
                    <div className="tx-action-wrapper">

                      {/* Кнопка трьох крапок */}
                      <button
                        type="button"
                        className="tx-action-btn"
                        aria-label="Відкрити меню дій"
                        aria-expanded={openMenuId === item.id}
                        onClick={() => {
                          // Якщо меню вже відкрите — закриваємо його
                          // Якщо закрите — відкриваємо
                          setOpenMenuId(
                            openMenuId === item.id ? null : item.id
                          );
                        }}
                      >
                        •••
                      </button>

                      {/* Меню дій */}
                      {openMenuId === item.id && (
                        <div className="tx-action-menu">

                          <button
                            type="button"
                            className="tx-action-menu__delete"
                            onClick={() => handleDelete(item.id)}
                          >
                            Видалити
                          </button>

                        </div>
                      )}

                    </div>

                  </td>

                </tr>
              );
            })}

            {/* Повідомлення, якщо транзакцій ще немає */}
            {sortedTransactions.length === 0 && (
              <tr>
                <td colSpan="7">
                  Поки що транзакцій немає
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </section>
  );
};

export default RecentTransactions;
