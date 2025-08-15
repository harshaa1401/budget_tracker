import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Transaction, TransactionType, ExpenseCategory } from '../types';

interface BudgetChartProps {
  transactions: Transaction[];
}

const COLORS = ['#06b6d4', '#8b5cf6', '#ec4899', '#f97316', '#eab308', '#22c55e', '#ef4444', '#64748b'];

const BudgetChart: React.FC<BudgetChartProps> = ({ transactions }) => {
  const expenseTransactions = transactions.filter((t) => t.type === TransactionType.EXPENSE);

  const data = Object.values(ExpenseCategory).map(category => ({
    name: category,
    value: expenseTransactions
      .filter(t => t.category === category)
      .reduce((sum, t) => sum + t.amount, 0),
  })).filter(item => item.value > 0);

  if (data.length === 0) {
    return <p className="text-center text-slate-400 h-64 flex items-center justify-center">No expense data to display.</p>;
  }

  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
            nameKey="name"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ 
                backgroundColor: '#1e293b', 
                border: '1px solid #334155',
                borderRadius: '0.5rem' 
            }}
            formatter={(value: number) => `$${value.toFixed(2)}`}
          />
          <Legend iconSize={10} layout="vertical" verticalAlign="middle" align="right" />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BudgetChart;