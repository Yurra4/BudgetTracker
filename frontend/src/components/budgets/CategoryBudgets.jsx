import { useState, useMemo } from 'react';
import { useCurrency } from '../../context/CurrencyContext.jsx';
import './CategoryBudgets.css';

const STORAGE_KEY = 'app_category_budgets';

const DEFAULT_BUDGETS = [
  { id: 'food', category: 'Продукти', limit: 6000 },
  { id: 'entertainment', category: 'Розваги', limit: 2000 },
  { id: 'transport', category: 'Транспорт', limit: 1500 },
  { id: 'restaurants', category: 'Ресторани', limit: 2500 },
];

function CategoryBudgets({ transactions }) {
  const { formatMoney, convertFromUAH, convertToUAH, symbol } = useCurrency();

  const [budgets, setBudgets] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch {
      // ігноруємо пошкоджені дані
    }
    return DEFAULT_BUDGETS;
  });

  const [newCategory, setNewCategory] = useState('');
  const [newLimit, setNewLimit] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');

  const saveBudgets = (next) => {
    setBudgets(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  // Рахуємо фактичні витрати по кожній категорії з transactions
  const spentByCategory = useMemo(() => {
    const map = {};

    transactions.forEach((tx) => {
      const isIncome =
        tx.type === 'income' ||
        tx.type === 'Надходження' ||
        (tx.type === undefined && Number(tx.amount) > 0);

      if (isIncome) return;

      const cat = (tx.category || 'Інше').trim();
      const amount = Math.abs(Number(tx.amount ?? tx.sum ?? 0));
      map[cat.toLowerCase()] = (map[cat.toLowerCase()] || 0) + amount;
    });

    return map;
  }, [transactions]);

  // Загальне зведення по всіх лімітах
  const summary = useMemo(() => {
    let totalLimit = 0;
    let totalSpent = 0;

    budgets.forEach((b) => {
      totalLimit += b.limit;
      totalSpent += spentByCategory[b.category.toLowerCase()] || 0;
    });

    const percent = totalLimit > 0 ? Math.round((totalSpent / totalLimit) * 100) : 0;
    return { totalLimit, totalSpent, remaining: totalLimit - totalSpent, percent };
  }, [budgets, spentByCategory]);

  const handleAddBudget = (e) => {
    e.preventDefault();
    const trimmed = newCategory.trim();
    const parsedLimit = Number(newLimit);
    if (!trimmed || !parsedLimit || parsedLimit <= 0) return;

    const limitInUAH = convertToUAH(parsedLimit);
    const existing = budgets.find(
      (b) => b.category.toLowerCase() === trimmed.toLowerCase()
    );

    if (existing) {
      const updated = budgets.map((b) =>
        b.id === existing.id ? { ...b, limit: limitInUAH } : b
      );
      saveBudgets(updated);
    } else {
      const next = [
        ...budgets,
        { id: `budget-${Date.now()}`, category: trimmed, limit: limitInUAH },
      ];
      saveBudgets(next);
    }

    setNewCategory('');
    setNewLimit('');
  };

  const startEdit = (budget) => {
    setEditingId(budget.id);
    const converted = convertFromUAH(budget.limit);
    setEditValue(String(Math.round(converted * 100) / 100));
  };

  const confirmEdit = (id) => {
    const parsed = Number(editValue);
    if (!parsed || parsed <= 0) {
      setEditingId(null);
      return;
    }

    const updated = budgets.map((b) =>
      b.id === id ? { ...b, limit: convertToUAH(parsed) } : b
    );
    saveBudgets(updated);
    setEditingId(null);
  };

  const handleDelete = (id) => {
    saveBudgets(budgets.filter((b) => b.id !== id));
  };

  const getStatusClass = (percent) => {
    if (percent >= 95) return 'danger';
    if (percent >= 70) return 'warning';
    return 'safe';
  };

  return (
    <div className="category-budgets">
      {/* Верхнє зведення */}
      <div className="budgets-summary-grid">
        <div className="budgets-stat-card">
          <span className="budgets-stat-card__label">Загальний ліміт</span>
          <strong className="budgets-stat-card__value">
            {formatMoney(summary.totalLimit)}
          </strong>
        </div>

        <div className="budgets-stat-card">
          <span className="budgets-stat-card__label">Витрачено в категоріях</span>
          <strong className="budgets-stat-card__value">
            {formatMoney(summary.totalSpent)}
          </strong>
          <span className="budgets-stat-card__sub">
            {summary.percent}% від запланованого
          </span>
        </div>

        <div className="budgets-stat-card">
          <span className="budgets-stat-card__label">Залишок ліміту</span>
          <strong
            className={`budgets-stat-card__value ${
              summary.remaining < 0
                ? 'budgets-stat-card__value--danger'
                : 'budgets-stat-card__value--safe'
            }`}
          >
            {formatMoney(summary.remaining)}
          </strong>
        </div>
      </div>

      {/* Форма додавання нового ліміту */}
      <form className="budget-add-form" onSubmit={handleAddBudget}>
        <input
          type="text"
          className="budget-add-form__input"
          placeholder="Категорія (напр. Кафе, Житло, Покупки)"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
        />
        <input
          type="number"
          min="1"
          step="any"
          className="budget-add-form__input budget-add-form__input--amount"
          placeholder={`Ліміт (${symbol})`}
          value={newLimit}
          onChange={(e) => setNewLimit(e.target.value)}
        />
        <button type="submit" className="budget-add-form__btn">
          + Додати ліміт
        </button>
      </form>

      {/* Картки лімітів */}
      <div className="budgets-cards-grid">
        {budgets.map((budget) => {
          const spent = spentByCategory[budget.category.toLowerCase()] || 0;
          const rawPercent =
            budget.limit > 0 ? Math.round((spent / budget.limit) * 100) : 0;
          const barWidth = Math.min(rawPercent, 100);
          const status = getStatusClass(rawPercent);
          const diff = budget.limit - spent;

          return (
            <div key={budget.id} className="budget-card">
              <div className="budget-card__header">
                <div className="budget-card__title-wrap">
                  <h3 className="budget-card__title">{budget.category}</h3>
                  <span className={`budget-card__badge budget-card__badge--${status}`}>
                    {rawPercent}%
                  </span>
                </div>

                <div className="budget-card__actions">
                  {editingId === budget.id ? (
                    <button
                      type="button"
                      className="budget-card__action-btn budget-card__action-btn--save"
                      onClick={() => confirmEdit(budget.id)}
                    >
                      Зберегти
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="budget-card__action-btn"
                      onClick={() => startEdit(budget)}
                    >
                      Змінити
                    </button>
                  )}
                  <button
                    type="button"
                    className="budget-card__action-btn budget-card__action-btn--delete"
                    onClick={() => handleDelete(budget.id)}
                    title="Видалити ліміт"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {editingId === budget.id ? (
                <div className="budget-card__edit-row">
                  <input
                    type="number"
                    min="1"
                    step="any"
                    className="budget-card__edit-input"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && confirmEdit(budget.id)}
                    autoFocus
                  />
                  <span className="budget-card__edit-symbol">{symbol}</span>
                </div>
              ) : (
                <div className="budget-card__amounts">
                  <span className="budget-card__spent">{formatMoney(spent)}</span>
                  <span className="budget-card__limit">
                    з {formatMoney(budget.limit)}
                  </span>
                </div>
              )}

              <div className="budget-card__track">
                <div
                  className={`budget-card__fill budget-card__fill--${status}`}
                  style={{ width: `${barWidth}%` }}
                />
              </div>

              <div className="budget-card__footer">
                {diff >= 0 ? (
                  <span>Залишилось: {formatMoney(diff)}</span>
                ) : (
                  <span className="budget-card__over">
                    Перевищення на {formatMoney(Math.abs(diff))}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CategoryBudgets;