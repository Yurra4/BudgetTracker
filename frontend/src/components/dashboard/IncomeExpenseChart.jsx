import { useState, useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import './IncomeExpenseChart.css';

/* TEST DATA */
import transactions from '../../data/transactions';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

const MONTHS_UA = ['Січ', 'Лют', 'Бер', 'Кві', 'Тра', 'Чер', 'Лип', 'Сер', 'Вер', 'Жов', 'Лис', 'Гру'];

const getDayKey = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const getMonthKey = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;

function IncomeExpenseChart() {
  const [period, setPeriod] = useState('6'); // '1', '3', '6' або '12'

  const chartData = useMemo(() => {
    // Знаходимо найновішу дату серед транзакцій (або поточну)
    let latestDate = new Date();
    const validDates = transactions
      .map((tx) => new Date(tx.date))
      .filter((d) => !isNaN(d));

    if (validDates.length > 0) {
      latestDate = new Date(Math.max(...validDates));
    }

    const buckets = [];
    const bucketMap = {};
    const isDaily = period === '1';

    if (isDaily) {
      // Режим за 1 місяць: групування по днях (останні 30 днів)
      for (let i = 29; i >= 0; i--) {
        const d = new Date(latestDate.getFullYear(), latestDate.getMonth(), latestDate.getDate() - i);
        const key = getDayKey(d);
        const bucket = {
          key,
          label: `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}`,
          income: 0,
          expense: 0,
        };
        buckets.push(bucket);
        bucketMap[key] = bucket;
      }
    } else {
      // Режим за 3, 6 або 12 місяців: групування по місяцях
      const monthsCount = Number(period);
      for (let i = monthsCount - 1; i >= 0; i--) {
        const d = new Date(latestDate.getFullYear(), latestDate.getMonth() - i, 1);
        const key = getMonthKey(d);
        const bucket = {
          key,
          label: MONTHS_UA[d.getMonth()],
          income: 0,
          expense: 0,
        };
        buckets.push(bucket);
        bucketMap[key] = bucket;
      }
    }

    // Розкладаємо транзакції по днях або місяцях
    transactions.forEach((tx) => {
      const date = new Date(tx.date);
      if (isNaN(date)) return;

      const key = isDaily ? getDayKey(date) : getMonthKey(date);
      if (!bucketMap[key]) return;

      const amount = Math.abs(Number(tx.amount ?? tx.sum ?? 0));
      const isIncome =
        tx.type === 'income' ||
        tx.type === 'Надходження' ||
        (tx.type === undefined && Number(tx.amount) > 0);

      if (isIncome) {
        bucketMap[key].income += amount;
      } else {
        bucketMap[key].expense += amount;
      }
    });

    const pointRadius = isDaily ? 2 : 3.5;

    return {
      labels: buckets.map((b) => b.label),
      datasets: [
        {
          label: 'Надходження',
          data: buckets.map((b) => b.income),
          borderColor: '#10b981',
          backgroundColor: (context) => {
            const { ctx, chartArea } = context.chart;
            if (!chartArea) return 'rgba(16, 185, 129, 0.08)';
            const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
            gradient.addColorStop(0, 'rgba(16, 185, 129, 0.14)');
            gradient.addColorStop(1, 'rgba(16, 185, 129, 0.0)');
            return gradient;
          },
          borderWidth: 2,
          tension: 0.4,
          pointRadius,
          pointHoverRadius: 6,
          pointBackgroundColor: '#10b981',
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2,
          fill: true,
        },
        {
          label: 'Витрати',
          data: buckets.map((b) => b.expense),
          borderColor: '#f43f5e',
          backgroundColor: (context) => {
            const { ctx, chartArea } = context.chart;
            if (!chartArea) return 'rgba(244, 63, 94, 0.08)';
            const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
            gradient.addColorStop(0, 'rgba(244, 63, 94, 0.14)');
            gradient.addColorStop(1, 'rgba(244, 63, 94, 0.0)');
            return gradient;
          },
          borderWidth: 2,
          tension: 0.4,
          pointRadius,
          pointHoverRadius: 6,
          pointBackgroundColor: '#f43f5e',
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2,
          fill: true,
        },
      ],
    };
  }, [period]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#1e293b',
        titleColor: '#94a3b8',
        bodyColor: '#ffffff',
        padding: 12,
        cornerRadius: 10,
        usePointStyle: true,
        callbacks: {
          label: (ctx) => ` ${ctx.dataset.label}: ${ctx.parsed.y.toLocaleString('uk-UA')} ₴`,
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
          font: { size: 12 },
          maxTicksLimit: period === '1' ? 10 : undefined,
        },
      },
      y: {
        beginAtZero: true,
        border: {
          display: false,
        },
        grid: {
          color: '#f1f5f9',
        },
        ticks: {
          color: '#94a3b8',
          font: { size: 12 },
          callback: (value) => value.toLocaleString('uk-UA'),
        },
      },
    },
  };

  return (
    <div className="IncomeExpenseChart">
      <div className="chart-header">
        <div className="chart-header-left">
          <h2 className="chart-title">Динаміка доходів і витрат</h2>
          <div className="chart-legend">
            <span className="legend-item">
              <span className="legend-dot income"></span>
              Надходження
            </span>
            <span className="legend-item">
              <span className="legend-dot expense"></span>
              Витрати
            </span>
          </div>
        </div>

        <select
          className="chart-select"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
        >
          <option value="1">Останній місяць</option>
          <option value="3">Останні 3 місяці</option>
          <option value="6">Останні 6 місяців</option>
          <option value="12">Останній рік</option>
        </select>
      </div>

      <div className="chart-canvas-wrapper">
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
}

export default IncomeExpenseChart;