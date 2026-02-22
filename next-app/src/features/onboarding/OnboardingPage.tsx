'use client';

import { useState } from 'react';
import { CheckCircle2, FileText, User, Building2, Shield, Laptop, HeartPulse, Handshake, BookOpen } from 'lucide-react';
import type { OnboardingStep } from '@/types';

export default function OnboardingPage() {
  const [steps, setSteps] = useState<OnboardingStep[]>([
    { id: '1', title: 'Personal Information', description: 'Full name, date of birth, emergency contacts', completed: true },
    { id: '2', title: 'Employment Details', description: 'Position, department assignment, start date', completed: true },
    { id: '3', title: 'Upload ID Documents', description: 'Government-issued ID, passport, or driver\'s license', completed: false },
    { id: '4', title: 'Sign Employment Contract', description: 'Review and digitally sign your employment agreement', completed: false },
    { id: '5', title: 'IT Setup', description: 'Email account, system access, hardware assignment', completed: false },
    { id: '6', title: 'Benefits Enrollment', description: 'Health insurance, retirement plan, paid time off', completed: false },
    { id: '7', title: 'Team Introduction', description: 'Meet your manager and team members', completed: false },
    { id: '8', title: 'Training Modules', description: 'Complete mandatory compliance and security training', completed: false },
  ]);

  const completedCount = steps.filter((s) => s.completed).length;
  const progress = Math.round((completedCount / steps.length) * 100);

  const toggleStep = (id: string) => {
    setSteps(steps.map((s) => (s.id === id ? { ...s, completed: !s.completed } : s)));
  };

  const stepIcons: Record<string, React.ReactNode> = {
    '1': <User size={18} />,
    '2': <Building2 size={18} />,
    '3': <Shield size={18} />,
    '4': <FileText size={18} />,
    '5': <Laptop size={18} />,
    '6': <HeartPulse size={18} />,
    '7': <Handshake size={18} />,
    '8': <BookOpen size={18} />,
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="section-title">Onboarding Portal</h1>
        <p className="text-slate-500 mt-1">Track and manage new hire onboarding progress</p>
      </div>

      {/* New Hire Card */}
      <div className="card p-5 sm:p-6 bg-gradient-to-br from-indigo-600 to-purple-700 text-white border-0">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/20 flex items-center justify-center text-xl sm:text-2xl font-bold flex-shrink-0">
            AT
          </div>
          <div className="flex-1">
            <h2 className="text-lg sm:text-xl font-bold">Alex Thompson</h2>
            <p className="text-indigo-200 text-sm">Junior Developer - Engineering</p>
            <p className="text-xs sm:text-sm text-indigo-300 mt-1">Started: February 18, 2026</p>
          </div>
          <div className="sm:text-right">
            <p className="text-3xl sm:text-4xl font-bold">{progress}%</p>
            <p className="text-indigo-200 text-sm">Complete</p>
          </div>
        </div>
        <div className="mt-5">
          <div className="w-full bg-white/20 rounded-full h-2">
            <div className="h-2 bg-white rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-xs text-indigo-200 mt-2">{completedCount} of {steps.length} steps completed</p>
        </div>
      </div>

      {/* Onboarding Steps */}
      <div className="card divide-y divide-slate-100">
        {steps.map((step, i) => (
          <div
            key={step.id}
            onClick={() => toggleStep(step.id)}
            className={`flex items-center gap-4 p-5 cursor-pointer transition-all hover:bg-slate-50 ${step.completed ? 'opacity-75' : ''}`}
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                step.completed ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'
              }`}
            >
              {step.completed ? <CheckCircle2 size={20} /> : stepIcons[step.id]}
            </div>
            <div className="flex-1">
              <p className={`font-medium text-sm ${step.completed ? 'text-slate-500 line-through' : 'text-slate-900'}`}>
                {step.title}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">{step.description}</p>
            </div>
            <span className={`badge ${step.completed ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
              {step.completed ? 'Done' : `Step ${i + 1}`}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
