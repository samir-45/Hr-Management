'use client';

import { useState } from 'react';
import { useAuthStore, useEmployeeStore } from '@/lib/store';
import { User, Mail, Phone, MapPin, Building2, Briefcase, Calendar, Save, Edit3, X, CheckCircle2 } from 'lucide-react';

export default function ProfilePage() {
  const { currentUser } = useAuthStore();
  const { updateEmployee } = useEmployeeStore();
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    address: currentUser?.address || '',
  });

  const handleSave = () => {
    if (currentUser) {
      updateEmployee(currentUser.id, form);
    }
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (!currentUser) return null;

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="section-title">My Profile</h1>
          <p className="text-slate-500 mt-1">Manage your personal contact details</p>
        </div>
        {!editing ? (
          <button onClick={() => setEditing(true)} className="btn-primary flex items-center gap-2 self-start">
            <Edit3 size={16} /> Edit Profile
          </button>
        ) : (
          <div className="flex gap-2 self-start">
            <button onClick={() => setEditing(false)} className="btn-secondary flex items-center gap-2">
              <X size={16} /> Cancel
            </button>
            <button onClick={handleSave} className="btn-primary flex items-center gap-2">
              <Save size={16} /> Save Changes
            </button>
          </div>
        )}
      </div>

      {saved && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-xl flex items-center gap-2">
          <CheckCircle2 size={18} /> Profile updated successfully!
        </div>
      )}

      {/* Profile Header */}
      <div className="card p-5 sm:p-8">
        <div className="flex flex-col sm:flex-row items-center sm:items-center gap-4 sm:gap-6 text-center sm:text-left">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xl sm:text-2xl font-bold shadow-lg shadow-indigo-500/20 flex-shrink-0">
            {currentUser.avatar}
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{currentUser.firstName} {currentUser.lastName}</h2>
            <p className="text-slate-500 mt-0.5">{currentUser.position}</p>
            <div className="flex items-center justify-center sm:justify-start gap-4 mt-2">
              <span className="badge bg-indigo-100 text-indigo-700">{currentUser.department}</span>
              <span className="badge bg-emerald-100 text-emerald-700 capitalize">{currentUser.status}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Contact Information */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-5 flex items-center gap-2">
            <User size={20} className="text-indigo-600" /> Contact Information
          </h3>
          <div className="space-y-5">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-500 mb-1.5">
                <Mail size={14} /> Email Address
              </label>
              {editing ? (
                <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" />
              ) : (
                <p className="text-slate-900 font-medium">{currentUser.email}</p>
              )}
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-500 mb-1.5">
                <Phone size={14} /> Phone Number
              </label>
              {editing ? (
                <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" />
              ) : (
                <p className="text-slate-900 font-medium">{currentUser.phone}</p>
              )}
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-500 mb-1.5">
                <MapPin size={14} /> Address
              </label>
              {editing ? (
                <textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="input-field min-h-[80px] resize-none" />
              ) : (
                <p className="text-slate-900 font-medium">{currentUser.address || 'Not provided'}</p>
              )}
            </div>
          </div>
        </div>

        {/* Employment Information */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-5 flex items-center gap-2">
            <Briefcase size={20} className="text-indigo-600" /> Employment Details
          </h3>
          <div className="space-y-5">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-500 mb-1.5">
                <Building2 size={14} /> Department
              </label>
              <p className="text-slate-900 font-medium">{currentUser.department}</p>
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-500 mb-1.5">
                <Briefcase size={14} /> Position
              </label>
              <p className="text-slate-900 font-medium">{currentUser.position}</p>
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-500 mb-1.5">
                <Calendar size={14} /> Join Date
              </label>
              <p className="text-slate-900 font-medium">{currentUser.joinDate}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-500 mb-1.5 block">Employee ID</label>
              <p className="text-slate-900 font-medium font-mono">{currentUser.id}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



