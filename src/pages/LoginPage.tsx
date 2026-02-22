import { useState } from 'react';
import { useAuthStore } from '../store';
import { useNavigate } from 'react-router-dom';
import { useEmployeeStore } from '../store';
import { Building2, ArrowRight, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const [isOnboarding, setIsOnboarding] = useState(false);
  const [email, setEmail] = useState('alex.morgan@company.com');
  const [password, setPassword] = useState('password');
  const [showPassword, setShowPassword] = useState(false);
  const [onboardingData, setOnboardingData] = useState({
    firstName: '', lastName: '', email: '', phone: '', password: '',
  });
  const [onboardingStep, setOnboardingStep] = useState(0);
  const { login } = useAuthStore();
  const { employees } = useEmployeeStore();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = employees.find((emp) => emp.email === email);
    if (user) {
      login(user);
      navigate('/dashboard');
    }
  };

  const handleOnboarding = (e: React.FormEvent) => {
    e.preventDefault();
    if (onboardingStep < 2) {
      setOnboardingStep(onboardingStep + 1);
      return;
    }
    const newHire = employees.find((emp) => emp.status === 'onboarding');
    if (newHire) {
      login({ ...newHire, ...onboardingData, status: 'active' });
      navigate('/dashboard');
    }
  };

  const onboardingSteps = [
    { title: 'Personal Information', desc: 'Let\'s get to know you' },
    { title: 'Contact Details', desc: 'How can we reach you?' },
    { title: 'Set Your Password', desc: 'Secure your account' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-2xl shadow-2xl shadow-indigo-500/30 mb-4">
            <Building2 size={32} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight font-['Space_Grotesk']">PeopleHub</h1>
          <p className="text-slate-400 mt-1">Human Resource Management System</p>
        </div>

        {/* Card */}
        <div className="bg-white/[0.07] backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
          {/* Tabs */}
          <div className="flex bg-white/5 rounded-xl p-1 mb-8">
            <button
              onClick={() => setIsOnboarding(false)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${!isOnboarding ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setIsOnboarding(true); setOnboardingStep(0); }}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${isOnboarding ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
            >
              New Hire
            </button>
          </div>

          {!isOnboarding ? (
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-400/40 transition-all"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-400/40 transition-all pr-12"
                    placeholder="••••••••"
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-medium transition-all hover:shadow-lg hover:shadow-indigo-500/25 flex items-center justify-center gap-2 group">
                Sign In <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-xs text-center text-slate-500 mt-4">Demo: use the pre-filled credentials</p>
            </form>
          ) : (
            <form onSubmit={handleOnboarding} className="space-y-5">
              {/* Progress */}
              <div className="flex gap-2 mb-6">
                {onboardingSteps.map((_, i) => (
                  <div key={i} className={`h-1 flex-1 rounded-full transition-all ${i <= onboardingStep ? 'bg-indigo-500' : 'bg-white/10'}`} />
                ))}
              </div>
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-white">{onboardingSteps[onboardingStep].title}</h3>
                <p className="text-sm text-slate-400">{onboardingSteps[onboardingStep].desc}</p>
              </div>

              {onboardingStep === 0 && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">First Name</label>
                      <input value={onboardingData.firstName} onChange={(e) => setOnboardingData({ ...onboardingData, firstName: e.target.value })} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all" placeholder="First name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">Last Name</label>
                      <input value={onboardingData.lastName} onChange={(e) => setOnboardingData({ ...onboardingData, lastName: e.target.value })} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all" placeholder="Last name" />
                    </div>
                  </div>
                </>
              )}
              {onboardingStep === 1 && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
                    <input type="email" value={onboardingData.email} onChange={(e) => setOnboardingData({ ...onboardingData, email: e.target.value })} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all" placeholder="you@company.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Phone</label>
                    <input value={onboardingData.phone} onChange={(e) => setOnboardingData({ ...onboardingData, phone: e.target.value })} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all" placeholder="+1 (555) 000-0000" />
                  </div>
                </>
              )}
              {onboardingStep === 2 && (
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Create Password</label>
                  <input type="password" value={onboardingData.password} onChange={(e) => setOnboardingData({ ...onboardingData, password: e.target.value })} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all" placeholder="Choose a strong password" />
                </div>
              )}

              <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-medium transition-all hover:shadow-lg hover:shadow-indigo-500/25 flex items-center justify-center gap-2 group">
                {onboardingStep < 2 ? 'Continue' : 'Complete Setup'} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
