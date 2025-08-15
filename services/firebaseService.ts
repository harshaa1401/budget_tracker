import { Transaction, TransactionType, ExpenseCategory } from '../types';

const TRANSACTIONS_KEY = 'budget-tracker-transactions';

const simulateDelay = <T,>(data: T): Promise<T> => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(data);
        }, 300); // Simulate network latency
    });
};

// Seed with some initial data if none exists
const getInitialData = (): Transaction[] => {
    const data = localStorage.getItem(TRANSACTIONS_KEY);
    if (data) {
        return JSON.parse(data);
    }
    const initialTransactions: Transaction[] = [
        { id: '1', description: 'Salary', amount: 3000, type: TransactionType.INCOME, category: null, date: new Date(new Date().setDate(1)).toISOString() },
        { id: '2', description: 'Rent', amount: 1200, type: TransactionType.EXPENSE, category: ExpenseCategory.HOUSING, date: new Date(new Date().setDate(2)).toISOString() },
        { id: '3', description: 'Groceries', amount: 250, type: TransactionType.EXPENSE, category: ExpenseCategory.FOOD, date: new Date(new Date().setDate(3)).toISOString() },
        { id: '4', description: 'Gas', amount: 60, type: TransactionType.EXPENSE, category: ExpenseCategory.TRANSPORT, date: new Date(new Date().setDate(5)).toISOString() },
    ];
    localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(initialTransactions));
    return initialTransactions;
};


export const getTransactions = async (): Promise<Transaction[]> => {
    const transactions = getInitialData();
    return simulateDelay(transactions);
};

export const addTransaction = async (transaction: Omit<Transaction, 'id' | 'date'>): Promise<Transaction> => {
    const transactions = await getTransactions();
    const newTransaction: Transaction = {
        ...transaction,
        id: new Date().getTime().toString(),
        date: new Date().toISOString(),
    };
    const updatedTransactions = [...transactions, newTransaction];
    localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(updatedTransactions));
    return simulateDelay(newTransaction);
};

export const deleteTransaction = async (id: string): Promise<void> => {
    let transactions = await getTransactions();
    transactions = transactions.filter(t => t.id !== id);
    localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
    return simulateDelay(undefined);
};