import React, { useState, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Package, 
  ClipboardList, 
  LogOut, 
  Menu, 
  X,
  User,
  ExternalLink
} from 'lucide-react';
import { authService, type User as AdminUser } from '../services/authService';
import { storeConfig } from '../config/storeConfig';

export const AdminLayout: React.FC = () => {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (!currentUser) {
      navigate('/admin/login');
    } else {
      setUser(currentUser);
    }
  }, [navigate]);

  const handleLogout = async () => {
    await authService.logout();
    navigate('/admin/login');
  };

  const navItems = [
    { label: 'Painel Geral', path: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Produtos', path: '/admin/produtos', icon: ShoppingBag },
    { label: 'Controle de Estoque', path: '/admin/estoque', icon: Package },
    { label: 'Pedidos', path: '/admin/pedidos', icon: ClipboardList },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-800">
      {/* Mobile Top Navbar */}
      <header className="md:hidden fixed top-0 left-0 w-full h-16 bg-brand-secondary text-white px-4 flex items-center justify-between z-30 shadow-md">
        <span className="font-serif text-lg font-bold flex items-center gap-1.5">
          🧁 {storeConfig.name} <span className="text-xs bg-brand-primary text-white px-2 py-0.5 rounded-full font-sans font-normal">Admin</span>
        </span>
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="p-1 hover:text-brand-primary transition-colors cursor-pointer"
        >
          {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Sidebar Navigation */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-brand-secondary text-white transform transition-transform duration-300 ease-in-out md:translate-x-0 flex flex-col justify-between shadow-xl
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
        md:sticky md:h-screen md:shrink-0
      `}>
        <div>
          {/* Logo Section */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <span className="font-serif text-xl font-bold tracking-wide flex items-center gap-1.5">
              🧁 {storeConfig.name}
            </span>
            <span className="text-[10px] bg-brand-primary text-white px-2 py-0.5 rounded-full font-sans">
              PAINEL
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1 mt-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={() => setIsMobileOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group
                    ${active 
                      ? 'bg-brand-primary text-white shadow-md shadow-brand-primary/10' 
                      : 'text-white/70 hover:text-white hover:bg-white/5'
                    }`}
                >
                  <Icon className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${active ? 'text-white' : 'text-white/60 group-hover:text-white'}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Profile & Logout */}
        <div className="p-4 border-t border-white/10 space-y-3">
          {/* Back to store Link */}
          <Link
            to="/"
            target="_blank"
            className="flex items-center justify-between text-xs text-white/60 hover:text-white px-4 py-2 hover:bg-white/5 rounded-lg transition-colors"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5" />
              Ver Loja Pública
            </span>
          </Link>

          {/* Profile Card */}
          <div className="flex items-center space-x-3 bg-white/5 p-3 rounded-xl">
            <div className="w-9 h-9 rounded-full bg-brand-primary/20 flex items-center justify-center text-brand-primary font-bold">
              <User className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold truncate text-white">{user?.name || 'Administrador'}</p>
              <p className="text-[10px] text-white/60 truncate">{user?.email || 'admin@meirycakes.com'}</p>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium text-red-200 hover:text-white hover:bg-red-900/25 transition-all duration-200 cursor-pointer"
          >
            <LogOut className="w-5 h-5 text-red-300" />
            <span>Sair do Painel</span>
          </button>
        </div>
      </aside>

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col min-w-0 md:pl-0 pt-16 md:pt-0">
        <main className="flex-grow p-6 md:p-10 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
