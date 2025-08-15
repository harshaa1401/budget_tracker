import React from 'react';
import Header from './components/Header';
import Summary from './components/Summary';
import TransactionList from './components/TransactionList';
import AddTransactionForm from './components/AddTransactionForm';
import BudgetChart from './components/BudgetChart';
import BudgetHelper from './components/BudgetHelper';
import { useTransactions } from './hooks/useTransactions';

const App: React.FC = () => {
  const { transactions, addTransaction, deleteTransaction, loading, error } = useTransactions();

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-200">
      <Header />
      <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-8">
            <Summary transactions={transactions} />
            <div className="bg-slate-800/50 backdrop-blur-sm shadow-lg rounded-xl p-6">
              <h2 className="text-xl font-bold text-white mb-4">Add New Transaction</h2>
              <AddTransactionForm onAddTransaction={addTransaction} />
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm shadow-lg rounded-xl p-6">
              <h2 className="text-xl font-bold text-white mb-4">Recent Transactions</h2>
              {loading && <p className="text-center text-slate-400">Loading transactions...</p>}
              {error && <p className="text-center text-red-400">{error}</p>}
              {!loading && !error && <TransactionList transactions={transactions} onDeleteTransaction={deleteTransaction} />}
            </div>
          </div>
          
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-slate-800/50 backdrop-blur-sm shadow-lg rounded-xl p-6">
              <h2 className="text-xl font-bold text-white mb-4">Expense Breakdown</h2>
              <BudgetChart transactions={transactions} />
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm shadow-lg rounded-xl p-6">
              <h2 className="text-xl font-bold text-white mb-4">Gemini Budget Helper</h2>
              <BudgetHelper transactions={transactions} />
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;