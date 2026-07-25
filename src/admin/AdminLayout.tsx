import React, { useState } from 'react';

interface MenuItem {
  key: string;
  label: string;
  icon: string;
}

const MENU_ITEMS: MenuItem[] = [
  { key: 'dashboard', label: 'Dashboard', icon: '📊' },
  { key: 'users', label: 'Users', icon: '👥' },
  { key: 'tasks', label: 'Tasks', icon: '📋' },
  { key: 'withdrawals', label: 'Withdrawals', icon: '💳' },
  { key: 'deposits', label: 'Deposits', icon: '📥' },
  { key: 'ads', label: 'Ads Settings', icon: '📺' },
  { key: 'spin-wheel', label: 'Spin Wheel', icon: '🎡' },
  { key: 'activities', label: 'Activities', icon: '📈' },
  { key: 'admins', label: 'Admins', icon: '🔐' },
];

interface Props {
  activeKey: string;
  onNavigate: (key: string) => void;
  onLogout: () => void;
  children: React.ReactNode;
}

const AdminLayout: React.FC<Props> = ({ activeKey, onNavigate, onLogout, children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const admin = JSON.parse(localStorage.getItem('admin_user') || '{}');

  return (
    <div className="min-h-screen bg-gray-900 flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-gray-800 transform transition-transform duration-200
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-16 flex items-center px-6 border-b border-gray-700">
          <h2 className="text-xl font-bold text-white">Admin Panel</h2>
        </div>
        <div className="px-4 py-3 border-b border-gray-700">
          <p className="text-sm text-gray-300 truncate">{admin.username || 'Admin'}</p>
          <span className="inline-block px-2 py-0.5 text-xs rounded-full bg-purple-600/20 text-purple-400 mt-1 capitalize">
            {admin.role || 'admin'}
          </span>
        </div>
        <nav className="p-4 space-y-1 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 12rem)' }}>
          {MENU_ITEMS.map((item) => (
            <button
              key={item.key}
              onClick={() => { onNavigate(item.key); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                activeKey === item.key
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-700'
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-700">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <span>🚪</span>
            Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-16 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-4 lg:px-6">
          <button className="lg:hidden text-gray-400 hover:text-white" onClick={() => setSidebarOpen(true)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div className="text-sm text-gray-400">
            {MENU_ITEMS.find((m) => m.key === activeKey)?.label || 'Dashboard'}
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-400 hidden sm:block">{admin.username}</span>
            <button
              onClick={onLogout}
              className="text-sm text-red-400 hover:text-red-300 lg:hidden"
            >
              Logout
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
