import { NavLink, useNavigate } from 'react-router-dom';
import {
  ChartBarIcon,
  CubeIcon,
  ClipboardDocumentListIcon,
  UsersIcon,
  DocumentChartBarIcon,
  ArrowLeftOnRectangleIcon,
} from '@heroicons/react/24/outline';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { label: 'Dashboard',  to: '/admin',          icon: ChartBarIcon },
  { label: 'Products',   to: '/admin/products', icon: CubeIcon },
  { label: 'Orders',     to: '/admin/orders',   icon: ClipboardDocumentListIcon },
  { label: 'Users',      to: '/admin/users',    icon: UsersIcon },
  { label: 'Reports',    to: '/admin/reports',  icon: DocumentChartBarIcon },
];

const AdminLayout = ({ children }) => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-cream-dark font-body">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 bg-bark flex flex-col">
        <div className="p-6 border-b border-cream/10">
          <span className="font-accent text-lg text-cream tracking-wider block">Khanna Fabrics</span>
          <span className="text-xs text-cream/40 font-body mt-1 block">Admin Panel</span>
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-1">
          {navItems.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/admin'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-terracotta text-white'
                    : 'text-cream/60 hover:bg-cream/10 hover:text-cream'
                }`
              }
            >
              <Icon className="w-5 h-5 shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-cream/10">
          <div className="px-4 py-3 mb-2">
            <p className="text-xs text-cream/40">Logged in as</p>
            <p className="text-sm text-cream font-medium truncate">{user?.fullName || 'Admin'}</p>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm text-cream/60 hover:bg-cream/10 hover:text-cream transition-colors"
          >
            <ArrowLeftOnRectangleIcon className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
