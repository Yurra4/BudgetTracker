import { useState } from 'react';

import SummaryCard from "../components/dashboard/SummaryCard";
import IncomeExpenseChart from "../components/dashboard/IncomeExpenseChart";
import AddTransactionModal from "../components/dashboard/AddTransactionModal";
import TransactionModalWindow from "../components/modals/TransactionModalWindow";
import ExpenseBreakdown from "../components/dashboard/ExpenseBreakdown.jsx"

import CloseTransactionBtn from "./../assets/icons/x.svg"

import './DashboardPage.css';

function DashboardPage() {

    const [isModalOpen, setIsModalOpen] = useState(false);

    return (        

        <>
        <div className="Dashboard-page">
            <h1>ГОЛОВНА</h1>
            <div className="dashboard-top">
                <div className="summary-cards">
                    <SummaryCard
                        title="Доходи"
                        amount={15000}
                        percentage={12}
                        isPositive={true}
                        variant="income"
                    />

                    <SummaryCard
                        title="Витрати"
                        amount={6500}
                        percentage={5}
                        isPositive={false}
                        variant="expense"
                    />

                    <SummaryCard
                        title="Баланс"
                        amount={8500}
                        variant="balance"
                    />

                </div>
                
                   <AddTransactionModal
                        onClick={() => setIsModalOpen(true)}
                   />

            </div>
        </div>

        <div className="dashboard-middle">
            <IncomeExpenseChart></IncomeExpenseChart> 
            <ExpenseBreakdown></ExpenseBreakdown>
        </div>

        {isModalOpen && (
            <TransactionModalWindow
                onClose={() => setIsModalOpen(false)}
            />
        )}

        </>
    );
}

export default DashboardPage;