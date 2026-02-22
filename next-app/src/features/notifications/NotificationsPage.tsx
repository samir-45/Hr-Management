'use client';

import { useNotificationStore } from '@/lib/store';
import { Bell, CheckCheck, Send, Clock, Plus, X } from 'lucide-react';
import { useState } from 'react';
import type { Notification } from '@/types';

export default function NotificationsPage() {
  const { notifications, markAsRead, markAllAsRead, addNotification } = useNotificationStore();
  const [showCompose, setShowCompose] = useState(false);
  const [form, setForm] = useState<{
    title: string;
    message: string;
    type: Extract<Notification['type'], 'holiday' | 'announcement'>;
  }>({ title: '', message: '', type: 'holiday' });

  const unreadCount = notifications.filter((n) => !n.read).length;

  const typeIcons: Record<string, { icon: string; bg: string }> = {
    leave_approved: { icon: '✅', bg: 'bg-emerald-50' },
    leave_rejected: { icon: '❌', bg: 'bg-red-50' },
    holiday: { icon: '🎉', bg: 'bg-purple-50' },
    announcement: { icon: '📢', bg: 'bg-blue-50' },
    onboarding: { icon: '👋', bg: 'bg-amber-50' },
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    addNotification({
      id: `N-${Date.now()}`,
      title: form.title,
      message: form.message,
      type: form.type,
      date: new Date().toISOString().split('T')[0],
      read: false,
      recipientId: 'all',
    });
    setShowCompose(false);
    setForm({ title: '', message: '', type: 'holiday' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="section-title">Notifications</h1>
          <p className="text-slate-500 mt-1">Send automated notifications for approved holidays and announcements</p>
        </div>
        <div className="flex gap-3 self-start">
          {unreadCount > 0 && (
            <button onClick={markAllAsRead} className="btn-secondary flex items-center gap-2">
              <CheckCheck size={16} /> <span className="hidden sm:inline">Mark All</span> Read
            </button>
          )}
          <button onClick={() => setShowCompose(true)} className="btn-primary flex items-center gap-2">
            <Plus size={16} /> Compose
          </button>
        </div>
      </div>

      {/* Notification List */}
      <div className="space-y-2">
        {notifications.map((n) => {
          const typeInfo = typeIcons[n.type] || typeIcons.announcement;
          return (
            <div
              key={n.id}
              onClick={() => !n.read && markAsRead(n.id)}
              className={`card p-5 cursor-pointer transition-all hover:border-slate-300/60 ${
                !n.read ? 'border-l-4 border-l-indigo-500 bg-indigo-50/30' : ''
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-11 h-11 ${typeInfo.bg} rounded-xl flex items-center justify-center text-lg flex-shrink-0`}>
                  {typeInfo.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className={`font-semibold text-sm ${!n.read ? 'text-slate-900' : 'text-slate-700'}`}>{n.title}</p>
                    {!n.read && <span className="w-2 h-2 bg-indigo-600 rounded-full flex-shrink-0" />}
                  </div>
                  <p className="text-sm text-slate-500 line-clamp-2">{n.message}</p>
                  <p className="text-xs text-slate-400 mt-1.5 flex items-center gap-1">
                    <Clock size={11} /> {n.date}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
        {notifications.length === 0 && (
          <div className="text-center py-16">
            <Bell size={48} className="mx-auto text-slate-200 mb-4" />
            <p className="text-slate-400 font-medium">No notifications yet</p>
          </div>
        )}
      </div>

      {/* Compose Modal */}
      {showCompose && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h2 className="text-xl font-bold text-slate-900">Send Notification</h2>
              <button onClick={() => setShowCompose(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                <X size={20} className="text-slate-400" />
              </button>
            </div>
            <form onSubmit={handleSend} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Type</label>
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as 'holiday' | 'announcement' })} className="input-field">
                  <option value="holiday">Holiday Notice</option>
                  <option value="announcement">Announcement</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Title</label>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field" placeholder="Notification title..." required />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Message</label>
                <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="input-field min-h-[120px] resize-none" placeholder="Write your message..." required />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowCompose(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary flex items-center gap-2">
                  <Send size={16} /> Send to All
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}



