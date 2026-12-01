import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CurrencyContext = createContext(null);

const CURRENCY_META = {
  UAH: { code: 'UAH', symbol: '₴', label: 'UAH (₴)' },
  USD: { code: 'USD', symbol: '$', label: 'USD ($)' },
  EUR: { code: 'EUR', symbol: '€', label: 'EUR (€)' },
};

// Резервні курси на випадок, якщо API НБУ тимчасово недоступне
const FALLBACK_RATES = {
  UAH: 1,
  USD: 41.5,
  EUR: 44.8,
};

const STORAGE_CURRENCY_KEY = 'app_currency';
const STORAGE_RATES_KEY = 'app_currency_rates';

export function CurrencyProvider({ children }) {
  const [currency, setCurrencyState] = useState(() => {
    const saved = localStorage.getItem(STORAGE_CURRENCY_KEY);
    return CURRENCY_META[saved] ? saved : 'UAH';
  });

  const [rates, setRates] = useState(() => {
    try {
      const cached = JSON.parse(localStorage.getItem(STORAGE_RATES_KEY));
      if (cached?.USD && cached?.EUR) return cached;
    } catch {
      // ігноруємо пошкоджений кеш
    }
    return FALLBACK_RATES;
  });

  // Підтягуємо актуальний курс USD та EUR з відкритого API НБУ
  useEffect(() => {
    let isMounted = true;

    async function fetchNbuRates() {
      try {
        const res = await fetch(
          'https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?json'
        );
        if (!res.ok) return;

        const data = await res.json();
        const usd = data.find((item) => item.cc === 'USD')?.rate;
        const eur = data.find((item) => item.cc === 'EUR')?.rate;

        if (isMounted && usd && eur) {
          const updated = {
            UAH: 1,
            USD: Number(usd.toFixed(2)),
            EUR: Number(eur.toFixed(2)),
          };
          setRates(updated);
          localStorage.setItem(STORAGE_RATES_KEY, JSON.stringify(updated));
        }
      } catch {
        // Якщо офлайн — залишаються кешовані або резервні курси
      }
    }

    fetchNbuRates();
    return () => {
      isMounted = false;
    };
  }, []);

  const setCurrency = useCallback((nextCode) => {
    if (!CURRENCY_META[nextCode]) return;
    setCurrencyState(nextCode);
    localStorage.setItem(STORAGE_CURRENCY_KEY, nextCode);
  }, []);

  // Конвертація з базової UAH у поточну валюту
  const convertFromUAH = useCallback(
    (amountUAH) => {
      const num = Number(amountUAH) || 0;
      const rate = rates[currency] || 1;
      return num / rate;
    },
    [currency, rates]
  );

  // Конвертація з поточної валюти назад у UAH (для форм вводу бюджетів/цілей)
  const convertToUAH = useCallback(
    (amountInCurrency) => {
      const num = Number(amountInCurrency) || 0;
      const rate = rates[currency] || 1;
      return Math.round(num * rate);
    },
    [currency, rates]
  );

  // Форматування суми (наприклад: "15 000 ₴" або "$361.45")
  const formatMoney = useCallback(
    (amountUAH, options = {}) => {
      const { showSign = false, decimals } = options;
      const converted = convertFromUAH(amountUAH);
      const isNegative = converted < 0;
      const absValue = Math.abs(converted);

      const maxDigits =
        decimals !== undefined ? decimals : currency === 'UAH' ? 0 : 2;

      const formattedNumber = absValue.toLocaleString('uk-UA', {
        minimumFractionDigits: 0,
        maximumFractionDigits: maxDigits,
      });

      const sign = isNegative ? '- ' : showSign && converted > 0 ? '+ ' : '';
      const { symbol } = CURRENCY_META[currency];

      if (currency === 'USD') {
        return `${sign}${symbol}${formattedNumber}`;
      }
      return `${sign}${formattedNumber} ${symbol}`;
    },
    [currency, convertFromUAH]
  );

  const value = {
    currency,
    setCurrency,
    symbol: CURRENCY_META[currency].symbol,
    currencies: Object.values(CURRENCY_META),
    rates,
    convertFromUAH,
    convertToUAH,
    formatMoney,
  };

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error('useCurrency має викликатися всередині <CurrencyProvider>');
  }
  return ctx;
}