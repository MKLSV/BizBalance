
export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
}

export enum ProjectStatus {
  ACTIVE = 'Активен',
  COMPLETED = 'Завершен',
  ON_HOLD = 'В ожидании',
}

export interface Project {
  id: string;
  name: string;
  client: string;
  budget: number;
  currency: string;
  status: ProjectStatus;
  createdAt: string;
}

export interface Invoice {
  id: string;
  projectId: string;
  projectName: string;
  amount: number;
  date: string; // ISO string
  status: 'Оплачен' | 'Ожидает' | 'Просрочен';
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  date: string; // ISO string
  category: string;
}

export type ViewState = 'auth' | 'dashboard' | 'projects' | 'invoices' | 'settings';

export interface YearlyReport {
  year: number;
  totalIncome: number;
  totalExpenses: number;
  profit: number;
  invoices: Invoice[];
  expenses: Expense[];
}
