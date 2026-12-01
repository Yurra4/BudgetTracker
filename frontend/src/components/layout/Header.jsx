import { useState } from 'react';
import { useCurrency } from '../../context/CurrencyContext.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';

import './Header.css';
import Avatar from '../../assets/icons/avatar.svg';
import registrationButton from '../../assets/icons/registrationButton.svg';

import RegistrationModal from '../modals/RegistrationModal.jsx';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);
  const { currency, setCurrency, currencies, rates } = useCurrency();
  const { isDark, toggleTheme } = useTheme();

  return (
    <>
      <header>
        <div className="user_registration">
          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label="Перемкнути тему оформлення"
            className="header__theme-toggle"
            onClick={toggleTheme}
            title={isDark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'}
          >
            <span className="header__theme-icon">{isDark ? '🌙' : '☀️'}</span>
            <span className="header__theme-label">
              {isDark ? 'Темна' : 'Світла'}
            </span>
          </button>

          <select
            className="header__currency-select"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            title={`Курс НБУ: 1 USD = ${rates.USD} ₴ | 1 EUR = ${rates.EUR} ₴`}
          >
            {currencies.map((item) => (
              <option key={item.code} value={item.code}>
                {item.code} ({item.symbol})
              </option>
            ))}
          </select>

          <img
            src={Avatar}
            alt="avatar"
            className="user_profile__photo"
          />

          <span className="user_name">Name</span>

          <div className="registration-menu">
            <button
              type="button"
              className="registration-button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <img
                className="registrationButton"
                src={registrationButton}
                alt="registration"
              />
            </button>

            {isMenuOpen && (
              <div className="registration-dropdown">
                <button type="button" className="dropdown-item">
                  Увійти
                </button>

                <button
                  type="button"
                  className="dropdown-item"
                  onClick={() => {
                    setIsRegistrationOpen(true);
                    setIsMenuOpen(false);
                  }}
                >
                  Зареєструватись
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {isRegistrationOpen && (
        <RegistrationModal
          onClose={() => setIsRegistrationOpen(false)}
        />
      )}
    </>
  );
}

export default Header;