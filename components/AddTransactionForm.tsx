import React, { useState } from 'react';
import { Transaction, TransactionType, ExpenseCategory } from '../types';
import { EXPENSE_CATEGORIES } from '../constants';

interface AddTransactionFormProps {
  onAddTransaction: (transaction: Omit<Transaction, 'id' | 'date'>) => void;
}

const AddTransactionForm: React.FC<AddTransactionFormProps> = ({ onAddTransaction }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);
  const [category, setCategory] = useState<ExpenseCategory>(ExpenseCategory.FOOD);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount) {
      alert('Please fill in all fields.');
      return;
    }
    const newTransaction = {
      description,
      amount: parseFloat(amount),
      type,
      category: type === TransactionType.EXPENSE ? category : null,
    };
    onAddTransaction(newTransaction);
    setDescription('');
    setAmount('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-slate-400 mb-1">
            Description
          </label>
          <input
            type="text"
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
            placeholder="e.g., Groceries"
            required
          />
        </div>
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-slate-400 mb-1">
            Amount
          </label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
            placeholder="0.00"
            required
            min="0.01"
            step="0.01"
          />
        </div>
      </div>
      
      <div className="flex items-center space-x-2 bg-slate-700 p-1 rounded-lg">
        <button
          type="button"
          onClick={() => setType(TransactionType.EXPENSE)}
          className={`w-full py-2 rounded-md text-sm font-semibold transition-colors ${type === TransactionType.EXPENSE ? 'bg-red-500 text-white' : 'text-slate-300 hover:bg-slate-600'}`}
        >
          Expense
        </button>
        <button
          type="button"
          onClick={() => setType(TransactionType.INCOME)}
          className={`w-full py-2 rounded-md text-sm font-semibold transition-colors ${type === TransactionType.INCOME ? 'bg-green-500 text-white' : 'text-slate-300 hover:bg-slate-600'}`}
        >
          Income
        </button>
      </div>

      {type === TransactionType.EXPENSE && (
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-slate-400 mb-1">
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
            className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            {EXPENSE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      )}

      <button
        type="submit"
        className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-4 rounded-md transition-colors duration-300"
      >
        Add Transaction
      </button>
    </form>
  );
};

export default AddTransactionForm;