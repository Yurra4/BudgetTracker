
import { useState, useEffect } from 'react';

import './Header.css';
import Avatar from '../../assets/icons/avatar.svg';
import registrationButton from '../../assets/icons/registrationButton.svg';

import Avatar from '../../assets/icons/avatar.svg';
import registrationButton from '../../assets/icons/registrationButton.svg';

// Імпортування модального вікна реєстрації
import RegistrationModal from '../modals/RegistrationModal.jsx';

// Імпортування модального вікна входу
import LogInModal from '../modals/LogInModal.jsx';

function Header() {

    // Стан кнопки меню
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Стан модального вікна реєстрації
    const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);

    // Стан модального вікна входу
    const [isLogInOpen, setIsLogInOpen] = useState(false);

    // Отримуємо ім'я користувача з localStorage
    const [userName, setUserName] = useState(() => {

        const currentUser = JSON.parse(localStorage.getItem('currentUser'));

        // Якщо користувач авторизований — повертаємо його ім'я
        return currentUser ? currentUser.name : 'Name';
    });

    // Функція для оновлення імені користувача
    const updateUserName = () => {

        const currentUser = JSON.parse(localStorage.getItem('currentUser'));

        // Оновлюємо ім'я або повертаємо стандартне Name
        setUserName(currentUser ? currentUser.name : 'Name');
    };

    // Оновлюємо ім'я після зміни стану модальних вікон
    useEffect(() => {
        updateUserName();
    }, [isRegistrationOpen, isLogInOpen]);

    return (
        <>

            <header>

                <div className='user_registration'>

                    <img
                        src={Avatar}
                        alt="avatar"
                        className='user_profile__photo'
                    />

                    {/* Відображаємо ім'я користувача */}
                    <span className='user_name'>
                        {userName}
                    </span>

                    <div className='registration-menu'>

                        <button
                            className='registration-button'
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            <img
                                className='registrationButton'
                                src={registrationButton}
                                alt="registration"
                            />
                        </button>

                        {/* Випадаюче меню */}
                        {isMenuOpen && (

                            <div className='registration-dropdown'>

                                <button
                                    className='dropdown-item'
                                    onClick={() => {
                                        setIsLogInOpen(true);
                                        setIsMenuOpen(false);
                                    }}
                                >
                                    Увійти
                                </button>

                                <button
                                    className='dropdown-item'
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

            {/* Модальне вікно реєстрації */}
            {isRegistrationOpen && (
                <RegistrationModal
                    onClose={() => {
                        setIsRegistrationOpen(false);
                        updateUserName();
                    }}
                />
            )}

            {/* Модальне вікно входу */}
            {isLogInOpen && (
                <LogInModal
                    onClose={() => {
                        setIsLogInOpen(false);
                        updateUserName();
                    }}
                />
            )}

        </>
    );
}

export default Header;
