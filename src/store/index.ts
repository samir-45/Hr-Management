import { create } from 'zustand';
import type {
  Employee, LeaveRequest, PayrollSlip, Document,
  Notification, AttendanceRecord, Role
} from '../types';

// ── Auth Store ──
interface AuthState {
  currentUser: Employee | null;
  currentRole: Role;
  isAuthenticated: boolean;
  login: (user: Employee) => void;
  logout: () => void;
  switchRole: (role: Role) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  currentUser: null,
  currentRole: 'employee',
  isAuthenticated: false,
  login: (user) => set({ currentUser: user, currentRole: user.role, isAuthenticated: true }),
  logout: () => set({ currentUser: null, currentRole: 'employee', isAuthenticated: false }),
  switchRole: (role) => set({ currentRole: role }),
}));

// ── Leave Store ──
interface LeaveState {
  requests: LeaveRequest[];
  addRequest: (req: LeaveRequest) => void;
  updateStatus: (id: string, status: 'approved' | 'rejected', reviewedBy: string) => void;
}

export const useLeaveStore = create<LeaveState>((set) => ({
  requests: [
    {
      id: 'LR-001', employeeId: 'EMP-002', employeeName: 'Sarah Chen', department: 'Engineering',
      type: 'vacation', startDate: '2026-03-01', endDate: '2026-03-05', reason: 'Family vacation to Japan',
      status: 'pending', createdAt: '2026-02-18',
    },
    {
      id: 'LR-002', employeeId: 'EMP-003', employeeName: 'Marcus Johnson', department: 'Design',
      type: 'sick', startDate: '2026-02-20', endDate: '2026-02-21', reason: 'Flu symptoms',
      status: 'pending', createdAt: '2026-02-19',
    },
    {
      id: 'LR-003', employeeId: 'EMP-004', employeeName: 'Emily Rodriguez', department: 'Marketing',
      type: 'personal', startDate: '2026-02-25', endDate: '2026-02-25', reason: 'Personal appointment',
      status: 'approved', createdAt: '2026-02-15', reviewedBy: 'EMP-001', reviewedAt: '2026-02-16',
    },
    {
      id: 'LR-004', employeeId: 'EMP-005', employeeName: 'David Kim', department: 'Engineering',
      type: 'parental', startDate: '2026-04-01', endDate: '2026-06-30', reason: 'Paternity leave',
      status: 'pending', createdAt: '2026-02-20',
    },
    {
      id: 'LR-005', employeeId: 'EMP-006', employeeName: 'Aisha Patel', department: 'Finance',
      type: 'vacation', startDate: '2026-03-10', endDate: '2026-03-14', reason: 'Spring break trip',
      status: 'rejected', createdAt: '2026-02-10', reviewedBy: 'EMP-001', reviewedAt: '2026-02-12',
    },
  ],
  addRequest: (req) => set((s) => ({ requests: [req, ...s.requests] })),
  updateStatus: (id, status, reviewedBy) =>
    set((s) => ({
      requests: s.requests.map((r) =>
        r.id === id ? { ...r, status, reviewedBy, reviewedAt: new Date().toISOString().split('T')[0] } : r
      ),
    })),
}));

// ── Payroll Store ──
interface PayrollState {
  slips: PayrollSlip[];
}

export const usePayrollStore = create<PayrollState>(() => ({
  slips: [
    { id: 'PS-001', employeeId: 'EMP-001', month: 'January', year: 2026, basicSalary: 8500, allowances: 1200, deductions: 450, tax: 1850, netPay: 7400, status: 'paid', paidDate: '2026-01-31' },
    { id: 'PS-002', employeeId: 'EMP-001', month: 'February', year: 2026, basicSalary: 8500, allowances: 1200, deductions: 450, tax: 1850, netPay: 7400, status: 'generated' },
    { id: 'PS-003', employeeId: 'EMP-001', month: 'December', year: 2025, basicSalary: 8500, allowances: 1200, deductions: 450, tax: 1850, netPay: 7400, status: 'paid', paidDate: '2025-12-31' },
    { id: 'PS-004', employeeId: 'EMP-001', month: 'November', year: 2025, basicSalary: 8500, allowances: 1100, deductions: 400, tax: 1840, netPay: 7360, status: 'paid', paidDate: '2025-11-30' },
    { id: 'PS-005', employeeId: 'EMP-001', month: 'October', year: 2025, basicSalary: 8500, allowances: 1100, deductions: 400, tax: 1840, netPay: 7360, status: 'paid', paidDate: '2025-10-31' },
    { id: 'PS-006', employeeId: 'EMP-001', month: 'September', year: 2025, basicSalary: 8200, allowances: 1000, deductions: 380, tax: 1764, netPay: 7056, status: 'paid', paidDate: '2025-09-30' },
  ],
}));

