# PeopleHub — HR Management System

## Project Overview
A comprehensive HR Management System built with React 18, TypeScript, Vite, and Tailwind CSS. PeopleHub enables employees and managers to handle time-off requests, payroll, attendance tracking, document storage, and onboarding workflows.

## Project Status
- **Project Type**: React + TypeScript HR Management SPA
- **Entry Point**: `src/main.tsx`
- **Build System**: Vite 7.0.0
- **Styling**: Tailwind CSS 3.4.17 with custom design tokens
- **State Management**: Zustand
- **Routing**: React Router DOM v6
- **Icons**: Lucide React

## Key Features
1. **Employee Portal**: Request time off, view payroll slips, update personal details
2. **Manager Dashboard**: Review leave requests, track attendance, send notifications
3. **Onboarding Portal**: Multi-step new hire sign-up flow
4. **Org Chart**: Interactive organization chart with reporting lines
5. **Document Vault**: Secure storage for contracts, IDs, and certificates
6. **Role Switching**: Toggle between employee and manager views

## Architecture

### Directory Structure
```
src/
├── types/index.ts        # TypeScript interfaces (Employee, LeaveRequest, PayrollSlip, etc.)
├── store/index.ts        # Zustand stores (auth, leave, payroll, docs, notifications, attendance, employees)
├── layouts/
│   ├── Sidebar.tsx       # Main sidebar navigation with role switcher
│   └── MainLayout.tsx    # App shell with sidebar + content area
├── pages/
│   ├── LoginPage.tsx     # Login + new hire onboarding
│   ├── DashboardPage.tsx # Role-based dashboard with stats & quick actions
│   ├── TimeOffPage.tsx   # Leave requests & balance tracking
│   ├── PayrollPage.tsx   # Monthly payroll slips table
│   ├── ProfilePage.tsx   # Personal contact details editor
│   ├── LeaveReviewPage.tsx    # Manager: approve/reject leave requests
│   ├── AttendancePage.tsx     # Manager: department attendance calendar
│   ├── NotificationsPage.tsx  # Manager: send holiday/announcement notifications
│   ├── OrgChartPage.tsx       # Organization chart with tree view
│   ├── DocumentVaultPage.tsx  # Secure document storage
│   └── OnboardingPage.tsx     # New hire onboarding checklist
└── App.tsx               # Router config with protected routes
```

### Design System
- **Fonts**: DM Sans (body), Space Grotesk (headings)
- **Primary**: Indigo 600 (#4f46e5)
- **Surface**: White cards with subtle shadows
- **Dark Sidebar**: Slate 900 with indigo active states

### Data
All data is currently demo/mock data stored in Zustand. No backend is connected.
