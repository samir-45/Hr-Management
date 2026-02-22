'use client';

import { useState } from 'react';
import { useAuthStore, useLeaveStore } from '@/lib/store';
import { CalendarDays, Plus, X, Clock, CheckCircle2, XCircle, Send } from 'lucide-react';
import type { LeaveRequest } from '@/types';

export default function TimeOffPage() {
  const { currentUser } = useAuthStore();
  const { requests, addRequest } = useLeaveStore();
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState<string>('all');
  const [form, setForm] = useState({ type: 'vacation' as LeaveRequest['type'], startDate: '', endDate: '', reason: '' });

  const myRequests = requests.filter((r) => r.employeeId === currentUser?.id);
  const filtered = filter === 'all' ? myRequests : myRequests.filter((r) => r.status === filter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReq: LeaveRequest = {
      id: `LR-${Date.now()}`,
      employeeId: currentUser?.id || '',
      employeeName: `${currentUser?.firstName} ${currentUser?.lastName}`,
      department: currentUser?.department || '',
      type: form.type,
      startDate: form.startDate,
      endDate: form.endDate,
      reason: form.reason,
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0],
    };
    addRequest(newReq);
    setShowForm(false);
    setForm({ type: 'vacation', startDate: '', endDate: '', reason: '' });
  };

  const leaveTypes = [
    { value: 'vacation', label: 'Vacation', emoji: '🏖️' },
    { value: 'sick', label: 'Sick Leave', emoji: '🤒' },
    { value: 'personal', label: 'Personal', emoji: '🏠' },
    { value: 'parental', label: 'Parental', emoji: '👶' },
    { value: 'bereavement', label: 'Bereavement', emoji: '🕊️' },
  ];

  
  const balanceBarColorMap: Record<string, string> = {
    indigo: 'bg-indigo-500',
    amber: 'bg-amber-500',
    purple: 'bg-purple-500',
    emerald: 'bg-emerald-500',
    slate: 'bg-slate-500',
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="section-title">Time Off</h1>
          <p className="text-slate-500 mt-1">Request and manage your time off</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2 self-start">
          <Plus size={18} /> New Request
        </button>
      </div>

      {/* Leave Balance Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: 'Vacation', used: 4, total: 20, color: 'indigo' },
          { label: 'Sick', used: 2, total: 10, color: 'amber' },
          { label: 'Personal', used: 1, total: 5, color: 'purple' },
          { label: 'Parental', used: 0, total: 90, color: 'emerald' },
          { label: 'Bereavement', used: 0, total: 5, color: 'slate' },
        ].map((b) => (
          <div key={b.label} className="card p-4">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">{b.label}</p>
            <p className="text-2xl font-bold mt-1 text-slate-900">{b.total - b.used}</p>
            <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2">
              <div className={`h-1.5 rounded-full ${balanceBarColorMap[b.color] ?? 'bg-slate-500'}`} style={{ width: `${(b.used / b.total) * 100}%` }} />
            </div>
            <p className="text-[10px] text-slate-400 mt-1">{b.used} used of {b.total}</p>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 flex-wrap">
        {['all', 'pending', 'approved', 'rejected'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === f ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'}`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Requests List */}
      <div className="space-y-3">
        {filtered.map((req) => (
          <div key={req.id} className="card-hover p-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-lg flex-shrink-0 ${
                  req.type === 'vacation' ? 'bg-blue-50' : req.type === 'sick' ? 'bg-amber-50' : req.type === 'personal' ? 'bg-purple-50' : req.type === 'parental' ? 'bg-emerald-50' : 'bg-slate-50'
                }`}>
                  {leaveTypes.find(l => l.value === req.type)?.emoji}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-slate-900">{leaveTypes.find(l => l.value === req.type)?.label}</p>
                  <p className="text-sm text-slate-500 mt-0.5 truncate">
                    <CalendarDays size={13} className="inline mr-1" />
                    {req.startDate} → {req.endDate}
                  </p>
                  <p className="text-sm text-slate-400 mt-1 line-clamp-2">{req.reason}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0 self-end sm:self-auto">
                <span className={`badge ${
                  req.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                  req.status === 'approved' ? 'bg-emerald-100 text-emerald-700' :
                  'bg-red-100 text-red-700'
                } gap-1`}>
                  {req.status === 'pending' ? <Clock size={12} /> : req.status === 'approved' ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                  {req.status}
                </span>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <CalendarDays size={48} className="mx-auto text-slate-200 mb-4" />
            <p className="text-slate-400 font-medium">No leave requests found</p>
          </div>
        )}
      </div>

      {/* New Request Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h2 className="text-xl font-bold text-slate-900">New Time Off Request</h2>
              <button onClick={() => setShowForm(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                <X size={20} className="text-slate-400" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Leave Type</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {leaveTypes.map((lt) => (
                    <button
                      key={lt.value}
                      type="button"
                      onClick={() => setForm({ ...form, type: lt.value as LeaveRequest['type'] })}
                      className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all ${
                        form.type === lt.value ? 'border-indigo-500 bg-indigo-50' : 'border-slate-100 hover:border-slate-200'
                      }`}
                    >
                      <span className="text-lg">{lt.emoji}</span>
                      <span className="text-xs font-medium">{lt.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Start Date</label>
                  <input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} className="input-field" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">End Date</label>
                  <input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} className="input-field" required />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Reason</label>
                <textarea value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} className="input-field min-h-[100px] resize-none" placeholder="Provide a brief reason..." required />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary flex items-center gap-2">
                  <Send size={16} /> Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}




