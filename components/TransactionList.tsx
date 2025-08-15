import React from 'react';
import { Transaction, TransactionType } from '../types';
import { TrashIcon, ArrowUpIcon, ArrowDownIcon } from './icons/Icons';

interface TransactionListProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: string) => void;
}

const TransactionItem: React.FC<{ transaction: Transaction; onDelete: (id: string) => void }> = ({ transaction, onDelete }) => {
  const isIncome = transaction.type === TransactionType.INCOME;
  const amountColor = isIncome ? 'text-green-400' : 'text-red-400';
  const Icon = isIncome ? ArrowUpIcon : ArrowDownIcon;

  return (
    <li className="flex items-center justify-between p-3 hover:bg-slate-700/50 rounded-lg transition-colors duration-200">
      <div className="flex items-center space-x-4">
        <div className={`p-2 rounded-full ${isIncome ? 'bg-green-500/10' : 'bg-red-500/10'}`}>
          <Icon className={`h-5 w-5 ${isIncome ? 'text-green-400' : 'text-red-400'}`} />
        </div>
        <div>
          <p className="font-semibold text-white">{transaction.description}</p>
          <p className="text-sm text-slate-400">
            {new Date(transaction.date).toLocaleDateString()}
            {transaction.category && ` • ${transaction.category}`}
          </p>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <p className={`font-bold ${amountColor}`}>
          {isIncome ? '+' : '-'} ${transaction.amount.toFixed(2)}
        </p>
        <button
          onClick={() => onDelete(transaction.id)}
          className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-full transition-colors"
          aria-label="Delete transaction"
        >
          <TrashIcon className="h-5 w-5" />
        </button>
      </div>
    </li>
  );
};


const TransactionList: React.FC<TransactionListProps> = ({ transactions, onDeleteTransaction }) => {
  if (transactions.length === 0) {
    return <p className="text-center text-slate-400 mt-4">No transactions yet. Add one to get started!</p>;
  }

  const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <ul className="space-y-2">
      {sortedTransactions.map((transaction) => (
        <TransactionItem key={transaction.id} transaction={transaction} onDelete={onDeleteTransaction} />
      ))}
    </ul>
  );
};

export default TransactionList;