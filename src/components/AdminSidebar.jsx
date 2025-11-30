import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Table2,
  Calendar,
  Users,
  UserCog,
  BarChart3,
  LogOut,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useNavigate } from 'react-router-dom';
import logo from '@/assets/logo.png';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
  { icon: Table2, label: 'Tables', path: '/admin/tables' },
  { icon: Calendar, label: 'Reservations', path: '/admin/reservations' },
  { icon: Users, label: 'Customers', path: '/admin/customers' },
  { icon: UserCog, label: 'Staff', path: '/admin/staff' },
  { icon: BarChart3, label: 'Reports', path: '/admin/reports' },
];

const AdminSidebar = () => {
  const location = useLocation();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-border/50 bg-gradient-to-b from-card to-background backdrop-blur-xl">
      {/* Logo */}
      <div className="flex h-20 items-center border-b border-border/50 px-6 bg-card/50">
        <div className="flex items-center">
          <img src={logo} alt="CueReserve Admin" className="h-8 w-auto" />
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 space-y-2 p-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex items-center space-x-3 rounded-xl px-4 py-3.5 text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-primary text-primary-foreground shadow-soft'
                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="border-t border-border/50 p-4 bg-card/30">
        <button
          onClick={handleLogout}
          className="flex w-full items-center space-x-3 rounded-xl px-4 py-3.5 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-destructive/10 hover:text-destructive"
        >
          <LogOut className="h-5 w-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
