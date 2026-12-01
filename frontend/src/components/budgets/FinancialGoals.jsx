import { useState, useMemo } from 'react';
import { useCurrency } from '../../context/CurrencyContext.jsx';
import './FinancialGoals.css';

const STORAGE_KEY = 'app_financial_goals';

const DEFAULT_GOALS = [
  {
    id: 'goal-laptop',
    title: 'Новий ноутбук',
    target: 35000,
    saved: 18500,
    color: '#3b82f6',
  },
  {
    id: 'goal-emergency',
    title: 'Фінансова подушка',
    target: 50000,
    saved: 24000,
    color: '#10b981',
  },
  {
    id: 'goal-vacation',
    title: 'Відпустка в горах',
    target: 20000,
    saved: 9000,
    color: '#8b5cf6',
  },
];

const GOAL_COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ec4899', '#14b8a6'];

function FinancialGoals() {
  const { formatMoney, convertToUAH, symbol } = useCurrency();

  const [goals, setGoals] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch {
      // ігноруємо пошкоджені дані
    }
    return DEFAULT_GOALS;
  });

  const [title, setTitle] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [initialSaved, setInitialSaved] = useState('');
  const [customTopUps, setCustomTopUps] = useState({});

  const saveGoals = (next) => {
    setGoals(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const summary = useMemo(() => {
    const totalTarget = goals.reduce((acc, g) => acc + g.target, 0);
    const totalSaved = goals.reduce((acc, g) => acc + g.saved, 0);
    const completedCount = goals.filter((g) => g.saved >= g.target).length;
    const percent = totalTarget > 0 ? Math.min(100, Math.round((totalSaved / totalTarget) * 100)) : 0;

    return { totalTarget, totalSaved, completedCount, percent };
  }, [goals]);

  const handleAddGoal = (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    const parsedTarget = Number(targetAmount);
    const parsedInitial = Number(initialSaved) || 0;

    if (!trimmed || !parsedTarget || parsedTarget <= 0) return;

    const newGoal = {
      id: `goal-${Date.now()}`,
      title: trimmed,
      target: convertToUAH(parsedTarget),
      saved: Math.max(0, convertToUAH(parsedInitial)),
      color: GOAL_COLORS[goals.length % GOAL_COLORS.length],
    };

    saveGoals([newGoal, ...goals]);
    setTitle('');
    setTargetAmount('');
    setInitialSaved('');
  };

  const handleTopUpUAH = (id, amountUAH) => {
    if (!amountUAH || amountUAH <= 0) return;

    const updated = goals.map((g) =>
      g.id === id ? { ...g, saved: g.saved + amountUAH } : g
    );
    saveGoals(updated);
  };

  const handleCustomTopUp = (id) => {
    const raw = Number(customTopUps[id]);
    if (!raw || raw <= 0) return;

    handleTopUpUAH(id, convertToUAH(raw));
    setCustomTopUps((prev) => ({ ...prev, [id]: '' }));
  };

  const handleDeleteGoal = (id) => {
    saveGoals(goals.filter((g) => g.id !== id));
  };

  return (
    <div className="financial-goals">
      {/* Верхнє зведення */}
      <div className="goals-summary-grid">
        <div className="goals-stat-card">
          <span className="goals-stat-card__label">Накопичено загалом</span>
          <strong className="goals-stat-card__value goals-stat-card__value--accent">
            {formatMoney(summary.totalSaved)}
          </strong>
          <span className="goals-stat-card__sub">
            {summary.percent}% від загальної мети
          </span>
        </div>

        <div className="goals-stat-card">
          <span className="goals-stat-card__label">Загальна сума цілей</span>
          <strong className="goals-stat-card__value">
            {formatMoney(summary.totalTarget)}
          </strong>
        </div>

        <div className="goals-stat-card">
          <span className="goals-stat-card__label">Виконано цілей</span>
          <strong className="goals-stat-card__value">
            {summary.completedCount} з {goals.length}
          </strong>
          <span className="goals-stat-card__sub">
            Залишилось зібрати: {formatMoney(Math.max(0, summary.totalTarget - summary.totalSaved))}
          </span>
        </div>
      </div>

      {/* Форма створення нової цілі */}
      <form className="goal-add-form" onSubmit={handleAddGoal}>
        <input
          type="text"
          className="goal-add-form__input"
          placeholder="Назва цілі (напр. Авто, Телефон, Курс)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          min="1"
          step="any"
          className="goal-add-form__input goal-add-form__input--short"
          placeholder={`Мета (${symbol})`}
          value={targetAmount}
          onChange={(e) => setTargetAmount(e.target.value)}
        />
        <input
          type="number"
          min="0"
          step="any"
          className="goal-add-form__input goal-add-form__input--short"
          placeholder={`Уже є (${symbol})`}
          value={initialSaved}
          onChange={(e) => setInitialSaved(e.target.value)}
        />
        <button type="submit" className="goal-add-form__btn">
          + Створити ціль
        </button>
      </form>

      {/* Картки цілей */}
      {goals.length === 0 ? (
        <div className="goals-empty">
          Поки що немає фінансових цілей. Додайте першу вище!
        </div>
      ) : (
        <div className="goals-cards-grid">
          {goals.map((goal) => {
            const rawPercent =
              goal.target > 0 ? Math.round((goal.saved / goal.target) * 100) : 0;
            const barWidth = Math.min(rawPercent, 100);
            const isCompleted = goal.saved >= goal.target;
            const remaining = Math.max(0, goal.target - goal.saved);

            return (
              <div
                key={goal.id}
                className={`goal-card ${isCompleted ? 'goal-card--completed' : ''}`}
              >
                <div className="goal-card__header">
                  <div className="goal-card__title-wrap">
                    <span
                      className="goal-card__dot"
                      style={{ backgroundColor: goal.color }}
                    />
                    <h3 className="goal-card__title">{goal.title}</h3>
                    <span
                      className={`goal-card__badge ${
                        isCompleted ? 'goal-card__badge--done' : ''
                      }`}
                    >
                      {isCompleted ? 'Досягнуто ✓' : `${rawPercent}%`}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="goal-card__delete-btn"
                    onClick={() => handleDeleteGoal(goal.id)}
                    title="Видалити ціль"
                  >
                    ✕
                  </button>
                </div>

                <div className="goal-card__amounts">
                  <span className="goal-card__saved">{formatMoney(goal.saved)}</span>
                  <span className="goal-card__target">
                    з {formatMoney(goal.target)}
                  </span>
                </div>

                <div className="goal-card__track">
                  <div
                    className="goal-card__fill"
                    style={{
                      width: `${barWidth}%`,
                      backgroundColor: isCompleted ? '#10b981' : goal.color,
                    }}
                  />
                </div>

                <div className="goal-card__meta">
                  {isCompleted ? (
                    <span className="goal-card__done-text">
                      Ціль повністю закрито!
                    </span>
                  ) : (
                    <span>Залишилось: {formatMoney(remaining)}</span>
                  )}
                </div>

                {/* Швидке поповнення */}
                <div className="goal-card__topup">
                  <div className="goal-card__quick-btns">
                    <button
                      type="button"
                      className="goal-card__quick-btn"
                      onClick={() => handleTopUpUAH(goal.id, 500)}
                    >
                      +{formatMoney(500)}
                    </button>
                    <button
                      type="button"
                      className="goal-card__quick-btn"
                      onClick={() => handleTopUpUAH(goal.id, 1000)}
                    >
                      +{formatMoney(1000)}
                    </button>
                  </div>

                  <div className="goal-card__custom-wrap">
                    <input
                      type="number"
                      min="1"
                      step="any"
                      className="goal-card__custom-input"
                      placeholder={`Сума (${symbol})`}
                      value={customTopUps[goal.id] || ''}
                      onChange={(e) =>
                        setCustomTopUps((prev) => ({
                          ...prev,
                          [goal.id]: e.target.value,
                        }))
                      }
                      onKeyDown={(e) =>
                        e.key === 'Enter' && handleCustomTopUp(goal.id)
                      }
                    />
                    <button
                      type="button"
                      className="goal-card__custom-btn"
                      onClick={() => handleCustomTopUp(goal.id)}
                    >
                      Поповнити
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default FinancialGoals;