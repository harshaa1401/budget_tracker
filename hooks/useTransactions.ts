import { useState, useEffect, useCallback } from 'react';
import { Transaction } from '../types';
import * as firebaseService from '../services/firebaseService';

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTransactions = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await firebaseService.getTransactions();
      setTransactions(data);
    } catch (err) {
      setError('Failed to fetch transactions.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTransactions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addTransaction = async (transaction: Omit<Transaction, 'id' | 'date'>) => {
    try {
      const newTransaction = await firebaseService.addTransaction(transaction);
      setTransactions((prev) => [...prev, newTransaction]);
    } catch (err) {
      setError('Failed to add transaction.');
      console.error(err);
    }
  };

  const deleteTransaction = async (id: string) => {
    try {
      await firebaseService.deleteTransaction(id);
      setTransactions((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError('Failed to delete transaction.');
      console.error(err);
    }
  };

  return { transactions, addTransaction, deleteTransaction, loading, error };
};