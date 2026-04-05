import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Transaction, Role } from '../types';

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: '1', date: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString(), description: 'Grocery', amount: 120, category: 'Food', type: 'expense' },
  { id: '2', date: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString(), description: 'Salary', amount: 4500, category: 'Salary', type: 'income' },
  { id: '3', date: new Date(new Date().setDate(new Date().getDate() - 3)).toISOString(), description: 'Rent', amount: 1500, category: 'Housing', type: 'expense' },
  { id: '4', date: new Date(new Date().setDate(new Date().getDate() - 4)).toISOString(), description: 'Netflix', amount: 15, category: 'Entertainment', type: 'expense' },
  { id: '5', date: new Date(new Date().setDate(new Date().getDate() - 5)).toISOString(), description: 'Gas', amount: 60, category: 'Transportation', type: 'expense' },
  { id: '6', date: new Date(new Date().setDate(new Date().getDate() - 10)).toISOString(), description: 'Stock Dividends', amount: 300, category: 'Investment', type: 'income' },
  { id: '7', date: new Date(new Date().setDate(new Date().getDate() - 15)).toISOString(), description: 'New Monitor', amount: 250, category: 'Shopping', type: 'expense' },
];

interface FilterState {
  searchQuery: string;
  type: 'all' | 'income' | 'expense';
  category: 'all' | string;
  sortBy: 'date' | 'amount';
  sortOrder: 'asc' | 'desc';
}

interface FinanceState {
  transactions: Transaction[];
  role: Role;
  filters: FilterState;
  sidebarOpen: boolean;
  
  // Actions
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, transaction: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  setRole: (role: Role) => void;
  setFilters: (filters: Partial<FilterState>) => void;
  resetFilters: () => void;
  toggleSidebar: () => void;
  setSidebarOpen: (isOpen: boolean) => void;
}

const defaultFilters: FilterState = {
  searchQuery: '',
  type: 'all',
  category: 'all',
  sortBy: 'date',
  sortOrder: 'desc',
};

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set) => ({
      transactions: INITIAL_TRANSACTIONS,
      role: 'admin',
      sidebarOpen: false,
      filters: defaultFilters,

      addTransaction: (transaction) => set((state) => ({
        transactions: [
          { ...transaction, id: crypto.randomUUID() },
          ...state.transactions
        ]
      })),
      
      updateTransaction: (id, updated) => set((state) => ({
        transactions: state.transactions.map((t) => 
          t.id === id ? { ...t, ...updated } : t
        )
      })),

      deleteTransaction: (id) => set((state) => ({
        transactions: state.transactions.filter((t) => t.id !== id)
      })),

      setRole: (role) => set({ role }),

      setFilters: (newFilters) => set((state) => ({
        filters: { ...state.filters, ...newFilters }
      })),

      resetFilters: () => set({ filters: defaultFilters }),

      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setSidebarOpen: (isOpen) => set({ sidebarOpen: isOpen })
    }),
    {
      name: 'finance-dashboard-storage-v2',
    }
  )
);