// ── Document Store ──
interface DocumentState {
  documents: Document[];
  addDocument: (doc: Document) => void;
  removeDocument: (id: string) => void;
}

export const useDocumentStore = create<DocumentState>((set) => ({
  documents: [
    { id: 'DOC-001', employeeId: 'EMP-001', name: 'Employment Contract', type: 'contract', category: 'Legal', uploadDate: '2024-01-15', fileSize: '2.4 MB', status: 'active' },
    { id: 'DOC-002', employeeId: 'EMP-001', name: 'National ID Card', type: 'id', category: 'Identification', uploadDate: '2024-01-15', fileSize: '1.1 MB', status: 'active' },
    { id: 'DOC-003', employeeId: 'EMP-001', name: 'NDA Agreement', type: 'contract', category: 'Legal', uploadDate: '2024-01-20', fileSize: '890 KB', status: 'active' },
    { id: 'DOC-004', employeeId: 'EMP-001', name: 'Health Insurance Card', type: 'id', category: 'Benefits', uploadDate: '2024-02-01', fileSize: '540 KB', status: 'active' },
    { id: 'DOC-005', employeeId: 'EMP-001', name: 'AWS Certification', type: 'certificate', category: 'Certifications', uploadDate: '2025-06-15', fileSize: '1.8 MB', status: 'active' },
    { id: 'DOC-006', employeeId: 'EMP-001', name: 'Previous Employment Letter', type: 'other', category: 'Career', uploadDate: '2024-01-15', fileSize: '320 KB', status: 'archived' },
  ],
  addDocument: (doc) => set((s) => ({ documents: [doc, ...s.documents] })),
  removeDocument: (id) => set((s) => ({ documents: s.documents.filter((d) => d.id !== id) })),
}));

// ── Notification Store ──
interface NotificationState {
  notifications: Notification[];
  addNotification: (n: Notification) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [
    { id: 'N-001', title: 'Leave Approved', message: 'Your vacation request for Mar 1-5 has been approved.', type: 'leave_approved', date: '2026-02-20', read: false, recipientId: 'EMP-002' },
    { id: 'N-002', title: 'Holiday Notice', message: 'Office will be closed on March 17 for St. Patrick\'s Day.', type: 'holiday', date: '2026-02-19', read: false, recipientId: 'all' },
    { id: 'N-003', title: 'New Hire Onboarding', message: 'Welcome Alex Thompson! Please complete your onboarding steps.', type: 'onboarding', date: '2026-02-18', read: true, recipientId: 'EMP-007' },
    { id: 'N-004', title: 'Payroll Generated', message: 'February 2026 payroll slips are now available.', type: 'announcement', date: '2026-02-21', read: false, recipientId: 'all' },
  ],
  addNotification: (n) => set((s) => ({ notifications: [n, ...s.notifications] })),
  markAsRead: (id) =>
    set((s) => ({
      notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    })),
  markAllAsRead: () =>
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, read: true })),
    })),
}));

// ── Attendance Store ──
interface AttendanceState {
  records: AttendanceRecord[];
}

