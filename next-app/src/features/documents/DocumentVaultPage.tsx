'use client';

import { useDocumentStore, useAuthStore } from '@/lib/store';
import { FolderLock, Upload, FileText, Eye, Trash2, Search, X, Shield, File, Award, Briefcase } from 'lucide-react';
import { useState } from 'react';
import type { Document } from '@/types';

export default function DocumentVaultPage() {
  const { documents, addDocument, removeDocument } = useDocumentStore();
  const { currentUser } = useAuthStore();
  const [showUpload, setShowUpload] = useState(false);
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ name: '', type: 'contract' as Document['type'], category: '' });

  const myDocs = documents.filter((d) => d.employeeId === currentUser?.id);
  const filtered = myDocs
    .filter((d) => filter === 'all' || d.type === filter)
    .filter((d) => !search || d.name.toLowerCase().includes(search.toLowerCase()));

  const typeIcons: Record<string, { icon: React.ReactNode; bg: string }> = {
    contract: { icon: <FileText size={20} className="text-indigo-600" />, bg: 'bg-indigo-50' },
    id: { icon: <Shield size={20} className="text-emerald-600" />, bg: 'bg-emerald-50' },
    certificate: { icon: <Award size={20} className="text-amber-600" />, bg: 'bg-amber-50' },
    policy: { icon: <File size={20} className="text-purple-600" />, bg: 'bg-purple-50' },
    other: { icon: <Briefcase size={20} className="text-slate-600" />, bg: 'bg-slate-50' },
  };

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    const newDoc: Document = {
      id: `DOC-${Date.now()}`,
      employeeId: currentUser?.id || '',
      name: form.name,
      type: form.type,
      category: form.category || form.type,
      uploadDate: new Date().toISOString().split('T')[0],
      fileSize: `${(Math.random() * 5 + 0.5).toFixed(1)} MB`,
      status: 'active',
    };
    addDocument(newDoc);
    setShowUpload(false);
    setForm({ name: '', type: 'contract', category: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="section-title">Document Vault</h1>
          <p className="text-slate-500 mt-1">Securely store employment contracts and identification papers</p>
        </div>
        <button onClick={() => setShowUpload(true)} className="btn-primary flex items-center gap-2 self-start">
          <Upload size={16} /> Upload Document
        </button>
      </div>

      {/* Storage Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: 'All Documents', count: myDocs.length, type: 'all' },
          { label: 'Contracts', count: myDocs.filter(d => d.type === 'contract').length, type: 'contract' },
          { label: 'Identification', count: myDocs.filter(d => d.type === 'id').length, type: 'id' },
          { label: 'Certificates', count: myDocs.filter(d => d.type === 'certificate').length, type: 'certificate' },
          { label: 'Other', count: myDocs.filter(d => d.type === 'policy' || d.type === 'other').length, type: 'other' },
        ].map((s) => (
          <button
            key={s.type}
            onClick={() => setFilter(s.type === 'other' ? 'all' : s.type)}
            className={`card p-4 text-left transition-all hover:border-indigo-200 ${filter === s.type ? 'border-indigo-400 bg-indigo-50/50' : ''}`}
          >
            <p className="text-2xl font-bold text-slate-900">{s.count}</p>
            <p className="text-xs text-slate-500">{s.label}</p>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} className="input-field pl-10" placeholder="Search documents..." />
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((doc) => {
          const typeInfo = typeIcons[doc.type] || typeIcons.other;
          return (
            <div key={doc.id} className="card-hover p-5">
              <div className="flex items-start justify-between mb-3">
                <div className={`w-11 h-11 ${typeInfo.bg} rounded-xl flex items-center justify-center`}>
                  {typeInfo.icon}
                </div>
                <div className="flex items-center gap-1">
                  <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors text-slate-400 hover:text-indigo-600">
                    <Eye size={14} />
                  </button>
                  <button onClick={() => removeDocument(doc.id)} className="p-1.5 hover:bg-red-50 rounded-lg transition-colors text-slate-400 hover:text-red-600">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <h3 className="font-semibold text-sm text-slate-900 mb-1">{doc.name}</h3>
              <p className="text-xs text-slate-500">{doc.category}</p>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
                <span className="text-[10px] text-slate-400">{doc.uploadDate}</span>
                <span className="text-[10px] text-slate-400">{doc.fileSize}</span>
                <span className={`badge text-[10px] ${doc.status === 'active' ? 'bg-emerald-100 text-emerald-700' : doc.status === 'expired' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-500'}`}>
                  {doc.status}
                </span>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-16">
            <FolderLock size={48} className="mx-auto text-slate-200 mb-4" />
            <p className="text-slate-400 font-medium">No documents found</p>
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {showUpload && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h2 className="text-xl font-bold text-slate-900">Upload Document</h2>
              <button onClick={() => setShowUpload(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                <X size={20} className="text-slate-400" />
              </button>
            </div>
            <form onSubmit={handleUpload} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Document Name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" placeholder="e.g., Employment Contract" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Document Type</label>
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as Document['type'] })} className="input-field">
                  <option value="contract">Employment Contract</option>
                  <option value="id">Identification Document</option>
                  <option value="certificate">Certificate</option>
                  <option value="policy">Policy Document</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Category</label>
                <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field" placeholder="e.g., Legal, Benefits, Certifications" />
              </div>
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:border-indigo-300 transition-colors cursor-pointer">
                <Upload size={32} className="mx-auto text-slate-300 mb-2" />
                <p className="text-sm text-slate-500">Click to upload or drag and drop</p>
                <p className="text-xs text-slate-400 mt-1">PDF, JPG, PNG up to 10MB</p>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowUpload(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary flex items-center gap-2">
                  <Upload size={16} /> Upload
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}



