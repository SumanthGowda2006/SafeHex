import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Shield, 
  LayoutDashboard, 
  Monitor, 
  FileText, 
  BarChart3, 
  Award, 
  Settings, 
  LogOut,
  User,
  Activity
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface LayoutProps {
  children: React.ReactNode;
}

function Layout({ children }: LayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Different navigation based on user role
  const adminNavigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Device Management', href: '/devices', icon: Monitor },
    { name: 'Logs & Activities', href: '/logs', icon: FileText },
    { name: 'Reports', href: '/reports', icon: BarChart3 },
    { name: 'Certificates', href: '/certificates', icon: Award },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  const employeeNavigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'My Activity', href: '/logs', icon: Activity },
    { name: 'My Reports', href: '/reports', icon: BarChart3 },
    { name: 'My Certificate', href: '/certificates', icon: Award },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  const navigation = user?.role === 'admin' ? adminNavigation : employeeNavigation;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg">
        <div className="flex items-center space-x-2 p-6 border-b">
          <Shield className="h-8 w-8 text-blue-600" />
          <span className="text-xl font-bold text-gray-900">SafeHex</span>
        </div>

        <nav className="mt-6">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <button
                key={item.name}
                onClick={() => navigate(item.href)}
                className={`w-full flex items-center space-x-3 px-6 py-3 text-left transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <item.icon className="h-5 w-5" />
                <span className="font-medium">{item.name}</span>
              </button>
            );
          })}
        </nav>

        {/* User Info */}
        <div className="absolute bottom-0 w-64 p-6 border-t bg-white">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-blue-100 p-2 rounded-full">
              <User className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">{user?.name}</p>
              <p className="text-xs text-gray-500 capitalize">
                {user?.role === 'admin' ? 'Security Manager' : 'Employee'}
              </p>
              {user?.department && (
                <p className="text-xs text-gray-400">{user.department}</p>
              )}
              {user?.companyName && (
                <p className="text-xs text-blue-600">{user.companyName}</p>
              )}
              {user?.roomId && (
                <p className="text-xs text-gray-400">Room: {user.roomId}</p>
              )}
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-2 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span className="text-sm">Sign Out</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export default Layout;