
import React from 'react';
import { User, ViewState } from '../types';

interface LayoutProps {
  user: User;
  onLogout: () => void;
  onNavigate: (view: ViewState) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ user, onLogout, onNavigate, children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('dashboard')}>
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">B</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-800 hidden sm:block">BizBalance</span>
            </div>

            <div className="flex items-center gap-4 sm:gap-6">
              <div className="hidden md:flex flex-col items-end">
                <span className="text-sm font-medium text-slate-700">Привет, {user.name}</span>
                <button 
                  onClick={() => onNavigate('settings')}
                  className="text-xs text-indigo-600 hover:text-indigo-800"
                >
                  Настройки аккаунта
                </button>
              </div>
              <img 
                src={user.avatarUrl} 
                alt={user.name} 
                className="w-9 h-9 rounded-full border border-slate-200 cursor-pointer"
                onClick={() => onNavigate('settings')}
              />
              <button 
                onClick={onLogout}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-slate-200"
              >
                Выйти
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      <footer className="bg-white border-t border-slate-200 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 text-sm">
          &copy; {new Date().getFullYear()} BizBalance Pro. Все права защищены.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
