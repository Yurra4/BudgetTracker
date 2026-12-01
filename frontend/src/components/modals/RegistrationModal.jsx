
import './RegistrationModal.css';

import MoneyMapLogo from '../../assets/icons/MoneyMapLogo.svg';
import ExitLogo from '../../assets/icons/exit.svg';

function RegistrationModal({ onClose }) {

    const handleRegister = (e) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        const name = formData.get('name').trim();
        const email = formData.get('email').trim().toLowerCase();
        const password = formData.get('password');

        // Перевіряємо заповнення полів
        if (!name || !email || !password) {
            alert('Заповніть усі поля!');
            return;
        }

        // Перевіряємо довжину пароля
        if (password.length < 8) {
            alert('Пароль повинен містити щонайменше 8 символів!');
            return;
        }

        // Отримуємо список зареєстрованих користувачів
        const users = JSON.parse(localStorage.getItem('users')) || [];

        // Перевіряємо, чи існує такий email
        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            alert('Користувач із такою поштою вже зареєстрований!');
            return;
        }

        // Створюємо нового користувача
        const newUser = {
            id: Date.now(),
            name: name,
            email: email,
            password: password
        };

        // Додаємо користувача до списку
        users.push(newUser);

        // Зберігаємо всіх користувачів
        localStorage.setItem('users', JSON.stringify(users));

        // Зберігаємо поточного користувача
        localStorage.setItem('currentUser', JSON.stringify({
            id: newUser.id,
            name: newUser.name,
            email: newUser.email
        }));

        alert('Реєстрація успішна!');

        onClose();
    };

    return (
        <div className="registration-overlay">

            <div className="registration-modal">

                <div className='registration-header'>

                    <div className='moneyMap-logo'>
                        <img
                            src={MoneyMapLogo}
                            alt=""
                            className='moneyMap-logo-img'
                        />

                        <span className='MoneyMap-name'>
                            MoneyMap
                        </span>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className='exit-btn'
                    >
                        <img
                            src={ExitLogo}
                            alt="exit"
                            className="exit-logo"
                        />
                    </button>
                </div>

                <h2 className='registration-main-text'>
                    Створіть обліковий запис
                </h2>

                <span className='registration-second-text'>
                    Почніть керувати фінансами разом із MoneyMap.
                </span>

                <form
                    className='registration-labels'
                    onSubmit={handleRegister}
                >

                    <label className='registration-label'>
                        Ім'я
                    </label>

                    <input
                        className='registration-input'
                        type="text"
                        name="name"
                        placeholder="Введіть ваше ім’я"
                    />

                    <label className='registration-label'>
                        Електронна пошта
                    </label>

                    <input
                        className='registration-input'
                        type="email"
                        name="email"
                        placeholder="Введіть електронну адресу"
                    />

                    <label className='registration-label'>
                        Пароль
                    </label>

                    <input
                        className='registration-input'
                        type="password"
                        name="password"
                        placeholder="Створіть надійний пароль"
                    />

                    <span className='registration-form-footer'>
                        Щонайменше 8 символів
                    </span>

                    <button
                        type="submit"
                        className='registration-submit-btn'
                    >
                        Зареєструватися
                    </button>

                </form>

            </div>

        </div>
    );
}

export default RegistrationModal;