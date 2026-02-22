'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store';
import {
  LayoutDashboard, CalendarDays, FileText, User, ClipboardList,
  CalendarCheck, Bell, Users, FolderLock, LogOut, UserPlus, ChevronLeft, ChevronRight, Building2, X
} from 'lucide-react';
import { useState, useEffect } from 'react';

const employeeNav = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/time-off', icon: CalendarDays, label: 'Time Off' },
  { to: '/payroll', icon: FileText, label: 'Payroll' },
  { to: '/profile', icon: User, label: 'My Profile' },
  { to: '/documents', icon: FolderLock, label: 'Documents' },
  { to: '/org-chart', icon: Users, label: 'Org Chart' },
];

const managerNav = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/leave-review', icon: ClipboardList, label: 'Leave Review' },
  { to: '/attendance', icon: CalendarCheck, label: 'Attendance' },
  { to: '/notifications', icon: Bell, label: 'Notifications' },
  { to: '/time-off', icon: CalendarDays, label: 'Time Off' },
  { to: '/payroll', icon: FileText, label: 'Payroll' },
  { to: '/profile', icon: User, label: 'My Profile' },
  { to: '/documents', icon: FolderLock, label: 'Documents' },
  { to: '/org-chart', icon: Users, label: 'Org Chart' },
  { to: '/onboarding', icon: UserPlus, label: 'Onboarding' },
];

interface SidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export default function Sidebar({ mobileOpen = false, onMobileClose }: SidebarProps) {
  const { currentUser, currentRole, logout, switchRole } = useAuthStore();
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const navItems = currentRole === 'manager' ? managerNav : employeeNav;

  // Close mobile sidebar on route change
  useEffect(() => {
    if (mobileOpen && onMobileClose) {
      onMobileClose();
    }
  }, [mobileOpen, onMobileClose, pathname]);

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
          onClick={onMobileClose}
        />
      )}

      <aside
        className={`
          fixed left-0 top-0 h-screen bg-slate-900 text-white flex flex-col z-50 transition-all duration-300
          ${collapsed ? 'w-[72px]' : 'w-64'}
          max-md:-translate-x-full max-md:w-72
          ${mobileOpen ? 'max-md:translate-x-0' : ''}
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-white/10 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <Building2 size={20} />
            </div>
            {(!collapsed || mobileOpen) && (
              <div className="overflow-hidden">
                <h1 className="font-bold text-base leading-tight tracking-tight">PeopleHub</h1>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest">HR Platform</p>
              </div>
            )}
          </div>
          {/* Mobile close button */}
          <button
            onClick={onMobileClose}
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-all"
          >
            <X size={20} />
          </button>
        </div>

        {/* Role Switcher */}
        {(!collapsed || mobileOpen) && (
          <div className="px-4 pt-4 pb-2">
            <div className="flex bg-slate-800 rounded-lg p-0.5">
              <button
                onClick={() => switchRole('employee')}
                className={`flex-1 text-xs py-1.5 rounded-md transition-all font-medium ${currentRole === 'employee' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
              >
                Employee
              </button>
              <button
                onClick={() => switchRole('manager')}
                className={`flex-1 text-xs py-1.5 rounded-md transition-all font-medium ${currentRole === 'manager' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
              >
                Manager
              </button>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
          {navItems.map(({ to, icon: Icon, label }) => {
            const isActive = pathname === to;
            return (
              <Link
                key={to}
                href={to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
                title={collapsed && !mobileOpen ? label : undefined}
              >
                <Icon size={20} className={`flex-shrink-0 ${isActive ? '' : 'group-hover:scale-110 transition-transform'}`} />
                {(!collapsed || mobileOpen) && <span>{label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* User & Collapse */}
        <div className="border-t border-white/10 p-3 space-y-2 flex-shrink-0">
          {(!collapsed || mobileOpen) && currentUser && (
            <div className="flex items-center gap-3 px-3 py-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold flex-shrink-0">
                {currentUser.avatar}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium truncate">{currentUser.firstName} {currentUser.lastName}</p>
                <p className="text-xs text-slate-400 truncate">{currentUser.position}</p>
              </div>
            </div>
          )}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                logout();
                router.push('/login');
              }}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all text-sm ${collapsed && !mobileOpen ? 'justify-center w-full' : ''}`}
              title="Sign out"
            >
              <LogOut size={18} />
              {(!collapsed || mobileOpen) && <span>Sign Out</span>}
            </button>
            {/* Only show collapse button on desktop */}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="ml-auto p-2 rounded-lg text-slate-500 hover:text-white hover:bg-white/5 transition-all hidden md:block"
            >
              {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}


