'use client';

import { useLeaveStore, useNotificationStore } from '@/lib/store';
import { ClipboardList, CheckCircle2, XCircle, Clock, Search } from 'lucide-react';
import { useState } from 'react';

export default function LeaveReviewPage() {
  const { requests, updateStatus } = useLeaveStore();
  const { addNotification } = useNotificationStore();
  const [filter, setFilter] = useState<string>('pending');
  const [search, setSearch] = useState('');

  const filtered = requests
    .filter((r) => filter === 'all' || r.status === filter)
    .filter((r) => !search || r.employeeName.toLowerCase().includes(search.toLowerCase()) || r.department.toLowerCase().includes(search.toLowerCase()));

  const handleAction = (id: string, status: 'approved' | 'rejected') => {
    const req = requests.find((r) => r.id === id);
    updateStatus(id, status, 'EMP-001');
    if (req) {
      addNotification({
        id: `N-${id}-${status}`,
        title: status === 'approved' ? 'Leave Approved' : 'Leave Rejected',
        message: `Your ${req.type} request for ${req.startDate} to ${req.endDate} has been ${status}.`,
        type: status === 'approved' ? 'leave_approved' : 'leave_rejected',
        date: new Date().toISOString().split('T')[0],
        read: false,
        recipientId: req.employeeId,
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-title">Leave Review</h1>
        <p className="text-slate-500 mt-1">Review and manage pending leave requests from your team</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        <div className="card p-5 text-center">
          <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center mx-auto mb-2">
            <Clock size={22} className="text-amber-600" />
          </div>
          <p className="text-2xl font-bold">{requests.filter(r => r.status === 'pending').length}</p>
          <p className="text-sm text-slate-500">Pending</p>
        </div>
        <div className="card p-5 text-center">
          <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mx-auto mb-2">
            <CheckCircle2 size={22} className="text-emerald-600" />
          </div>
          <p className="text-2xl font-bold">{requests.filter(r => r.status === 'approved').length}</p>
          <p className="text-sm text-slate-500">Approved</p>
        </div>
        <div className="card p-5 text-center">
          <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mx-auto mb-2">
            <XCircle size={22} className="text-red-600" />
          </div>
          <p className="text-2xl font-bold">{requests.filter(r => r.status === 'rejected').length}</p>
          <p className="text-sm text-slate-500">Rejected</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
        <div className="flex gap-2 flex-wrap">
          {['pending', 'approved', 'rejected', 'all'].map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === f ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'}`}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <div className="relative flex-1 max-w-xs">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} className="input-field pl-10" placeholder="Search by name or dept..." />
        </div>
      </div>

      {/* Request Cards */}
      <div className="space-y-3">
        {filtered.map((req) => (
          <div key={req.id} className="card p-4 sm:p-6 hover:border-slate-300/60 transition-all">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
              <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {req.employeeName.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{req.employeeName}</p>
                  <p className="text-sm text-slate-500">{req.department} · {req.type}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-slate-600">
                    <span className="flex items-center gap-1"><Clock size={13} /> {req.startDate} → {req.endDate}</span>
                  </div>
                  <p className="text-sm text-slate-400 mt-1.5">{req.reason}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 self-end sm:self-auto flex-shrink-0">
                {req.status === 'pending' ? (
                  <>
                    <button onClick={() => handleAction(req.id, 'approved')} className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-medium hover:bg-emerald-700 transition-all hover:shadow-lg hover:shadow-emerald-500/25">
                      <CheckCircle2 size={16} /> Approve
                    </button>
                    <button onClick={() => handleAction(req.id, 'rejected')} className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-red-600 text-white rounded-xl text-sm font-medium hover:bg-red-700 transition-all hover:shadow-lg hover:shadow-red-500/25">
                      <XCircle size={16} /> Reject
                    </button>
                  </>
                ) : (
                  <span className={`badge ${req.status === 'approved' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'} gap-1`}>
                    {req.status === 'approved' ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                    {req.status}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <ClipboardList size={48} className="mx-auto text-slate-200 mb-4" />
            <p className="text-slate-400 font-medium">No leave requests found</p>
          </div>
        )}
      </div>
    </div>
  );
}



