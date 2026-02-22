export type Role = 'employee' | 'manager' | 'admin';

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  department: string;
  position: string;
  managerId: string | null;
  role: Role;
  avatar: string;
  joinDate: string;
  status: 'active' | 'onboarding' | 'inactive';
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  type: 'vacation' | 'sick' | 'personal' | 'parental' | 'bereavement';
  startDate: string;
  endDate: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  reviewedBy?: string;
  reviewedAt?: string;
}

export interface PayrollSlip {
  id: string;
  employeeId: string;
  month: string;
  year: number;
  basicSalary: number;
  allowances: number;
  deductions: number;
  tax: number;
  netPay: number;
  status: 'generated' | 'paid';
  paidDate?: string;
}

export interface Document {
  id: string;
  employeeId: string;
  name: string;
  type: 'contract' | 'id' | 'certificate' | 'policy' | 'other';
  category: string;
  uploadDate: string;
  fileSize: string;
  status: 'active' | 'expired' | 'archived';
}

export interface Department {
  id: string;
  name: string;
  managerId: string;
  employeeCount: number;
  color: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'leave_approved' | 'leave_rejected' | 'holiday' | 'announcement' | 'onboarding';
  date: string;
  read: boolean;
  recipientId: string;
}

export interface OrgNode {
  id: string;
  name: string;
  position: string;
  department: string;
  avatar: string;
  children: OrgNode[];
}

export interface AttendanceRecord {
  date: string;
  employeeId: string;
  employeeName: string;
  status: 'present' | 'absent' | 'leave' | 'holiday' | 'half-day';
  department: string;
}

export interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}
