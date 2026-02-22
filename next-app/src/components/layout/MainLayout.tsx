'use client';

import type { ReactNode } from 'react';
import Sidebar from './Sidebar';
import { useState } from 'react';
import { Menu, Building2 } from 'lucide-react';
import { useAuthStore } from '@/lib/store';

export default function MainLayout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { currentUser } = useAuthStore();

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />

      {/* Mobile header */}
      <header className="md:hidden fixed top-0 left-0 right-0 h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 z-30">
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 -ml-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <Menu size={22} />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Building2 size={14} className="text-white" />
          </div>
          <span className="font-bold text-sm text-slate-900 tracking-tight">PeopleHub</span>
        </div>
        {currentUser && (
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-[10px] font-bold">
            {currentUser.avatar}
          </div>
        )}
      </header>

      <main className="md:ml-64 min-h-screen">
        <div className="p-4 pt-[72px] md:p-8 md:pt-8 max-w-[1400px]">
          {children}
        </div>
      </main>
    </div>
  );
}


