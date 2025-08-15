import React from 'react';
import { Transaction, TransactionType } from '../types';
import { ArrowUpCircleIcon, ArrowDownCircleIcon, BanknotesIcon } from './icons/Icons';

interface SummaryProps {
  transactions: Transaction[];
}

const Summary: React.FC<SummaryProps> = ({ transactions }) => {
  const totalIncome = transactions
    .filter((t) => t.type === TransactionType.INCOME)
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === TransactionType.EXPENSE)
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl flex items-center space-x-4 shadow-lg">
        <ArrowUpCircleIcon className="h-10 w-10 text-green-400" />
        <div>
          <p className="text-sm text-slate-400">Total Income</p>
          <p className="text-2xl font-bold text-green-400">{formatCurrency(totalIncome)}</p>
        </div>
      </div>
      <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl flex items-center space-x-4 shadow-lg">
        <ArrowDownCircleIcon className="h-10 w-10 text-red-400" />
        <div>
          <p className="text-sm text-slate-400">Total Expense</p>
          <p className="text-2xl font-bold text-red-400">{formatCurrency(totalExpense)}</p>
        </div>
      </div>
      <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl flex items-center space-x-4 shadow-lg">
        <BanknotesIcon className="h-10 w-10 text-cyan-400" />
        <div>
          <p className="text-sm text-slate-400">Balance</p>
          <p className={`text-2xl font-bold ${balance >= 0 ? 'text-cyan-400' : 'text-red-400'}`}>
            {formatCurrency(balance)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Summary;