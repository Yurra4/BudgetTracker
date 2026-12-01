
// useState потрібен для збереження стану компонента
import { useState } from 'react';

import "./TransactionModalWindow.css";

// НОВЕ: імпортуємо функцію для збереження транзакцій у LocalStorage
import { addTransaction } from '../../utils/transactionStorage';

// Іконки
import CloseTransactionBtn from '../../assets/icons/x.svg';

import products_logo from '../../assets/icons/transactions_logos/products_logo.svg';
import transport_logo from '../../assets/icons/transactions_logos/transport_logo.svg';
import house_logo from '../../assets/icons/transactions_logos/house_logo.svg';
import entertainments_logo from '../../assets/icons/transactions_logos/entertainments_logo.svg';
import shopping_logo from '../../assets/icons/transactions_logos/shopping_logo.svg';
import health_logo from '../../assets/icons/transactions_logos/health_logo.svg';
import restaurants_logo from '../../assets/icons/transactions_logos/restaurants_logo.svg';
import utilityServices_logo from '../../assets/icons/transactions_logos/utilityServices_logo.svg';
import another_logo from '../../assets/icons/transactions_logos/another_logo.svg';

import pencil_logo from '../../assets/icons/transactions_logos/pencil.svg';
import uah_logo from '../../assets/icons/transactions_logos/uah_logo.svg';
import calendar_logo from '../../assets/icons/transactions_logos/calendar_logo.svg';
import date_chose_logo from '../../assets/icons/transactions_logos/date_chose_logo.svg';


