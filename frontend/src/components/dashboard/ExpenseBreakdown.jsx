import { useCurrency } from '../../context/CurrencyContext.jsx';
import React, { useMemo, useState } from 'react';
import './ExpenseBreakdown.css';

// Список місяців для випадаючого списку
const MONTHS = [
  { value: 0, label: 'Січень' },
  { value: 1, label: 'Лютий' },
  { value: 2, label: 'Березень' },
  { value: 3, label: 'Квітень' },
  { value: 4, label: 'Травень' },
  { value: 5, label: 'Червень' },
  { value: 6, label: 'Липень' },
  { value: 7, label: 'Серпень' },
  { value: 8, label: 'Вересень' },
  { value: 9, label: 'Жовтень' },
  { value: 10, label: 'Листопад' },
  { value: 11, label: 'Грудень' },
];

// Кольори для кожної категорії витрат
const CATEGORY_COLORS = {
  Продукти: '#2563EB',
  Транспорт: '#F59E0B',
  Житло: '#F43F5E',
  Розваги: '#8B5CF6',
  "Здоров'я": '#14B8A6',
  'Здоровʼя': '#14B8A6',
  Інше: '#94A3B8',
};

const ExpenseBreakdown = ({ transactions = [] }) => {

  // Вибраний місяць за замовчуванням — поточний
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().getMonth()
  );
 const { formatMoney } = useCurrency();
  // Отримуємо поточний рік
  const currentYear = new Date().getFullYear();

  // Розраховуємо витрати за вибраний місяць
  const { segments, totalExpenses } = useMemo(() => {

    // Залишаємо тільки витрати за вибраний місяць і поточний рік
    const monthlyExpenses = transactions.filter((item) => {

      if (item.type !== 'expense') return false;

      const date = new Date(item.date);

      return (
        !isNaN(date) &&
        date.getMonth() === selectedMonth &&
        date.getFullYear() === currentYear
      );
    });

    // Групуємо витрати за категоріями
    const grouped = {};

    monthlyExpenses.forEach((item) => {

      const category = item.category || 'Інше';

      grouped[category] =
        (grouped[category] || 0) + Number(item.amount);
    });

    // Рахуємо загальну суму витрат
    const total = Object.values(grouped).reduce(
      (sum, value) => sum + value,
      0
    );

    // Сортуємо категорії від найбільшої витрати до найменшої
    const sortedCategories = Object.entries(grouped)
      .map(([name, amount]) => ({
        name,
        amount,
        color: CATEGORY_COLORS[name] || CATEGORY_COLORS['Інше'],
      }))
      .sort((a, b) => b.amount - a.amount);

    // Налаштування SVG-кільця
    const radius = 78;
    const circumference = 2 * Math.PI * radius;

    // Проміжок між секторами
    const gap = sortedCategories.length > 1 ? 3 : 0;

    let currentOffset = 0;

    // Розраховуємо кольорові сектори діаграми
    const calculatedSegments = sortedCategories.map((cat) => {

      // Частка категорії від загальних витрат
      const share = total > 0 ? cat.amount / total : 0;

      const fullArc = share * circumference;

      const visibleArc = Math.max(fullArc - gap, 0);

      const segmentData = {
        ...cat,

        dashArray: `${visibleArc} ${circumference - visibleArc}`,

        dashOffset: -currentOffset,
      };

      currentOffset += fullArc;

      return segmentData;
    });

    return {
      segments: calculatedSegments,
      totalExpenses: total,
    };

  // Перераховуємо діаграму при зміні місяця або транзакцій
  }, [transactions, selectedMonth, currentYear]);

  return (
    <section className="expense-breakdown">

      {/* Заголовок і вибір місяця */}
      <div className="expense-breakdown__header">

        <h2 className="expense-breakdown__title">
          Структура витрат
        </h2>

        <select
          className="expense-breakdown__select"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(Number(e.target.value))}
        >
          {MONTHS.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>

      </div>

      {/* Якщо витрат немає — показуємо повідомлення */}
      {totalExpenses === 0 ? (

        <p className="expense-breakdown__empty">
          За обраний місяць витрат немає
        </p>

      ) : (

        <div className="expense-breakdown__content">

          {/* Кругова діаграма */}
          <div className="expense-breakdown__chart">

            <svg
              className="expense-breakdown__svg"
              viewBox="0 0 200 200"
            >

              {segments.map((seg) => (
                <circle
                  key={seg.name}
                  cx="100"
                  cy="100"
                  r="78"
                  fill="transparent"
                  stroke={seg.color}
                  strokeWidth="26"
                  strokeDasharray={seg.dashArray}
                  strokeDashoffset={seg.dashOffset}
                />
              ))}

            </svg>

            {/* Загальна сума витрат у центрі */}
            <div className="expense-breakdown__center">

              <span className="expense-breakdown__total">
                {totalExpenses.toLocaleString('uk-UA')} ₴
              </span>

              <span className="expense-breakdown__subtitle">
                Витрати
              </span>

            </div>

          </div>

          {/* Список категорій і сум */}
          <ul className="expense-breakdown__list">

            {segments.map((item) => (
              <li
                key={item.name}
                className="expense-breakdown__item"
              >

                <span className="expense-breakdown__cat">

                  <span
                    className="expense-breakdown__dot"
                    style={{ backgroundColor: item.color }}
                  />

                  {item.name}

                </span>

                <span className="expense-breakdown__amount">
                  {formatMoney(item.amount)}
                </span>

              </li>
            ))}

          </ul>

        </div>

      )}

    </section>
  );
};

export default ExpenseBreakdown;
