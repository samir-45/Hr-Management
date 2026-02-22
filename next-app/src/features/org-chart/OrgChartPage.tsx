'use client';

import { useEmployeeStore } from '@/lib/store';
import { Users, ChevronDown, ChevronRight as ChevronRightIcon } from 'lucide-react';
import { useState } from 'react';
import type { OrgNode } from '@/types';

export default function OrgChartPage() {
  const { employees } = useEmployeeStore();

  // Build org tree from employees
  const buildTree = (): OrgNode | null => {
    const manager = employees.find((e) => e.managerId === null && e.status === 'active');
    if (!manager) return null;

    const buildNode = (emp: typeof employees[0]): OrgNode => ({
      id: emp.id,
      name: `${emp.firstName} ${emp.lastName}`,
      position: emp.position,
      department: emp.department,
      avatar: emp.avatar,
      children: employees
        .filter((e) => e.managerId === emp.id && e.status === 'active')
        .map(buildNode),
    });

    return buildNode(manager);
  };

  const root = buildTree();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-title">Organization Chart</h1>
        <p className="text-slate-500 mt-1">Reporting lines and team structure</p>
      </div>

      {root ? (
        <div className="card p-4 sm:p-8 overflow-x-auto">
          <div className="min-w-[600px] sm:min-w-[700px]">
            <OrgTreeNode node={root} level={0} />
          </div>
        </div>
      ) : (
        <div className="text-center py-16">
          <Users size={48} className="mx-auto text-slate-200 mb-4" />
          <p className="text-slate-400 font-medium">No organization data available</p>
        </div>
      )}

      {/* Team Overview */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Team Directory</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {employees.filter(e => e.status === 'active').map((emp) => (
            <div key={emp.id} className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 hover:bg-slate-100/80 transition-colors">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                {emp.avatar}
              </div>
              <div className="min-w-0">
                <p className="font-medium text-sm text-slate-900">{emp.firstName} {emp.lastName}</p>
                <p className="text-xs text-slate-500">{emp.position}</p>
                <p className="text-[10px] text-slate-400">{emp.department}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function OrgTreeNode({ node, level }: { node: OrgNode; level: number }) {
  const [expanded, setExpanded] = useState(true);
  const hasChildren = node.children.length > 0;

  const deptColors: Record<string, string> = {
    Engineering: 'from-indigo-500 to-blue-600',
    Design: 'from-pink-500 to-rose-600',
    Marketing: 'from-amber-500 to-orange-600',
    Finance: 'from-emerald-500 to-green-600',
  };

  return (
    <div className={`${level > 0 ? 'ml-4 sm:ml-8 pl-4 sm:pl-6 border-l-2 border-slate-200' : ''}`}>
      <div className="flex items-center gap-3 py-3 group">
        {hasChildren && (
          <button onClick={() => setExpanded(!expanded)} className="p-1 hover:bg-slate-100 rounded-lg transition-colors">
            {expanded ? <ChevronDown size={16} className="text-slate-400" /> : <ChevronRightIcon size={16} className="text-slate-400" />}
          </button>
        )}
        {!hasChildren && <div className="w-7" />}
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${deptColors[node.department] || 'from-slate-500 to-slate-600'} flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-indigo-500/10`}>
          {node.avatar}
        </div>
        <div>
          <p className="font-semibold text-slate-900">{node.name}</p>
          <p className="text-sm text-slate-500">{node.position}</p>
          <span className="text-[10px] text-slate-400 uppercase tracking-wider">{node.department}</span>
        </div>
        {node.children.length > 0 && (
          <span className="ml-auto badge bg-slate-100 text-slate-500">{node.children.length} reports</span>
        )}
      </div>
      {expanded && hasChildren && (
        <div>
          {node.children.map((child) => (
            <OrgTreeNode key={child.id} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
}



