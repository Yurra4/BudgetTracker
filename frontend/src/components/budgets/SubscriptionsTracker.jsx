import { useState, useMemo } from 'react';
import { useCurrency } from '../../context/CurrencyContext.jsx';
import './SubscriptionsTracker.css';

const STORAGE_KEY = 'app_subscriptions';

const DEFAULT_SUBSCRIPTIONS = [
  {
    id: 'sub-spotify',
    name: 'Spotify Premium',
    category: 'Музика',
    amount: 199,
    billingDay: 5,
    active: true,
    color: '#10b981',
  },
  {
    id: 'sub-internet',
    name: 'Домашній інтернет',
    category: 'Зв’язок',
    amount: 350,
    billingDay: 1,
    active: true,
    color: '#3b82f6',
  },
  {
    id: 'sub-youtube',
    name: 'YouTube Premium',
    category: 'Розваги',
    amount: 149,
    billingDay: 14,
    active: true,
    color: '#f43f5e',
  },
  {
    id: 'sub-gym',
    name: 'Абонемент у спортзал',
    category: 'Спорт',
    amount: 1200,
    billingDay: 20,
    active: true,
    color: '#8b5cf6',
  },
];

const SUB_COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ec4899', '#14b8a6'];

function getDaysUntilBilling(billingDay) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const daysInThisMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const targetDayThisMonth = Math.min(billingDay, daysInThisMonth);
  let nextDate = new Date(now.getFullYear(), now.getMonth(), targetDayThisMonth);

  if (nextDate < today) {
    const daysInNextMonth = new Date(now.getFullYear(), now.getMonth() + 2, 0).getDate();
    const targetDayNextMonth = Math.min(billingDay, daysInNextMonth);
    nextDate = new Date(now.getFullYear(), now.getMonth() + 1, targetDayNextMonth);
  }

  const diffMs = nextDate - today;
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

function getDaysLabel(days) {
  if (days === 0) return 'Сьогодні';
  if (days === 1) return 'Завтра';
  if (days >= 2 && days <= 4) return `Через ${days} дні`;
  return `Через ${days} днів`;
}

