import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { startOfMonth, endOfMonth, format } from 'date-fns';
import * as transactionService from '../services/transactions';
import * as categoryService from '../services/categories';
import type { Transaction, Category, CreateTransactionInput, UpdateTransactionInput } from '../types';
import { useAuth } from './AuthContext';

interface TransactionContextType {
  transactions: Transaction[];
  categories: Category[];
  loading: boolean;
  currentMonth: Date;
  setCurrentMonth: (date: Date) => void;
  refreshTransactions: () => Promise<void>;
  refreshCategories: () => Promise<void>;
  createTransaction: (input: CreateTransactionInput) => Promise<Transaction>;
  updateTransaction: (id: string, input: UpdateTransactionInput) => Promise<Transaction>;
  deleteTransaction: (id: string) => Promise<void>;
}

const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

export function TransactionProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const refreshCategories = useCallback(async () => {
    if (!user) return;
    try {
      const data = await categoryService.getCategories();
      setCategories(data);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    }
  }, [user]);

  const refreshTransactions = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const startDate = format(startOfMonth(currentMonth), 'yyyy-MM-dd');
      const endDate = format(endOfMonth(currentMonth), 'yyyy-MM-dd');
      const data = await transactionService.getTransactions(startDate, endDate, 100);
      setTransactions(data);
    } catch (error) {
      console.error('Failed to fetch transactions:', error);
    } finally {
      setLoading(false);
    }
  }, [user, currentMonth]);

  useEffect(() => {
    if (user) {
      refreshCategories();
      refreshTransactions();
    }
  }, [user, refreshCategories, refreshTransactions]);

  const createTransaction = async (input: CreateTransactionInput) => {
    const transaction = await transactionService.createTransaction(input);
    await refreshTransactions();
    return transaction;
  };

  const updateTransaction = async (id: string, input: UpdateTransactionInput) => {
    const transaction = await transactionService.updateTransaction(id, input);
    await refreshTransactions();
    return transaction;
  };

  const deleteTransaction = async (id: string) => {
    await transactionService.deleteTransaction(id);
    await refreshTransactions();
  };

  const value = {
    transactions,
    categories,
    loading,
    currentMonth,
    setCurrentMonth,
    refreshTransactions,
    refreshCategories,
    createTransaction,
    updateTransaction,
    deleteTransaction,
  };

  return <TransactionContext.Provider value={value}>{children}</TransactionContext.Provider>;
}

export function useTransactions() {
  const context = useContext(TransactionContext);
  if (context === undefined) {
    throw new Error('useTransactions must be used within a TransactionProvider');
  }
  return context;
}
