const STORAGE_KEY = 'transactions';

export const getTransactions = () => {
    const transactions = localStorage.getItem(STORAGE_KEY);

    return transactions ? JSON.parse(transactions) : [];
};

export const saveTransactions = (transactions) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
};

export const addTransaction = (transaction) => {
    const transactions = getTransactions();

    transactions.push(transaction);

    saveTransactions(transactions);
};