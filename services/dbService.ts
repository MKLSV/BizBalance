
import { Project, Invoice, Expense, User, ProjectStatus, YearlyReport } from '../types';

const STORAGE_KEYS = {
  PROJECTS: 'bizbalance_projects',
  INVOICES: 'bizbalance_invoices',
  EXPENSES: 'bizbalance_expenses',
  USER: 'bizbalance_current_user'
};

const wait = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

export const dbService = {
  async getProjects(): Promise<Project[]> {
    await wait(300);
    const data = localStorage.getItem(STORAGE_KEYS.PROJECTS);
    return data ? JSON.parse(data) : [
      { id: '1', name: 'Разработка лендинга', client: 'ООО Вектор', budget: 150000, currency: 'RUB', status: ProjectStatus.ACTIVE, createdAt: '2023-05-10T10:00:00Z' },
      { id: '2', name: 'SEO Оптимизация', client: 'Магазин Стиль', budget: 45000, currency: 'RUB', status: ProjectStatus.ACTIVE, createdAt: '2024-01-15T10:00:00Z' }
    ];
  },

  async getInvoices(): Promise<Invoice[]> {
    await wait(300);
    const data = localStorage.getItem(STORAGE_KEYS.INVOICES);
    return data ? JSON.parse(data) : [
      { id: 'inv1', projectId: '1', projectName: 'Разработка лендинга', amount: 75000, date: '2023-06-01T12:00:00Z', status: 'Оплачен' },
      { id: 'inv2', projectId: '1', projectName: 'Разработка лендинга', amount: 75000, date: '2023-12-10T12:00:00Z', status: 'Оплачен' },
      { id: 'inv3', projectId: '2', projectName: 'SEO Оптимизация', amount: 25000, date: '2024-02-05T12:00:00Z', status: 'Оплачен' },
      { id: 'inv4', projectId: '2', projectName: 'SEO Оптимизация', amount: 20000, date: '2024-03-20T12:00:00Z', status: 'Ожидает' }
    ];
  },

  async getExpenses(): Promise<Expense[]> {
    await wait(300);
    const data = localStorage.getItem(STORAGE_KEYS.EXPENSES);
    return data ? JSON.parse(data) : [
      { id: 'exp1', description: 'Аренда офиса', amount: 30000, date: '2023-06-15T12:00:00Z', category: 'Офис' },
      { id: 'exp2', description: 'Подписки ПО', amount: 5000, date: '2023-07-20T12:00:00Z', category: 'Софт' },
      { id: 'exp3', description: 'Реклама FB', amount: 15000, date: '2024-02-10T12:00:00Z', category: 'Маркетинг' }
    ];
  },

  async getYearlyReport(year: number): Promise<YearlyReport> {
    const allInvoices = await this.getInvoices();
    const allExpenses = await this.getExpenses();

    const invoices = allInvoices.filter(inv => new Date(inv.date).getFullYear() === year);
    const expenses = allExpenses.filter(exp => new Date(exp.date).getFullYear() === year);

    const totalIncome = invoices
      .filter(inv => inv.status === 'Оплачен')
      .reduce((sum, inv) => sum + inv.amount, 0);
    
    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);

    return {
      year,
      totalIncome,
      totalExpenses,
      profit: totalIncome - totalExpenses,
      invoices,
      expenses
    };
  },

  async login(email: string, name: string): Promise<User> {
    await wait(800);
    const user: User = { id: 'u1', email, name, avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}` };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    return user;
  },

  getCurrentUser(): User | null {
    const data = localStorage.getItem(STORAGE_KEYS.USER);
    return data ? JSON.parse(data) : null;
  },

  logout(): void {
    localStorage.removeItem(STORAGE_KEYS.USER);
  }
};
