export type TransactionType = 'income' | 'expense';

export type Category = 
  | 'Housing' 
  | 'Food' 
  | 'Transportation' 
  | 'Entertainment' 
  | 'Shopping' 
  | 'Salary' 
  | 'Investment' 
  | 'Other';

export interface Transaction {
  id: string;
  date: string; // ISO string
  description: string;
  amount: number;
  category: Category;
  type: TransactionType;
}

export type Role = 'admin' | 'viewer';
