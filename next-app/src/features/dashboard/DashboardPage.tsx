'use client';

import type { ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore, useLeaveStore, usePayrollStore, useNotificationStore, useEmployeeStore } from '@/lib/store';
import {
  CalendarDays, FileText, Users, Clock, TrendingUp,
  CheckCircle2, XCircle, AlertCircle, ArrowUpRight
} from 'lucide-react';

export default function DashboardPage() {
  const { currentUser, currentRole } = useAuthStore();
  const { requests } = useLeaveStore();
  const { slips } = usePayrollStore();
  const { notifications } = useNotificationStore();
  const { employees } = useEmployeeStore();
  const router = useRouter();

  const pendingLeaves = requests.filter((r) => r.status === 'pending');
  const myLeaves = requests.filter((r) => r.employeeId === currentUser?.id);
  const unreadNotifs = notifications.filter((n) => !n.read);
  const latestSlip = slips.find((s) => s.employeeId === currentUser?.id);

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="section-title text-3xl">{greeting()}, {currentUser?.firstName} 👋</h1>
        <p className="text-slate-500 mt-1">Here&apos;s what&apos;s happening in your workspace today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {currentRole === 'manager' ? (
          <>
            <StatCard
              icon={<Clock className="text-amber-600" size={22} />}
              label="Pending Requests"
              value={pendingLeaves.length.toString()}
              accent="amber"
              onClick={() => router.push('/leave-review')}
            />
            <StatCard
              icon={<Users className="text-indigo-600" size={22} />}
              label="Total Employees"
              value={employees.filter(e => e.status === 'active').length.toString()}
              accent="indigo"
              onClick={() => router.push('/org-chart')}
            />
            <StatCard
              icon={<CheckCircle2 className="text-emerald-600" size={22} />}
              label="Approved This Month"
              value={requests.filter(r => r.status === 'approved').length.toString()}
              accent="emerald"
            />
            <StatCard
              icon={<AlertCircle className="text-cyan-600" size={22} />}
              label="Unread Notifications"
              value={unreadNotifs.length.toString()}
              accent="cyan"
              onClick={() => router.push('/notifications')}
            />
          </>
        ) : (
          <>
            <StatCard
              icon={<CalendarDays className="text-indigo-600" size={22} />}
              label="Leave Balance"
              value="18 days"
              accent="indigo"
              onClick={() => router.push('/time-off')}
            />
            <StatCard
              icon={<FileText className="text-emerald-600" size={22} />}
              label="Net Pay (Latest)"
              value={latestSlip ? `$${latestSlip.netPay.toLocaleString()}` : '--'}
              accent="emerald"
              onClick={() => router.push('/payroll')}
            />
            <StatCard
              icon={<Clock className="text-amber-600" size={22} />}
              label="Pending Requests"
              value={myLeaves.filter(l => l.status === 'pending').length.toString()}
              accent="amber"
              onClick={() => router.push('/time-off')}
            />
            <StatCard
              icon={<TrendingUp className="text-cyan-600" size={22} />}
              label="Days Worked"
              value="19"
              accent="cyan"
            />
          </>
        )}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Leave Requests */}
        <div className="lg:col-span-2 card p-4 sm:p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-semibold text-slate-900">
              {currentRole === 'manager' ? 'Pending Leave Requests' : 'My Leave Requests'}
            </h2>
            <button onClick={() => router.push(currentRole === 'manager' ? '/leave-review' : '/time-off')} className="text-sm text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1">
              View all <ArrowUpRight size={14} />
            </button>
          </div>
          <div className="space-y-3">
            {(currentRole === 'manager' ? pendingLeaves : myLeaves).slice(0, 4).map((req) => (
              <div key={req.id} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 hover:bg-slate-100/80 transition-colors">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {req.employeeName.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-sm text-slate-900 truncate">{req.employeeName}</p>
                    <p className="text-xs text-slate-500 truncate">{req.type} · {req.startDate} → {req.endDate}</p>
                  </div>
                </div>
                <StatusBadge status={req.status} />
              </div>
            ))}
            {(currentRole === 'manager' ? pendingLeaves : myLeaves).length === 0 && (
              <p className="text-sm text-slate-400 text-center py-8">No requests to show</p>
            )}
          </div>
        </div>

        {/* Notifications */}
        <div className="card p-4 sm:p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-semibold text-slate-900">Notifications</h2>
            {unreadNotifs.length > 0 && (
              <span className="badge bg-indigo-100 text-indigo-700">{unreadNotifs.length} new</span>
            )}
          </div>
          <div className="space-y-3">
            {notifications.slice(0, 5).map((n) => (
              <div key={n.id} className={`p-3 rounded-xl transition-colors ${n.read ? 'bg-slate-50' : 'bg-indigo-50 border border-indigo-100'}`}>
                <p className={`text-sm font-medium ${n.read ? 'text-slate-700' : 'text-indigo-900'}`}>{n.title}</p>
                <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{n.message}</p>
                <p className="text-[10px] text-slate-400 mt-1">{n.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <QuickAction icon={<CalendarDays size={20} />} label="Request Time Off" onClick={() => router.push('/time-off')} color="indigo" />
          <QuickAction icon={<FileText size={20} />} label="View Payroll" onClick={() => router.push('/payroll')} color="emerald" />
          <QuickAction icon={<Users size={20} />} label="Org Chart" onClick={() => router.push('/org-chart')} color="purple" />
          <QuickAction icon={<AlertCircle size={20} />} label="Documents" onClick={() => router.push('/documents')} color="cyan" />
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, accent, onClick }: { icon: ReactNode; label: string; value: string; accent: string; onClick?: () => void }) {
  const bgMap: Record<string, string> = {
    amber: 'bg-amber-50', indigo: 'bg-indigo-50', emerald: 'bg-emerald-50', cyan: 'bg-cyan-50', purple: 'bg-purple-50',
  };
  return (
    <div onClick={onClick} className={`card-hover p-5 ${onClick ? 'cursor-pointer' : ''}`}>
      <div className="flex items-center justify-between mb-3">
        <div className={`w-11 h-11 ${bgMap[accent]} rounded-xl flex items-center justify-center`}>
          {icon}
        </div>
        {onClick && <ArrowUpRight size={16} className="text-slate-300" />}
      </div>
      <p className="text-2xl font-bold text-slate-900 tracking-tight">{value}</p>
      <p className="text-sm text-slate-500 mt-0.5">{label}</p>
    </div>
  );
}

function QuickAction({ icon, label, onClick, color }: { icon: ReactNode; label: string; onClick: () => void; color: string }) {
  const colorMap: Record<string, string> = {
    indigo: 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100',
    emerald: 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100',
    purple: 'bg-purple-50 text-purple-600 hover:bg-purple-100',
    cyan: 'bg-cyan-50 text-cyan-600 hover:bg-cyan-100',
  };
  return (
    <button onClick={onClick} className={`flex flex-col items-center gap-2 p-4 rounded-xl transition-all ${colorMap[color]}`}>
      {icon}
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { bg: string; icon: ReactNode }> = {
    pending: { bg: 'bg-amber-100 text-amber-700', icon: <Clock size={12} /> },
    approved: { bg: 'bg-emerald-100 text-emerald-700', icon: <CheckCircle2 size={12} /> },
    rejected: { bg: 'bg-red-100 text-red-700', icon: <XCircle size={12} /> },
  };
  const { bg, icon } = map[status] || map.pending;
  return (
    <span className={`badge ${bg} gap-1`}>
      {icon} {status}
    </span>
  );
}