const generateAttendanceData = (): AttendanceRecord[] => {
  const employees = [
    { id: 'EMP-001', name: 'Alex Morgan', dept: 'Engineering' },
    { id: 'EMP-002', name: 'Sarah Chen', dept: 'Engineering' },
    { id: 'EMP-003', name: 'Marcus Johnson', dept: 'Design' },
    { id: 'EMP-004', name: 'Emily Rodriguez', dept: 'Marketing' },
    { id: 'EMP-005', name: 'David Kim', dept: 'Engineering' },
    { id: 'EMP-006', name: 'Aisha Patel', dept: 'Finance' },
  ];
  const records: AttendanceRecord[] = [];
  const statuses: AttendanceRecord['status'][] = ['present', 'present', 'present', 'present', 'present', 'absent', 'leave', 'half-day'];

  for (let day = 1; day <= 28; day++) {
    const dateStr = `2026-02-${String(day).padStart(2, '0')}`;
    const dayOfWeek = new Date(dateStr).getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) continue;
    for (const emp of employees) {
      records.push({
        date: dateStr,
        employeeId: emp.id,
        employeeName: emp.name,
        status: day > 21 ? 'present' : statuses[Math.floor(Math.random() * statuses.length)],
        department: emp.dept,
      });
    }
  }
  return records;
};

export const useAttendanceStore = create<AttendanceState>(() => ({
  records: generateAttendanceData(),
}));

// ── Employee Store ──
interface EmployeeState {
  employees: Employee[];
  updateEmployee: (id: string, updates: Partial<Employee>) => void;
}

export const useEmployeeStore = create<EmployeeState>((set) => ({
  employees: [
    { id: 'EMP-001', firstName: 'Alex', lastName: 'Morgan', email: 'alex.morgan@company.com', phone: '+1 (555) 123-4567', address: '123 Tech Lane, San Francisco, CA 94102', department: 'Engineering', position: 'Engineering Manager', managerId: null, role: 'manager', avatar: 'AM', joinDate: '2024-01-15', status: 'active' },
    { id: 'EMP-002', firstName: 'Sarah', lastName: 'Chen', email: 'sarah.chen@company.com', phone: '+1 (555) 234-5678', address: '456 Innovation Blvd, San Francisco, CA 94103', department: 'Engineering', position: 'Senior Developer', managerId: 'EMP-001', role: 'employee', avatar: 'SC', joinDate: '2024-03-01', status: 'active' },
    { id: 'EMP-003', firstName: 'Marcus', lastName: 'Johnson', email: 'marcus.j@company.com', phone: '+1 (555) 345-6789', address: '789 Design Ave, San Francisco, CA 94104', department: 'Design', position: 'Lead Designer', managerId: 'EMP-001', role: 'employee', avatar: 'MJ', joinDate: '2024-02-15', status: 'active' },
    { id: 'EMP-004', firstName: 'Emily', lastName: 'Rodriguez', email: 'emily.r@company.com', phone: '+1 (555) 456-7890', address: '321 Market St, San Francisco, CA 94105', department: 'Marketing', position: 'Marketing Lead', managerId: 'EMP-001', role: 'employee', avatar: 'ER', joinDate: '2024-04-10', status: 'active' },
    { id: 'EMP-005', firstName: 'David', lastName: 'Kim', email: 'david.kim@company.com', phone: '+1 (555) 567-8901', address: '555 Code Way, San Francisco, CA 94106', department: 'Engineering', position: 'Full-Stack Developer', managerId: 'EMP-001', role: 'employee', avatar: 'DK', joinDate: '2024-06-01', status: 'active' },
    { id: 'EMP-006', firstName: 'Aisha', lastName: 'Patel', email: 'aisha.p@company.com', phone: '+1 (555) 678-9012', address: '777 Finance Row, San Francisco, CA 94107', department: 'Finance', position: 'Finance Analyst', managerId: 'EMP-001', role: 'employee', avatar: 'AP', joinDate: '2024-05-20', status: 'active' },
    { id: 'EMP-007', firstName: 'Alex', lastName: 'Thompson', email: 'alex.t@company.com', phone: '+1 (555) 789-0123', address: '', department: 'Engineering', position: 'Junior Developer', managerId: 'EMP-001', role: 'employee', avatar: 'AT', joinDate: '2026-02-18', status: 'onboarding' },
  ],
  updateEmployee: (id, updates) =>
    set((s) => ({
      employees: s.employees.map((e) => (e.id === id ? { ...e, ...updates } : e)),
    })),
}));
