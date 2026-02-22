'use client';

import { useAuthStore, usePayrollStore } from '@/lib/store';
import { FileText, Download, DollarSign, TrendingUp, TrendingDown, Search } from 'lucide-react';
import { useState } from 'react';

export default function PayrollPage() {
  const { currentUser } = useAuthStore();
  const { slips } = usePayrollStore();
  const [search, setSearch] = useState('');

  const mySlips = slips.filter((s) => s.employeeId === currentUser?.id);
  const filtered = search
    ? mySlips.filter((s) => s.month.toLowerCase().includes(search.toLowerCase()) || s.year.toString().includes(search))
    : mySlips;

  const latestSlip = mySlips[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-title">Payroll Slips</h1>
        <p className="text-slate-500 mt-1">View your monthly payroll breakdown</p>
      </div>

      {/* Summary Cards */}
      {latestSlip && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <div className="card p-4 sm:p-5 bg-gradient-to-br from-indigo-600 to-indigo-700 text-white border-0 col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign size={18} className="opacity-80" />
              <span className="text-sm opacity-80">Net Pay</span>
            </div>
            <p className="text-2xl sm:text-3xl font-bold">${latestSlip.netPay.toLocaleString()}</p>
            <p className="text-xs opacity-60 mt-1">{latestSlip.month} {latestSlip.year}</p>
          </div>
          <div className="card p-4 sm:p-5">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={18} className="text-emerald-500" />
              <span className="text-sm text-slate-500">Basic Salary</span>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-slate-900">${latestSlip.basicSalary.toLocaleString()}</p>
          </div>
          <div className="card p-4 sm:p-5">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={18} className="text-cyan-500" />
              <span className="text-sm text-slate-500">Allowances</span>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-slate-900">${latestSlip.allowances.toLocaleString()}</p>
          </div>
          <div className="card p-4 sm:p-5">
            <div className="flex items-center gap-2 mb-2">
              <TrendingDown size={18} className="text-red-500" />
              <span className="text-sm text-slate-500">Deductions + Tax</span>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-slate-900">${(latestSlip.deductions + latestSlip.tax).toLocaleString()}</p>
          </div>
        </div>
      )}

      {/* Search */}
      <div className="relative max-w-sm">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-field pl-10"
          placeholder="Search by month or year..."
        />
      </div>

      {/* Payroll Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Period</th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Basic</th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Allowances</th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Deductions</th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Tax</th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Net Pay</th>
                <th className="text-center px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((slip) => (
                <tr key={slip.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-medium text-slate-900 text-sm">{slip.month} {slip.year}</p>
                    {slip.paidDate && <p className="text-xs text-slate-400">Paid: {slip.paidDate}</p>}
                  </td>
                  <td className="text-right px-6 py-4 text-sm text-slate-700">${slip.basicSalary.toLocaleString()}</td>
                  <td className="text-right px-6 py-4 text-sm text-emerald-600">+${slip.allowances.toLocaleString()}</td>
                  <td className="text-right px-6 py-4 text-sm text-red-500">-${slip.deductions.toLocaleString()}</td>
                  <td className="text-right px-6 py-4 text-sm text-red-500">-${slip.tax.toLocaleString()}</td>
                  <td className="text-right px-6 py-4 text-sm font-semibold text-slate-900">${slip.netPay.toLocaleString()}</td>
                  <td className="text-center px-6 py-4">
                    <span className={`badge ${slip.status === 'paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                      {slip.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="p-2 hover:bg-indigo-50 rounded-lg transition-colors text-indigo-600" title="Download">
                      <Download size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <FileText size={48} className="mx-auto text-slate-200 mb-4" />
            <p className="text-slate-400 font-medium">No payroll slips found</p>
          </div>
        )}
      </div>
    </div>
  );
}