function SubscriptionsTracker() {
  const { formatMoney, convertToUAH, symbol } = useCurrency();

  const [subscriptions, setSubscriptions] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch {
      // ігноруємо пошкоджені дані
    }
    return DEFAULT_SUBSCRIPTIONS;
  });

  const [name, setName] = useState('');
  const [category, setCategory] = useState('Розваги');
  const [amount, setAmount] = useState('');
  const [billingDay, setBillingDay] = useState('1');

  const saveSubscriptions = (next) => {
    setSubscriptions(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const enrichedSubs = useMemo(() => {
    return subscriptions
      .map((sub) => ({
        ...sub,
        daysLeft: getDaysUntilBilling(sub.billingDay),
      }))
      .sort((a, b) => {
        if (a.active !== b.active) return a.active ? -1 : 1;
        return a.daysLeft - b.daysLeft;
      });
  }, [subscriptions]);

  const summary = useMemo(() => {
    const activeSubs = enrichedSubs.filter((s) => s.active);
    const monthlyTotal = activeSubs.reduce((acc, s) => acc + s.amount, 0);
    const yearlyTotal = monthlyTotal * 12;
    const nearest = activeSubs[0] || null;

    return {
      monthlyTotal,
      yearlyTotal,
      activeCount: activeSubs.length,
      totalCount: enrichedSubs.length,
      nearest,
    };
  }, [enrichedSubs]);

  const handleAddSubscription = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    const parsedAmount = Number(amount);
    const parsedDay = Math.min(31, Math.max(1, Number(billingDay) || 1));

    if (!trimmed || !parsedAmount || parsedAmount <= 0) return;

    const newSub = {
      id: `sub-${Date.now()}`,
      name: trimmed,
      category: category.trim() || 'Інше',
      amount: convertToUAH(parsedAmount),
      billingDay: parsedDay,
      active: true,
      color: SUB_COLORS[subscriptions.length % SUB_COLORS.length],
    };

    saveSubscriptions([newSub, ...subscriptions]);
    setName('');
    setAmount('');
    setBillingDay('1');
  };

  const handleToggleActive = (id) => {
    const updated = subscriptions.map((s) =>
      s.id === id ? { ...s, active: !s.active } : s
    );
    saveSubscriptions(updated);
  };

  const handleDelete = (id) => {
    saveSubscriptions(subscriptions.filter((s) => s.id !== id));
  };

  return (
    <div className="subs-tracker">
      {/* Верхнє зведення */}
      <div className="subs-summary-grid">
        <div className="subs-stat-card">
          <span className="subs-stat-card__label">Витрати на місяць</span>
          <strong className="subs-stat-card__value">
            {formatMoney(summary.monthlyTotal)}
          </strong>
          <span className="subs-stat-card__sub">
            Лише активні підписки
          </span>
        </div>

        <div className="subs-stat-card">
          <span className="subs-stat-card__label">Витрати за рік</span>
          <strong className="subs-stat-card__value subs-stat-card__value--warning">
            {formatMoney(summary.yearlyTotal)}
          </strong>
          <span className="subs-stat-card__sub">
            При поточних тарифах
          </span>
        </div>

        <div className="subs-stat-card">
          <span className="subs-stat-card__label">Активні підписки</span>
          <strong className="subs-stat-card__value">
            {summary.activeCount} з {summary.totalCount}
          </strong>
          <span className="subs-stat-card__sub">
            {summary.nearest
              ? `Найближча: ${summary.nearest.name} (${getDaysLabel(summary.nearest.daysLeft).toLowerCase()})`
              : 'Немає активних списань'}
          </span>
        </div>
      </div>

      {/* Форма додавання нової підписки */}
      <form className="subs-add-form" onSubmit={handleAddSubscription}>
        <input
          type="text"
          className="subs-add-form__input"
          placeholder="Сервіс (напр. Netflix, iCloud, Київстар)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <select
          className="subs-add-form__input subs-add-form__input--select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Розваги">Розваги</option>
          <option value="Музика">Музика</option>
          <option value="Зв’язок">Зв’язок</option>
          <option value="Спорт">Спорт</option>
          <option value="Сервіси">Сервіси</option>
          <option value="Інше">Інше</option>
        </select>
        <input
          type="number"
          min="1"
          step="any"
          className="subs-add-form__input subs-add-form__input--short"
          placeholder={`Сума/міс (${symbol})`}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <input
          type="number"
          min="1"
          max="31"
          className="subs-add-form__input subs-add-form__input--day"
          placeholder="День (1-31)"
          title="Число місяця, коли відбувається списання"
          value={billingDay}
          onChange={(e) => setBillingDay(e.target.value)}
        />
        <button type="submit" className="subs-add-form__btn">
          + Додати
        </button>
      </form>

      {/* Список підписок */}
      {enrichedSubs.length === 0 ? (
        <div className="subs-empty">
          Поки що немає підписок. Додайте першу регулярну оплату вище!
        </div>
      ) : (
        <div className="subs-list">
          {enrichedSubs.map((sub) => {
            const isSoon = sub.active && sub.daysLeft <= 3;

            return (
              <div
                key={sub.id}
                className={`sub-card ${!sub.active ? 'sub-card--paused' : ''}`}
              >
                <div className="sub-card__left">
                  <div
                    className="sub-card__avatar"
                    style={{ backgroundColor: sub.color }}
                  >
                    {sub.name.charAt(0).toUpperCase()}
                  </div>

                  <div className="sub-card__info">
                    <div className="sub-card__name-row">
                      <h3 className="sub-card__name">{sub.name}</h3>
                      <span className="sub-card__category">{sub.category}</span>
                      {!sub.active && (
                        <span className="sub-card__badge sub-card__badge--paused">
                          На паузі
                        </span>
                      )}
                      {isSoon && (
                        <span className="sub-card__badge sub-card__badge--soon">
                          {getDaysLabel(sub.daysLeft)}
                        </span>
                      )}
                    </div>

                    <div className="sub-card__schedule">
                      Списання кожного {sub.billingDay}-го числа
                      {sub.active && !isSoon && (
                        <span> • {getDaysLabel(sub.daysLeft)}</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="sub-card__right">
                  <div className="sub-card__price">
                    <strong className="sub-card__amount">
                      {formatMoney(sub.amount)}
                    </strong>
                    <span className="sub-card__period">/ міс</span>
                  </div>

                  <div className="sub-card__actions">
                    <button
                      type="button"
                      className={`sub-card__toggle-btn ${
                        sub.active ? 'sub-card__toggle-btn--active' : ''
                      }`}
                      onClick={() => handleToggleActive(sub.id)}
                    >
                      {sub.active ? 'Пауза' : 'Відновити'}
                    </button>
                    <button
                      type="button"
                      className="sub-card__delete-btn"
                      onClick={() => handleDelete(sub.id)}
                      title="Видалити підписку"
                    >
                      ✕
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

export default SubscriptionsTracker;