function TransactionModalWindow({ onClose }) {

    // Отримання актуальних дат
    const getDate = (daysAgo) => {
        const date = new Date();

        date.setDate(date.getDate() - daysAgo);

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');

        return `${year}-${month}-${day}`;
    };


    // Вибрана готова категорія
    const [selectedCategory, setSelectedCategory] = useState(null);

    // Власна категорія користувача
    const [customCategory, setCustomCategory] = useState('');

    // Сума транзакції
    const [amount, setAmount] = useState('');

    // НОВЕ: тип транзакції — за замовчуванням витрата
    const [transactionType, setTransactionType] = useState('expense');

    // Відкриття списку дат
    const [isDateOpen, setIsDateOpen] = useState(false);

    // Вибрана дата
    const [selectedDate, setSelectedDate] = useState(() => getDate(0));


    // Масив готових категорій
    const categories = [
        { id: 1, title: 'Продукти', logo: products_logo },
        { id: 2, title: 'Транспорт', logo: transport_logo },
        { id: 3, title: 'Житло', logo: house_logo },
        { id: 4, title: 'Розваги', logo: entertainments_logo },
        { id: 5, title: 'Покупки', logo: shopping_logo },
        { id: 6, title: "Здоров'я", logo: health_logo },
        { id: 7, title: 'Кафе та ресторани', logo: restaurants_logo },
        { id: 8, title: 'Комунальні послуги', logo: utilityServices_logo },
        { id: 9, title: 'Інше', logo: another_logo }
    ];


    // НОВЕ: функція, яка виконується після натискання «Зберегти»
    const handleSave = () => {

        // Отримуємо дані поточного користувача з LocalStorage
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));

        // Перевіряємо, чи користувач увійшов у систему
        if (!currentUser) {
            alert('Спочатку увійдіть у свій акаунт!');
            return;
        }

        // Визначаємо назву категорії: власна або вибрана зі списку
        const category = customCategory.trim()
            ? customCategory.trim()
            : categories.find(item => item.id === selectedCategory)?.title;

        // Перевіряємо, чи вибрана категорія
        if (!category) {
            alert('Оберіть або введіть категорію!');
            return;
        }

        // Перевіряємо, чи введена правильна сума
        if (!amount || !Number.isFinite(Number(amount)) || Number(amount) <= 0) {
            alert('Введіть правильну суму!');
            return;
        }

        // НОВЕ: створюємо об'єкт із даними нової транзакції
        const newTransaction = {
            id: Date.now(),
            userId: currentUser.id, // ID користувача, якому належить транзакція
            title: category,
            amount: Number(amount),
            type: transactionType, // income або expense
            category: category,
            date: selectedDate
        };

        // Зберігаємо нову транзакцію в LocalStorage
        addTransaction(newTransaction);

        // Закриваємо модальне вікно після збереження
        onClose();
    };


    return (
        <div className="modal-overlay">

            <div className="modal-window">

                {/* Заголовок і кнопка закриття */}
                <div className="modal-header">

                    <h2>Додати транзакцію</h2>

                    <button
                        className="modal-close"
                        onClick={onClose}
                    >
                        <img
                            src={CloseTransactionBtn}
                            className="modal-close-img"
                            alt="Закрити"
                        />
                    </button>

                </div>


                


                {/* Готові категорії */}
                <div className="categories-grid">

                    {categories.map((category) => (

                        <button
                            key={category.id}

                            // Виділяємо вибрану категорію
                            className={`category-item ${
                                selectedCategory === category.id ? 'selected' : ''
                            }`}

                            type="button"

                            onClick={() => {
                                setSelectedCategory(category.id);
                                setCustomCategory(''); // Очищаємо власну категорію
                            }}
                        >

                            <img src={category.logo} alt="logo" />

                            <span>{category.title}</span>

                        </button>

                    ))}

                </div>


                {/* Введення власної категорії */}
                <div className="custom-category">

                    <img src={pencil_logo} alt="" />

                    <input
                        type="text"
                        placeholder="Вказати самостійно"
                        className="custom-category-input"

                        value={customCategory}

                        onChange={(e) => {
                            setCustomCategory(e.target.value);
                            setSelectedCategory(null); // Скидаємо готову категорію
                        }}
                    />

                </div>
                
                {/* НОВЕ: вибір типу транзакції */}
                <div className="transaction-type">

                    <button
                        type="button"
                        className={transactionType === 'expense' ? 'selected' : ''}
                        onClick={() => setTransactionType('expense')}
                    >
                        Витрата
                    </button>

                    <button
                        type="button"
                        className={transactionType === 'income' ? 'selected' : ''}
                        onClick={() => setTransactionType('income')}
                    >
                        Дохід
                    </button>

                </div>

                {/* Введення суми */}
                <div>

                    <span className="amount-field">Сума</span>

                    <div className="amount">

                        <img src={uah_logo} alt="" />

                        <input
                            type="number"
                            placeholder="Введіть суму"
                            className="input-amount"

                            value={amount}

                            onChange={(e) => setAmount(e.target.value)}
                        />

                    </div>

                </div>


                {/* Вибір дати */}
                <div>

                    <span className="date-field">Дата</span>

                    <div className="date">

                        <img src={calendar_logo} alt="" />

                        <input
                            type="text"
                            placeholder="Оберіть дату"
                            className="input-date"
                            value={selectedDate}
                            readOnly
                        />

                        <button
                            type="button"
                            className="chose-date"
                            onClick={() => setIsDateOpen(!isDateOpen)}
                        >
                            <img
                                src={date_chose_logo}
                                alt=""
                                className="chose-date-img-btn"
                            />
                        </button>

                    </div>


                    {/* Випадаючий список дат */}
                    {isDateOpen && (

                        <div className="date-dropdown">

                            <div className="date-dropdown-button">

                                {/* Сьогодні */}
                                <button
                                    type="button"
                                    className={selectedDate === getDate(0) ? 'date-selected' : ''}
                                    onClick={() => {
                                        setSelectedDate(getDate(0));
                                        setIsDateOpen(false);
                                    }}
                                >
                                    Сьогодні ({getDate(0)})
                                </button>

                                {/* Вчора */}
                                <button
                                    type="button"
                                    className={selectedDate === getDate(1) ? 'date-selected' : ''}
                                    onClick={() => {
                                        setSelectedDate(getDate(1));
                                        setIsDateOpen(false);
                                    }}
                                >
                                    Вчора ({getDate(1)})
                                </button>

                                {/* Два дні тому */}
                                <button
                                    type="button"
                                    className={selectedDate === getDate(2) ? 'date-selected' : ''}
                                    onClick={() => {
                                        setSelectedDate(getDate(2));
                                        setIsDateOpen(false);
                                    }}
                                >
                                    2 дні тому ({getDate(2)})
                                </button>

                                {/* Три дні тому */}
                                <button
                                    type="button"
                                    className={selectedDate === getDate(3) ? 'date-selected' : ''}
                                    onClick={() => {
                                        setSelectedDate(getDate(3));
                                        setIsDateOpen(false);
                                    }}
                                >
                                    3 дні тому ({getDate(3)})
                                </button>

                                {/* Вибір довільної дати поки не реалізований */}
                                <button type="button">
                                    Chose date
                                </button>

                            </div>

                        </div>

                    )}

                </div>


                {/* Кнопка збереження транзакції */}
                <div className="modal-footer">

                    <button
                        type="button"
                        className="submit-btn"

                        // НОВЕ: запускаємо функцію збереження
                        onClick={handleSave}
                    >
                        Зберегти
                    </button>

                </div>

            </div>

        </div>
    );
}


// Експортуємо компонент, щоб використовувати його в інших файлах
export default TransactionModalWindow;
