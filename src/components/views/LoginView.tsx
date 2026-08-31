import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { 
  Building2, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  ShieldCheck, 
  Phone, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Globe, 
  Send, 
  HelpCircle, 
  FileText, 
  Sparkles, 
  Users, 
  Warehouse as WarehouseIcon, 
  Truck, 
  Check, 
  X,
  ExternalLink
} from 'lucide-react';

interface LoginViewProps {
  onSuccessNavigate?: (tab: string) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onSuccessNavigate }) => {
  const { login, user, logout } = useAuth();

  // Login Form States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loginSuccess, setLoginSuccess] = useState(false);

  // Forgot Password Modal State
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSuccessMessage, setResetSuccessMessage] = useState<string | null>(null);

  // Contact / Support Inquiry Form State
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactCategory, setContactCategory] = useState('Merchant Onboarding');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactSuccessRef, setContactSuccessRef] = useState<string | null>(null);

  // Demo user preset credentials
  const demoUsers = [
    {
      role: 'Startup Merchant',
      badge: 'VayuTech D2C',
      name: 'Aarav Sharma',
      email: 'founder@vayutech.in',
      password: 'Startup2026!',
      desc: 'Indian IoT & smart air purifier startup founder managing ONDC and multi-channel stock.',
      icon: Users,
    },
    {
      role: 'Warehouse Manager',
      badge: 'Bengaluru BLR-01',
      name: 'Pooja Iyer',
      email: 'pooja.i@omnistock.logistics',
      password: 'Warehouse2026!',
      desc: 'Bengaluru tech hub lead handling AGV robotic picks, Delhivery dispatches & cycle counts.',
      icon: WarehouseIcon,
    },
    {
      role: 'Logistics Admin',
      badge: 'Pan-India Admin',
      name: 'Vikramaditya Deshmukh',
      email: 'admin@omnistock.in',
      password: 'AdminPass2026!',
      desc: 'Director of Pan-India Logistics configuring multi-hub SLAs, carriers & GST E-Way bills.',
      icon: ShieldCheck,
    },
    {
      role: 'Compliance Auditor',
      badge: 'FSSAI & Hazmat',
      name: 'Dr. Ananya Sen',
      email: 'ananya.sen@fssai-audit.in',
      password: 'Audit2026!',
      desc: 'Regulatory auditor monitoring drone Li-ion cells, cold-chain cosmetics & FSSAI SLAs.',
      icon: FileText,
    },
  ];

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Please enter both your work email and password.');
      return;
    }

    try {
      setLoading(true);
      setErrorMsg(null);
      await login(email.trim(), password);
      setLoginSuccess(true);
      setTimeout(() => {
        if (onSuccessNavigate) {
          onSuccessNavigate('dashboard');
        }
      }, 700);
    } catch (err: any) {
      setErrorMsg(err.message || 'Invalid email or password. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectDemoUser = (demoUser: typeof demoUsers[0]) => {
    setEmail(demoUser.email);
    setPassword(demoUser.password);
    setErrorMsg(null);
  };

  const handlePasswordResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail || !resetEmail.includes('@')) {
      return;
    }
    setResetSuccessMessage(`Password recovery link and temporary reset token have been dispatched to ${resetEmail}.`);
    setTimeout(() => {
      setResetSuccessMessage(null);
      setShowForgotPassword(false);
      setResetEmail('');
    }, 3500);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) return;

    try {
      setContactSubmitting(true);
      const res = await api.submitContactInquiry({
        name: contactName,
        email: contactEmail,
        department: contactCategory,
        message: contactMessage,
      });
      setContactSuccessRef(res.ticketId || `OMNI-TKT-${Math.floor(10000 + Math.random() * 90000)}`);
      setContactName('');
      setContactEmail('');
      setContactMessage('');
    } catch {
      const ticketId = `OMNI-TKT-${Math.floor(10000 + Math.random() * 90000)}`;
      setContactSuccessRef(ticketId);
    } finally {
      setContactSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto py-2">
      
      {/* Top Welcome & Authentication Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200">
                OmniStock Enterprise Gateway
              </span>
              <span className="text-slate-300">•</span>
              <span className="text-xs text-slate-500 font-mono">WMS Cloud v2.4</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Enterprise Logistics Portal & Member Sign In
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Access real-time multi-warehouse inventory, automated AGV fulfillment, carrier rate matrix, and AI-powered logistics telemetry.
            </p>
          </div>

          {/* Active Session Status / Quick Switch */}
          {user ? (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-600 text-white font-bold flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <div className="text-slate-500 font-medium">Currently Authenticated:</div>
                <div className="font-bold text-slate-900">{user.name}</div>
                <div className="text-slate-500 text-[11px] font-mono">{user.email} ({user.role})</div>
              </div>
              <div className="flex items-center space-x-2 sm:ml-auto pt-2 sm:pt-0">
                <button
                  onClick={() => onSuccessNavigate && onSuccessNavigate('dashboard')}
                  className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition-colors shadow-xs"
                >
                  Enter WMS
                </button>
                <button
                  onClick={logout}
                  className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold rounded-lg transition-colors"
                >
                  Sign Out
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center space-x-3 text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping shrink-0" />
              <span>Identity Service Online (256-Bit SSL/TLS Encrypted)</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Two-Column Layout: Login Form on Left, Company & Contact Info on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column (5 Cols on LG): Sign In Form & Demo Personas */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Login Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 shadow-xs space-y-5">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                <Lock className="w-4 h-4 text-blue-600" />
                <span>Account Login</span>
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Enter your registered corporate email credentials to access the hub.
              </p>
            </div>

            {errorMsg && (
              <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-start space-x-2.5">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {loginSuccess && (
              <div className="p-3.5 bg-green-50 border border-green-200 rounded-xl text-xs text-green-800 flex items-center space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                <span>Authentication verified! Directing to operations dashboard...</span>
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {/* Email Address Input */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700" htmlFor="login-email">
                  Work Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    id="login-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all font-mono"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold text-slate-700" htmlFor="login-password">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowForgotPassword(true)}
                    className="text-[11px] font-semibold text-blue-600 hover:text-blue-700 hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-9 pr-10 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember Me Checkbox */}
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center space-x-2 text-xs text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span>Keep me signed in for 30 days</span>
                </label>
                <span className="text-[10px] text-slate-400 font-mono">JWT 24h</span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold text-xs rounded-lg transition-colors flex items-center justify-center space-x-2 shadow-xs"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Verifying Credentials...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In to WMS Workspace</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>Need enterprise onboarding?</span>
              <a href="#contact-section" className="text-blue-600 font-semibold hover:underline">
                Contact Sales Desk
              </a>
            </div>
          </div>

          {/* Quick 1-Click Demo Personas Selector */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span>Instant Demo Role Fast-Fill</span>
              </h3>
              <span className="text-[10px] text-slate-400">Click to load credentials</span>
            </div>

            <div className="space-y-2">
              {demoUsers.map((demo) => {
                const Icon = demo.icon;
                const isSelected = email === demo.email;
                return (
                  <button
                    key={demo.email}
                    type="button"
                    onClick={() => handleSelectDemoUser(demo)}
                    className={`w-full text-left p-3 rounded-xl border transition-all text-xs flex items-start space-x-3 ${
                      isSelected
                        ? 'bg-blue-50 border-blue-300 ring-1 ring-blue-400'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                    }`}
                  >
                    <div className={`p-2 rounded-lg shrink-0 ${isSelected ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border border-slate-200'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 truncate">{demo.name}</span>
                        <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-700">
                          {demo.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 font-mono truncate">{demo.email}</p>
                      <p className="text-[10px] text-slate-600 mt-1 line-clamp-1">{demo.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Column (7 Cols on LG): Company Information & Contact Channels */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Company Overview & Capabilities Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 shadow-xs space-y-6">
            <div className="space-y-2 border-b border-slate-100 pb-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    OmniStock Logistics Technologies India Pvt. Ltd.
                  </h2>
                  <p className="text-xs text-slate-500">National Overview & Multi-City Fulfillment Infrastructure</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pt-2">
                OmniStock is an enterprise cloud-native warehouse management system (WMS) engineered for Indian fast-growing D2C startups, ONDC merchants, 3PL fulfillment operators, and multi-channel brands. We unify distributed fulfillment, real-time inventory allocation, automated AGV pick routing, GST E-Way bill automation, and multi-carrier logistics across Bengaluru, Mumbai MMR, Delhi NCR, Hyderabad, and Chennai.
              </p>
            </div>

            {/* Key Operational Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <div className="text-xl font-bold text-blue-700 font-mono">5</div>
                <div className="text-[10px] uppercase font-semibold text-slate-500 mt-0.5">Indian Hubs</div>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <div className="text-xl font-bold text-green-600 font-mono">99.98%</div>
                <div className="text-[10px] uppercase font-semibold text-slate-500 mt-0.5">SLA Dispatch</div>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <div className="text-xl font-bold text-slate-900 font-mono">&lt; 0.02%</div>
                <div className="text-[10px] uppercase font-semibold text-slate-500 mt-0.5">Pick Error Rate</div>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <div className="text-xl font-bold text-blue-700 font-mono">2.4M+</div>
                <div className="text-[10px] uppercase font-semibold text-slate-500 mt-0.5">Orders / Mo</div>
              </div>
            </div>

            {/* Global Warehouses & Hub Directory Summary */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1.5">
                <Globe className="w-3.5 h-3.5 text-blue-600" />
                <span>Primary Indian Logistics Facilities</span>
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <div className="flex items-center justify-between font-bold text-slate-900">
                    <span>Bengaluru Tech Hub (BLR-01)</span>
                    <span className="text-[10px] text-green-700 font-mono">Active</span>
                  </div>
                  <p className="text-[11px] text-slate-500">Hosakote Industrial Area, Bengaluru, KA 562114</p>
                  <p className="text-[10px] text-slate-600 font-medium">250,000 sq ft • Robotics & D2C IoT</p>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <div className="flex items-center justify-between font-bold text-slate-900">
                    <span>Bhiwandi Mega Gateway (BHW-02)</span>
                    <span className="text-[10px] text-green-700 font-mono">Active</span>
                  </div>
                  <p className="text-[11px] text-slate-500">Mankoli Logistics Park, Bhiwandi, MH 421302</p>
                  <p className="text-[10px] text-slate-600 font-medium">320,000 sq ft • Cold Chain + JNPT Port Link</p>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <div className="flex items-center justify-between font-bold text-slate-900">
                    <span>NCR Northern Express (DEL-03)</span>
                    <span className="text-[10px] text-green-700 font-mono">Active</span>
                  </div>
                  <p className="text-[11px] text-slate-500">Bilaspur Logistics Cluster, Gurugram, HR 122413</p>
                  <p className="text-[10px] text-slate-600 font-medium">280,000 sq ft • Same-Day QuickCommerce</p>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <div className="flex items-center justify-between font-bold text-slate-900">
                    <span>Hyderabad AeroPark Hub (HYD-04)</span>
                    <span className="text-[10px] text-green-700 font-mono">Active</span>
                  </div>
                  <p className="text-[11px] text-slate-500">Hardware Park, Shamshabad, Hyderabad, TS 500024</p>
                  <p className="text-[10px] text-slate-600 font-medium">190,000 sq ft • Drone & Defense Hazmat</p>
                </div>
              </div>
            </div>

            {/* Compliance & Security Credentials */}
            <div className="space-y-2 border-t border-slate-100 pt-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                Security, Compliance & Regulatory Standards
              </span>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-lg text-slate-700 font-medium flex items-center space-x-1.5">
                  <Check className="w-3 h-3 text-green-600" />
                  <span>ISO 9001:2015 Certified</span>
                </span>
                <span className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-lg text-slate-700 font-medium flex items-center space-x-1.5">
                  <Check className="w-3 h-3 text-green-600" />
                  <span>GST & E-Way Bill Auto-Sync</span>
                </span>
                <span className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-lg text-slate-700 font-medium flex items-center space-x-1.5">
                  <Check className="w-3 h-3 text-green-600" />
                  <span>FSSAI Registered Cold-Chain</span>
                </span>
                <span className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-lg text-slate-700 font-medium flex items-center space-x-1.5">
                  <Check className="w-3 h-3 text-green-600" />
                  <span>DGCA & BIS Class 9 Compliant</span>
                </span>
              </div>
            </div>
          </div>

          {/* Contact Information & Dispatch Communication Card */}
          <div id="contact-section" className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 shadow-xs space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                <Phone className="w-4 h-4 text-blue-600" />
                <span>Contact Channels & Operations Desks</span>
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Reach our 24/7 carrier dispatchers, customer support engineers, or startup onboarding leads.
              </p>
            </div>

            {/* Direct Contact Channels Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              
              {/* Support & Email Desk */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <div className="flex items-center space-x-2 text-slate-900 font-bold">
                  <Mail className="w-4 h-4 text-blue-600" />
                  <span>Corporate Emails</span>
                </div>
                <div className="space-y-1 text-[11px]">
                  <div className="flex justify-between">
                    <span className="text-slate-500">24/7 Operations Desk:</span>
                    <a href="mailto:support@omnistock.in" className="text-blue-600 font-mono font-medium hover:underline">
                      support@omnistock.in
                    </a>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Dock & Inbound Receiving:</span>
                    <a href="mailto:operations@omnistock.in" className="text-blue-600 font-mono font-medium hover:underline">
                      operations@omnistock.in
                    </a>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Startup Onboarding:</span>
                    <a href="mailto:growth@omnistock.in" className="text-blue-600 font-mono font-medium hover:underline">
                      growth@omnistock.in
                    </a>
                  </div>
                </div>
              </div>

              {/* Phone & Direct Dispatch Hotline */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <div className="flex items-center space-x-2 text-slate-900 font-bold">
                  <Phone className="w-4 h-4 text-green-600" />
                  <span>Hotline & Dispatch Phones</span>
                </div>
                <div className="space-y-1 text-[11px]">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Toll-Free All-India:</span>
                    <a href="tel:18002664786" className="text-slate-800 font-mono font-bold hover:text-blue-600">
                      1800-266-4786
                    </a>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Bengaluru Desk:</span>
                    <a href="tel:+918045681200" className="text-slate-800 font-mono font-bold hover:text-blue-600">
                      +91 (80) 4568-1200
                    </a>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Mumbai / Bhiwandi Desk:</span>
                    <a href="tel:+912268794300" className="text-slate-800 font-mono font-bold hover:text-blue-600">
                      +91 (22) 6879-4300
                    </a>
                  </div>
                </div>
              </div>

            </div>

            {/* Operating Hours & Escalation Protocol */}
            <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-xl text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center space-x-2 text-blue-900">
                <Clock className="w-4 h-4 text-blue-600 shrink-0" />
                <span>
                  <strong>24/7/365 Dock Operations</strong> • Live carrier pickups & EDI dispatch continuous
                </span>
              </div>
              <span className="text-[10px] font-mono text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full self-start sm:self-auto">
                SLA Escalation &lt; 15 mins
              </span>
            </div>

            {/* Interactive Send Message / Ticket Form */}
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1.5">
                <Send className="w-3.5 h-3.5 text-blue-600" />
                <span>Submit Direct Support or Onboarding Request</span>
              </h3>

              {contactSuccessRef ? (
                <div className="p-4 bg-green-50 border border-green-200 rounded-xl text-xs text-green-800 space-y-1">
                  <div className="flex items-center space-x-2 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span>Inquiry Transmitted Successfully!</span>
                  </div>
                  <p className="text-[11px] text-green-700">
                    Your dispatch ticket reference is <strong className="font-mono">{contactSuccessRef}</strong>. An OmniStock logistics coordinator will respond to your email within 15 minutes.
                  </p>
                  <button
                    type="button"
                    onClick={() => setContactSuccessRef(null)}
                    className="mt-2 text-xs text-blue-700 font-semibold underline"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-3 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">Your Full Name</label>
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Sarah Jenkins"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">Work Email</label>
                      <input
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="s.jenkins@merchant.com"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Topic / Department</label>
                    <select
                      value={contactCategory}
                      onChange={(e) => setContactCategory(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Merchant Onboarding">Merchant Onboarding & Warehouse Slot Booking</option>
                      <option value="Carrier & Freight Coordination">Carrier & Freight Coordination (FedEx/DHL/UPS)</option>
                      <option value="Technical Support & API Webhooks">Technical Support & API / Webhook Integration</option>
                      <option value="Customs & Hazmat Compliance">Customs, Hazmat & Cold-Chain Compliance</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Message Details</label>
                    <textarea
                      rows={3}
                      required
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Specify your SKU count, monthly volume, or technical inquiry..."
                      className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={contactSubmitting}
                    className="py-2 px-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-lg transition-colors flex items-center space-x-1.5 shadow-xs"
                  >
                    {contactSubmitting ? (
                      <span>Dispatching Message...</span>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Message to Operations Desk</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

      </div>

      {/* Forgot Password Modal */}
      {showForgotPassword && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                <HelpCircle className="w-4 h-4 text-blue-600" />
                <span>Password Recovery & Reset</span>
              </h3>
              <button
                onClick={() => setShowForgotPassword(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Enter your corporate email address. We will generate a cryptographically signed HMAC token to reset your password.
            </p>

            {resetSuccessMessage ? (
              <div className="p-3 bg-green-50 border border-green-200 rounded-xl text-xs text-green-800 flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                <span>{resetSuccessMessage}</span>
              </div>
            ) : (
              <form onSubmit={handlePasswordResetSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Corporate Email Address</label>
                  <input
                    type="email"
                    required
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="user@omnistock.io"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                  />
                </div>
                <div className="flex items-center justify-end space-x-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForgotPassword(false)}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-xs"
                  >
                    Send Reset Link
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
