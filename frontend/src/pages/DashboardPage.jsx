
import { useState } from 'react';

import SummaryCard from "../components/dashboard/SummaryCard";
import IncomeExpenseChart from "../components/dashboard/IncomeExpenseChart";
import AddTransactionModal from "../components/dashboard/AddTransactionModal";
import TransactionModalWindow from "../components/modals/TransactionModalWindow";
import ExpenseBreakdown from "../components/dashboard/ExpenseBreakdown.jsx";
import RecentTransactions from "../components/dashboard/RecentTransactions.jsx";

import { getTransactions } from '../utils/transactionStorage';

import arrowUpIcon from './../assets/icons/arrow_up.svg';
import arrowDownIcon from './../assets/icons/arrow_down.svg';
import walletIcon from './../assets/icons/wallet_logo.svg';

import './DashboardPage.css';

// Отримуємо транзакції тільки поточного користувача
const getCurrentUserTransactions = () => {

    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    // Якщо користувач не увійшов — повертаємо порожній масив
    if (!currentUser) {
        return [];
    }

    // Отримуємо всі транзакції з localStorage
    const allTransactions = getTransactions();

    // Залишаємо тільки транзакції поточного користувача
    return allTransactions.filter(transaction =>
        String(transaction.userId) === String(currentUser.id)
    );
};

function DashboardPage() {

    const [isModalOpen, setIsModalOpen] = useState(false);

    // Зберігаємо транзакції поточного користувача у стані React
    const [transactions, setTransactions] = useState(
        getCurrentUserTransactions
    );

    // Закриваємо модальне вікно та оновлюємо список транзакцій
    const handleCloseModal = () => {

        setIsModalOpen(false);

        // Повторно отримуємо актуальні транзакції з localStorage
        setTransactions(getCurrentUserTransactions());
    };

    // Рахуємо загальну суму доходів
    const totalIncome = transactions
        .filter(transaction => transaction.type === 'income')
        .reduce((sum, transaction) => sum + Number(transaction.amount || 0), 0);

    // Рахуємо загальну суму витрат
    const totalExpense = transactions
        .filter(transaction => transaction.type === 'expense')
        .reduce((sum, transaction) => sum + Number(transaction.amount || 0), 0);

    // Баланс = доходи - витрати
    const totalBalance = totalIncome - totalExpense;

    return (
        <>
            <div className="Dashboard-page">

                <h1>ГОЛОВНА</h1>

                <div className="dashboard-top">

                    <div className="summary-cards">

                        {/* Картка загальних доходів */}
                        <SummaryCard
                            title="Доходи"
                            amount={totalIncome}
                            variant="income"
                            icon={<img src={arrowUpIcon} alt="Доходи" />}
                        />

                        {/* Картка загальних витрат */}
                        <SummaryCard
                            title="Витрати"
                            amount={totalExpense}
                            variant="expense"
                            icon={<img src={arrowDownIcon} alt="Витрати" />}
                        />

                        {/* Картка балансу */}
                        <SummaryCard
                            title="Баланс"
                            amount={totalBalance}
                            variant="balance"
                            icon={<img src={walletIcon} alt="Баланс" />}
                        />

                    </div>

                    <AddTransactionModal
                        onClick={() => setIsModalOpen(true)}
                    />

                </div>
            </div>

            <div className="dashboard-middle">

                {/* Передаємо транзакції в графік */}
                <IncomeExpenseChart transactions={transactions} />

                {/* Передаємо транзакції в кругову діаграму */}
                <ExpenseBreakdown transactions={transactions} />

            </div>

            {/* Останні 5 транзакцій */}
            <RecentTransactions transactions={transactions} />

            {/* Модальне вікно додавання транзакції */}
            {isModalOpen && (
                <TransactionModalWindow
                    onClose={handleCloseModal}
                />
            )}

        </>
    );
}

export default DashboardPage;
