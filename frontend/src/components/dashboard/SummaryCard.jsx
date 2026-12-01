import React from 'react';
import { useCurrency } from '../../context/CurrencyContext.jsx';
import './SummaryCard.css';

const SummaryCard = ({
  title,
  amount,
  period = 'за цей місяць',
  percentage,
  isPositive,
  variant = 'income',
  icon,
}) => {
  const { formatMoney } = useCurrency();

  return (
    <div className={`summary-card summary-card--${variant}`}>
      <div className={`summary-card__icon summary-card__icon--${variant}`}>
        {icon}
      </div>

      <div className="summary-card__info">
        <span className="summary-card__title">{title}</span>

        <div className="summary-card__row">
          <h3 className="summary-card__amount">
            {formatMoney(amount)}
          </h3>

          {percentage !== undefined && (
            <span
              className={`summary-card__badge ${
                isPositive
                  ? 'summary-card__badge--positive'
                  : 'summary-card__badge--negative'
              }`}
            >
              {isPositive ? '↑' : '↓'} {percentage}%
            </span>
          )}
        </div>

        <span className="summary-card__period">{period}</span>
      </div>
    </div>
  );
};

export default SummaryCard;