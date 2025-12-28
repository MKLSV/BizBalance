
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { dbService } from './services/dbService';
import { User, Project, ViewState, YearlyReport, Invoice, Expense } from './types';
import Layout from './components/Layout';
import ProjectCard from './components/ProjectCard';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<ViewState>('auth');
  const [projects, setProjects] = useState<Project[]>([]);
  const [report, setReport] = useState<YearlyReport | null>(null);
  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());
  const [isLoading, setIsLoading] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const availableYears = useMemo(() => [2022, 2023, 2024, 2025], []);

  // Auth logic
  const handleAuth = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const name = (formData.get('name') as string) || email.split('@')[0];
    
    try {
      const user = await dbService.login(email, name);
      setCurrentUser(user);
      setCurrentView('dashboard');
    } catch (error) {
      console.error('Auth failed', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    dbService.logout();
    setCurrentUser(null);
    setCurrentView('auth');
  };

  const handleSocialLogin = () => {
    setIsLoading(true);
    setTimeout(async () => {
      const user = await dbService.login('demo@google.com', 'Иван Иванов');
      setCurrentUser(user);
      setCurrentView('dashboard');
      setIsLoading(false);
    }, 1000);
  };

  // Data fetching
  const fetchData = useCallback(async () => {
    if (!currentUser) return;
    setIsLoading(true);
    try {
      if (currentView === 'dashboard') {
        const projs = await dbService.getProjects();
        setProjects(projs);
      } else if (currentView === 'invoices') {
        const yearlyData = await dbService.getYearlyReport(selectedYear);
        setReport(yearlyData);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [currentUser, currentView, selectedYear]);

  useEffect(() => {
    const user = dbService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
      setCurrentView('dashboard');
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (currentView === 'auth' || !currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-2xl mb-4 shadow-lg shadow-indigo-200">
              <span className="text-white text-3xl font-bold">B</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-800">BizBalance Pro</h1>
            <p className="text-slate-500 mt-2">
              {authMode === 'login' ? 'С возвращением! Войдите в свой аккаунт' : 'Создайте аккаунт для начала работы'}
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            {authMode === 'register' && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Имя</label>
                <input 
                  name="name"
                  type="text" 
                  required 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all bg-slate-50"
                  placeholder="Александр"
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Электронная почта</label>
              <input 
                name="email"
                type="email" 
                required 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all bg-slate-50"
                placeholder="alex@company.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Пароль</label>
              <input 
                name="password"
                type="password" 
                required 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all bg-slate-50"
                placeholder="••••••••"
              />
            </div>
            
            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold shadow-lg shadow-indigo-100 transition-all transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70"
            >
              {isLoading ? 'Загрузка...' : (authMode === 'login' ? 'Войти' : 'Зарегистрироваться')}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-center gap-4">
            <div className="h-px bg-slate-200 flex-1"></div>
            <span className="text-xs text-slate-400 font-medium uppercase tracking-widest">Или через</span>
            <div className="h-px bg-slate-200 flex-1"></div>
          </div>

          <button 
            onClick={handleSocialLogin}
            disabled={isLoading}
            className="w-full mt-6 py-3 px-4 border border-slate-200 hover:bg-slate-50 rounded-xl font-medium flex items-center justify-center gap-3 transition-colors text-slate-700"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Продолжить через Google
          </button>

          <p className="mt-8 text-center text-sm text-slate-500">
            {authMode === 'login' ? 'Нет аккаунта?' : 'Уже есть аккаунт?'}
            <button 
              onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
              className="ml-1 text-indigo-600 font-semibold hover:underline"
            >
              {authMode === 'login' ? 'Создать' : 'Войти'}
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <Layout 
      user={currentUser} 
      onLogout={handleLogout} 
      onNavigate={(v) => setCurrentView(v)}
    >
      <div className="animate-in fade-in duration-500">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-4 mb-8">
          <button 
            onClick={() => setCurrentView('dashboard')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all shadow-sm ${currentView === 'dashboard' ? 'bg-indigo-600 text-white shadow-indigo-200' : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-300'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z"/><path d="M3 9V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4"/><path d="M10 13h4"/><path d="M10 17h4"/></svg>
            Проекты
          </button>
          <button 
            onClick={() => setCurrentView('invoices')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all shadow-sm ${currentView === 'invoices' ? 'bg-indigo-600 text-white shadow-indigo-200' : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-300'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 7v10"/><path d="M8 12h8"/></svg>
            Счета и Отчеты
          </button>
        </div>

        {currentView === 'dashboard' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800">Активные проекты</h2>
              <button className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg font-medium hover:bg-indigo-100 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
                Добавить проект
              </button>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-44 bg-slate-200 animate-pulse rounded-xl"></div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
                {projects.length === 0 && (
                  <div className="col-span-full py-20 bg-white border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-slate-400">
                    <p>Проектов пока нет</p>
                    <button className="mt-4 text-indigo-600 hover:underline">Создать первый проект</button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {currentView === 'invoices' && report && (
          <div className="space-y-8">
            {/* Year Selector & Summary */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <h2 className="text-2xl font-bold text-slate-800">Финансовый отчет</h2>
                <select 
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                  className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {availableYears.map(year => (
                    <option key={year} value={year}>{year} год</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Financial Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-sm font-medium text-slate-500 mb-1">Получено за {selectedYear}</p>
                <p className="text-3xl font-bold text-emerald-600">{report.totalIncome.toLocaleString()}₽</p>
                <div className="mt-4 flex items-center text-xs text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded w-fit">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="mr-1"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>
                  Доход
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-sm font-medium text-slate-500 mb-1">Потрачено за {selectedYear}</p>
                <p className="text-3xl font-bold text-red-600">{report.totalExpenses.toLocaleString()}₽</p>
                <div className="mt-4 flex items-center text-xs text-red-600 font-bold bg-red-50 px-2 py-1 rounded w-fit">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="mr-1"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>
                  Расход
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm border-l-4 border-l-indigo-600">
                <p className="text-sm font-medium text-slate-500 mb-1">Чистая прибыль</p>
                <p className={`text-3xl font-bold ${report.profit >= 0 ? 'text-indigo-600' : 'text-red-600'}`}>
                  {report.profit.toLocaleString()}₽
                </p>
                <p className="text-xs text-slate-400 mt-4">Итог за текущий период</p>
              </div>
            </div>

            {/* Invoices List */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-800">Выставленные счета ({selectedYear})</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-slate-400 text-xs font-bold uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4">Дата</th>
                      <th className="px-6 py-4">Проект</th>
                      <th className="px-6 py-4">Сумма</th>
                      <th className="px-6 py-4">Статус</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {report.invoices.map(inv => (
                      <tr key={inv.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {new Date(inv.date).toLocaleDateString('ru-RU')}
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-slate-900">{inv.projectName}</td>
                        <td className="px-6 py-4 text-sm font-bold text-slate-900">{inv.amount.toLocaleString()}₽</td>
                        <td className="px-6 py-4 text-sm">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                            inv.status === 'Оплачен' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                          }`}>
                            {inv.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {report.invoices.length === 0 && (
                      <tr>
                        <td colSpan={4} className="px-6 py-10 text-center text-slate-400">Нет счетов за этот год</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Expenses List */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-800">Расходы и траты ({selectedYear})</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-slate-400 text-xs font-bold uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4">Дата</th>
                      <th className="px-6 py-4">Описание</th>
                      <th className="px-6 py-4">Категория</th>
                      <th className="px-6 py-4">Сумма</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {report.expenses.map(exp => (
                      <tr key={exp.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {new Date(exp.date).toLocaleDateString('ru-RU')}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-900">{exp.description}</td>
                        <td className="px-6 py-4 text-sm text-slate-500">
                          <span className="bg-slate-100 px-2 py-0.5 rounded text-xs">{exp.category}</span>
                        </td>
                        <td className="px-6 py-4 text-sm font-bold text-red-600">-{exp.amount.toLocaleString()}₽</td>
                      </tr>
                    ))}
                    {report.expenses.length === 0 && (
                      <tr>
                        <td colSpan={4} className="px-6 py-10 text-center text-slate-400">Нет расходов за этот год</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {currentView === 'settings' && (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Настройки аккаунта</h2>
            <div className="space-y-6">
              <div className="flex items-center gap-6 pb-6 border-b border-slate-100">
                <img src={currentUser.avatarUrl} alt="Avatar" className="w-20 h-20 rounded-2xl border-2 border-indigo-50" />
                <div>
                  <button className="px-4 py-2 bg-slate-50 hover:bg-slate-100 rounded-lg text-sm font-medium transition-colors border border-slate-200">
                    Изменить фото
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Имя пользователя</label>
                  <input type="text" className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none" defaultValue={currentUser.name} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                  <input type="email" className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none" defaultValue={currentUser.email} />
                </div>
              </div>
              <div className="pt-4">
                <button className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all">
                  Сохранить изменения
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default App;
