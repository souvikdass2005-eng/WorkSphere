import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  Calendar,
  Wallet,
  Bot,
  Settings,
  LogOut,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Employees', icon: Users, path: '/employees' },
    { name: 'Attendance', icon: CalendarCheck, path: '/attendance' },
    { name: 'Leave', icon: Calendar, path: '/leave' },
    { name: 'Payroll', icon: Wallet, path: '/payroll' },
    { name: 'AI Assistant', icon: Bot, path: '/ai-assistant' },
    { name: 'Settings', icon: Settings, path: '/settings' },
  ];

  return (
    <nav className="hidden lg:flex flex-col fixed left-0 top-0 h-screen w-20 lg:w-64 z-50 bg-surface border-r border-outline flex-shrink-0">
      <div className="flex flex-col items-center justify-center p-6 border-b border-outline h-[80px]">
        <div className="hidden lg:flex font-headline-lg tracking-tighter text-primary text-center">WORKSPHERE</div>
      </div>
      <div className="hidden lg:block p-4 border-b border-outline">
        <div className="font-label-sm text-on-surface-variant uppercase tracking-[4px]">SYS_NAV</div>
      </div>
      <div className="flex-1 overflow-y-auto w-full">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-6 py-5 transition-all font-label-sm uppercase tracking-widest border-b border-outline ${
                isActive
                  ? 'bg-primary text-on-primary font-bold'
                  : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
              }`
            }
          >
            <item.icon className="w-5 h-5 shrink-0" />
            <span className="hidden lg:block">{item.name}</span>
          </NavLink>
        ))}
      </div>
      <div className="w-full mt-auto">
        <button className="w-full flex items-center gap-4 hover:bg-surface-container-low hover:text-on-surface px-6 py-5 transition-all font-label-sm uppercase tracking-widest border-t border-outline text-error">
          <LogOut className="w-5 h-5 shrink-0" />
          <span className="hidden lg:block">Logout</span>
        </button>
      </div>
    </nav>
  );
}
