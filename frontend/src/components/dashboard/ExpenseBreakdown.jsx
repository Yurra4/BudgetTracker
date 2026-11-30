import React, { useMemo, useState } from 'react';
// Імпортуємо масив транзакцій напряму (без передачі через DashboardPage)
import transactions from '../../data/transactions';
import './ExpenseBreakdown.css';

// Список місяців для випадаючого списку (0 = Січень ... 10 = Листопад)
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
  Продукти: '#2563EB', // синій
  Транспорт: '#F59E0B', // помаранчевий
  Житло: '#F43F5E', // рожево-червоний
  Розваги: '#8B5CF6', // фіолетовий
  "Здоров'я": '#14B8A6', // бірюзовий
  'Здоровʼя': '#14B8A6', // бірюзовий (український апостроф)
  Інше: '#94A3B8', // сіро-блакитний
};

const ExpenseBreakdown = () => {
  // Визначаємо стартовий місяць із першої витрати в файлі transactions.js (для ваших даних це Листопад = 10)
  const initialMonth = useMemo(() => {
    const firstExpense = transactions.find((item) => item.type === 'expense');
    return firstExpense ? new Date(firstExpense.date).getMonth() : new Date().getMonth();
  }, []);

  // Стан вибраного місяця у селекті
  const [selectedMonth, setSelectedMonth] = useState(initialMonth);

  // Головний розрахунок: фільтруємо витрати, групуємо за категоріями та рахуємо дуги для круга
  const { segments, totalExpenses } = useMemo(() => {
    // 1. Залишаємо тільки витрати (type === 'expense') за вибраний місяць
    const monthlyExpenses = transactions.filter((item) => {
      if (item.type !== 'expense') return false;
      const itemMonth = new Date(item.date).getMonth();
      return itemMonth === selectedMonth;
    });

    // 2. Рахуємо загальну суму витрат по кожній категорії
    // Наприклад: { Продукти: 1200, Транспорт: 500, Розваги: 800 }
    const grouped = {};
    monthlyExpenses.forEach((item) => {
      const cat = item.category || 'Інше';
      grouped[cat] = (grouped[cat] || 0) + Number(item.amount);
    });

    // 3. Рахуємо загальну суму всіх витрат за місяць (1200 + 500 + 800 = 2500)
    const total = Object.values(grouped).reduce((sum, val) => sum + val, 0);

    // 4. Перетворюємо об'єкт у масив і сортуємо від найбільшої витрати до найменшої
    const sortedCategories = Object.entries(grouped)
      .map(([name, amount]) => ({
        name,
        amount,
        color: CATEGORY_COLORS[name] || CATEGORY_COLORS['Інше'],
      }))
      .sort((a, b) => b.amount - a.amount);

    // 5. Налаштування SVG-кільця (радіус = 78, довжина всього кола = 2 * π * R)
    const radius = 78;
    const circumference = 2 * Math.PI * radius;
    // Невеликий білий проміжок між секторами, якщо категорій більше однієї
    const gap = sortedCategories.length > 1 ? 3 : 0;

    // 6. Для кожної категорії вираховуємо довжину її кольорової дуги пропорційно до суми
    let currentOffset = 0;
    const calculatedSegments = sortedCategories.map((cat) => {
      const share = total > 0 ? cat.amount / total : 0; // частка від 0 до 1
      const fullArc = share * circumference; // повна довжина сектора
      const visibleArc = Math.max(fullArc - gap, 0); // видима довжина з урахуванням проміжку

      const segmentData = {
        ...cat,
        // strokeDasharray задає довжину кольорової лінії та порожнього місця після неї
        dashArray: `${visibleArc} ${circumference - visibleArc}`,
        // strokeDashoffset зміщує початок сектора туди, де закінчився попередній
        dashOffset: -currentOffset,
      };

      currentOffset += fullArc;
      return segmentData;
    });

    return {
      segments: calculatedSegments,
      totalExpenses: total,
    };
  }, [selectedMonth]);

  return (
    <section className="expense-breakdown">
      {/* Верхня панель: заголовок зліва, вибір місяця справа */}
      <div className="expense-breakdown__header">
        <h2 className="expense-breakdown__title">Структура витрат</h2>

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

      {/* Якщо за вибраний місяць витрат немає — показуємо повідомлення */}
      {totalExpenses === 0 ? (
        <p className="expense-breakdown__empty">За обраний місяць витрат немає</p>
      ) : (
        <div className="expense-breakdown__content">
          {/* Ліва частина: кругова діаграма (Donut Chart) */}
          <div className="expense-breakdown__chart">
            <svg className="expense-breakdown__svg" viewBox="0 0 200 200">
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

            {/* Загальна сума витрат у центрі кільця */}
            <div className="expense-breakdown__center">
              <span className="expense-breakdown__total">
                {totalExpenses.toLocaleString('uk-UA')} ₴
              </span>
              <span className="expense-breakdown__subtitle">Витрати</span>
            </div>
          </div>

          {/* Права частина: список категорій із кольоровою крапкою та точною сумою */}
          <ul className="expense-breakdown__list">
            {segments.map((item) => (
              <li key={item.name} className="expense-breakdown__item">
                <span className="expense-breakdown__cat">
                  <span
                    className="expense-breakdown__dot"
                    style={{ backgroundColor: item.color }}
                  />
                  {item.name}
                </span>

                <span className="expense-breakdown__amount">
                  {item.amount.toLocaleString('uk-UA')} ₴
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