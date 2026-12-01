import { useState } from 'react';
import { useCurrency } from '../../context/CurrencyContext.jsx';

import './Header.css';
import Avatar from '../../assets/icons/avatar.svg';
import registrationButton from '../../assets/icons/registrationButton.svg';

import RegistrationModal from '../modals/RegistrationModal.jsx';

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);
    const { currency, setCurrency, currencies, rates } = useCurrency();

    return (
        <>
            <header>
                <div className="user_registration">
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
                                <button className="dropdown-item">
                                    Увійти
                                </button>

                                <button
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