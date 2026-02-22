import { useAttendanceStore } from '../store';
import { CalendarCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useMemo } from 'react';

export default function AttendancePage() {
  const { records } = useAttendanceStore();
  const [selectedDept, setSelectedDept] = useState<string>('all');
  const [currentMonth] = useState({ month: 1, year: 2026 }); // Feb 2026

  const departments = useMemo(() => {
    const depts = new Set(records.map((r) => r.department));
    return ['all', ...Array.from(depts)];
  }, [records]);

  const filteredRecords = selectedDept === 'all' ? records : records.filter((r) => r.department === selectedDept);

  const employees = useMemo(() => {
    const empMap = new Map<string, { id: string; name: string; dept: string }>();
    filteredRecords.forEach((r) => empMap.set(r.employeeId, { id: r.employeeId, name: r.employeeName, dept: r.department }));
    return Array.from(empMap.values());
  }, [filteredRecords]);

  const daysInMonth = new Date(currentMonth.year, currentMonth.month + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const getStatus = (empId: string, day: number) => {
    const dateStr = `2026-02-${String(day).padStart(2, '0')}`;
    const dayOfWeek = new Date(dateStr).getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) return 'weekend';
    const record = filteredRecords.find((r) => r.employeeId === empId && r.date === dateStr);
    return record?.status || 'unknown';
  };

  const statusColors: Record<string, string> = {
    present: 'bg-emerald-500',
    absent: 'bg-red-500',
    leave: 'bg-amber-500',
    'half-day': 'bg-cyan-500',
    holiday: 'bg-purple-500',
    weekend: 'bg-slate-200',
    unknown: 'bg-slate-100',
  };

  const stats = useMemo(() => {
    const total = filteredRecords.length;
    const present = filteredRecords.filter(r => r.status === 'present').length;
    const absent = filteredRecords.filter(r => r.status === 'absent').length;
    const onLeave = filteredRecords.filter(r => r.status === 'leave').length;
    return { total, present, absent, onLeave, rate: total > 0 ? Math.round((present / total) * 100) : 0 };
  }, [filteredRecords]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-title">Attendance Calendar</h1>
        <p className="text-slate-500 mt-1">Track department-wide attendance for February 2026</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-emerald-600">{stats.rate}%</p>
          <p className="text-xs text-slate-500">Attendance Rate</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-slate-900">{stats.present}</p>
          <p className="text-xs text-slate-500">Present Days</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-red-500">{stats.absent}</p>
          <p className="text-xs text-slate-500">Absent Days</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-amber-500">{stats.onLeave}</p>
          <p className="text-xs text-slate-500">Leave Days</p>
        </div>
      </div>

      {/* Department Filter */}
      <div className="flex gap-2 flex-wrap">
        {departments.map((dept) => (
          <button
            key={dept}
            onClick={() => setSelectedDept(dept)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              selectedDept === dept ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            {dept === 'all' ? 'All Departments' : dept}
          </button>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 sticky left-0 bg-white min-w-[180px] z-10">Employee</th>
                {days.map((d) => {
                  const dateStr = `2026-02-${String(d).padStart(2, '0')}`;
                  const dayOfWeek = new Date(dateStr).getDay();
                  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
                  return (
                    <th key={d} className={`px-1 py-3 text-[10px] font-medium text-center min-w-[32px] ${isWeekend ? 'text-slate-300' : 'text-slate-500'}`}>
                      {d}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {employees.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-50/50">
                  <td className="px-4 py-2.5 sticky left-0 bg-white z-10">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0">
                        {emp.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-900 truncate">{emp.name}</p>
                        <p className="text-[10px] text-slate-400">{emp.dept}</p>
                      </div>
                    </div>
                  </td>
                  {days.map((d) => {
                    const status = getStatus(emp.id, d);
                    return (
                      <td key={d} className="px-1 py-2.5 text-center">
                        <div className={`w-6 h-6 ${statusColors[status]} rounded-md mx-auto`} title={`${status}`} />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 px-1">
        {Object.entries(statusColors).filter(([k]) => k !== 'unknown').map(([status, color]) => (
          <div key={status} className="flex items-center gap-2">
            <div className={`w-4 h-4 ${color} rounded`} />
            <span className="text-xs text-slate-500 capitalize">{status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
