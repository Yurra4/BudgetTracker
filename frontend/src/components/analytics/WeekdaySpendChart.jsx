import { useState, useMemo, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { useCurrency } from '../../context/CurrencyContext.jsx';
import './WeekdaySpendChart.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const WEEKDAYS_SHORT = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'];
const WEEKDAYS_FULL = [
  'Понеділок',
  'Вівторок',
  'Середа',
  'Четвер',
  'П’ятниця',
  'Субота',
  'Неділя',
];

function WeekdaySpendChart({ transactions }) {
  const { convertFromUAH, formatMoney, symbol } = useCurrency();

  const [isDark, setIsDark] = useState(
    () => (localStorage.getItem('app_theme') || 'light') === 'dark'
  );

  useEffect(() => {
    const handleThemeChange = () => {
      setIsDark(document.documentElement.getAttribute('data-theme') === 'dark');
    };

    window.addEventListener('themeChanged', handleThemeChange);
    return () => window.removeEventListener('themeChanged', handleThemeChange);
  }, []);

  const { totals, maxIndex, maxAmount } = useMemo(() => {
    const sums = [0, 0, 0, 0, 0, 0, 0];

    transactions.forEach((tx) => {
      const isIncome =
        tx.type === 'income' ||
        tx.type === 'Надходження' ||
        (tx.type === undefined && Number(tx.amount) > 0);

      if (isIncome) return;

      const date = new Date(tx.date);
      if (isNaN(date)) return;

      const dayIndex = (date.getDay() + 6) % 7;
      const amount = Math.abs(Number(tx.amount ?? tx.sum ?? 0));
      sums[dayIndex] += amount;
    });

    let peakIdx = -1;
    let peakVal = 0;
    sums.forEach((val, idx) => {
      if (val > peakVal) {
        peakVal = val;
        peakIdx = idx;
      }
    });

    return { totals: sums, maxIndex: peakIdx, maxAmount: peakVal };
  }, [transactions]);

  const chartData = useMemo(() => {
    const normalBarColor = isDark ? 'rgba(244, 63, 94, 0.32)' : 'rgba(244, 63, 94, 0.28)';
    const hoverBarColor = isDark ? 'rgba(244, 63, 94, 0.55)' : 'rgba(244, 63, 94, 0.5)';
    const peakBarColor = '#f43f5e';

    return {
      labels: WEEKDAYS_SHORT,
      datasets: [
        {
          label: 'Витрати',
          data: totals.map((val) => Number(convertFromUAH(val).toFixed(2))),
          backgroundColor: totals.map((_, idx) =>
            idx === maxIndex && maxAmount > 0 ? peakBarColor : normalBarColor
          ),
          hoverBackgroundColor: totals.map((_, idx) =>
            idx === maxIndex && maxAmount > 0 ? '#e11d48' : hoverBarColor
          ),
          borderRadius: 8,
          borderSkipped: false,
          maxBarThickness: 38,
        },
      ],
    };
  }, [totals, maxIndex, maxAmount, isDark, convertFromUAH]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: isDark ? '#0f172a' : '#1e293b',
        borderColor: isDark ? '#334155' : 'transparent',
        borderWidth: isDark ? 1 : 0,
        titleColor: '#94a3b8',
        bodyColor: '#ffffff',
        padding: 12,
        cornerRadius: 10,
        displayColors: false,
        callbacks: {
          title: (items) => WEEKDAYS_FULL[items[0].dataIndex],
          label: (ctx) => `Витрачено: ${formatMoney(totals[ctx.dataIndex])}`,
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        border: {
          display: false,
        },
        ticks: {
          color: '#94a3b8',
          font: { size: 12, weight: '500' },
        },
      },
      y: {
        beginAtZero: true,
        border: {
          display: false,
        },
        grid: {
          color: isDark ? 'rgba(148, 163, 184, 0.12)' : '#f1f5f9',
        },
        ticks: {
          color: '#94a3b8',
          font: { size: 12 },
          callback: (value) => `${value.toLocaleString('uk-UA')} ${symbol}`,
        },
      },
    },
  };

  return (
    <div className="weekday-chart-card">
      <div className="weekday-chart-card__header">
        <div>
          <h2 className="weekday-chart-card__title">Витрати по днях тижня</h2>
          <p className="weekday-chart-card__subtitle">
            У які дні ви витрачаєте найбільше коштів
          </p>
        </div>

        {maxIndex !== -1 && maxAmount > 0 && (
          <span className="weekday-chart-card__peak">
            Пік: {WEEKDAYS_FULL[maxIndex]}
          </span>
        )}
      </div>

      <div className="weekday-chart-card__canvas">
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
}

export default WeekdaySpendChart;