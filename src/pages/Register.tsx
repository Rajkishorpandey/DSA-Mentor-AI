import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  UserPlus, 
  Mail, 
  Sparkles, 
  User, 
  ArrowRight,
  ShieldCheck,
  ShieldAlert,
  Fingerprint,
  Info,
  Terminal,
  Activity,
  CheckCircle2,
  Lock,
  Unlock,
  KeyRound,
  LockKeyhole
} from 'lucide-react';
import { generateJWT, getUsersRegistry, saveUsersRegistry, UserRegistry, decodeJWT } from '../utils/auth';
import dsaLogo from '../assets/images/dsa_portal_logo_1781901805987.jpg';

export default function Register() {
  const navigate = useNavigate();
  
  // Registration form inputs
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // Interaction and validation error states
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Live JWT simulation inspector states
  const [simulatedJWT, setSimulatedJWT] = useState<{ header: any; payload: any; signature: string } | null>(null);

  // Validate form boundaries
  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    const existingUsers = getUsersRegistry();

    // 1. Username checks
    if (!username.trim()) {
      errors.username = 'Username is required';
    } else if (username.trim().length < 4) {
      errors.username = 'Username must correspond to at least 4 characters';
    } else if (!/^[a-zA-Z0-9_]+$/.test(username)) {
      errors.username = 'Username can only contain alphanumeric characters or underscores';
    } else if (existingUsers.some(u => u.username.toLowerCase() === username.trim().toLowerCase())) {
      errors.username = 'This username index is already claimed inside our database';
    }

    // 2. Email checks
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      errors.email = 'Email address is required';
    } else if (!emailPattern.test(email)) {
      errors.email = 'Please specify a matches format of email (e.g. user@domain.com)';
    } else if (existingUsers.some(u => u.email.toLowerCase() === email.trim().toLowerCase())) {
      errors.email = 'This email destination address has already registered';
    }

    // 3. Password checks
    if (!password) {
      errors.password = 'Access key password is required';
    } else if (password.length < 5) {
      errors.password = 'Password must correspond to at least 5 alphanumeric characters';
    }

    // 4. Match check
    if (password !== confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    setSuccessMsg('');

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const existingRegistry = getUsersRegistry();
      
      const newEntry: UserRegistry = {
        username: username.trim(),
        email: email.trim().toLowerCase(),
        passwordHash: password, // client plain hash representation
        role: 'STUDENT',
        avatar: username.trim().slice(0, 2).toUpperCase()
      };

      // Save registration user to local storage db
      const updatedRegistry = [...existingRegistry, newEntry];
      saveUsersRegistry(updatedRegistry);

      // Generate a simulated registered JWT automatically
      const newlyEmittedToken = generateJWT({
        sub: 'usr_' + Math.random().toString(36).substr(2, 9),
        username: newEntry.username,
        email: newEntry.email,
        role: newEntry.role || 'STUDENT'
      });

      // Decode for live visual demonstration
      const decodedResult = decodeJWT(newlyEmittedToken);
      setSimulatedJWT(decodedResult);

      // Auto login user directly by setting cookie/localStorage representation
      localStorage.setItem('dsa_auth_token', newlyEmittedToken);

      setSuccessMsg(`Profile created! Generating encrypted session web identity for ${newEntry.username}...`);
      setIsLoading(false);

      // Smooth path redirection
      setTimeout(() => {
        navigate('/');
      }, 1500);

    }, 855);
  };

  // Dynamically update simulated payload values so developer has active blueprint feedback
  const handleValueChange = (field: string, val: string) => {
    // Reset individual error on change
    if (validationErrors[field]) {
      setValidationErrors(prev => ({ ...prev, [field]: '' }));
    }

    if (field === 'username') setUsername(val);
    else if (field === 'email') setEmail(val);
    else if (field === 'password') setPassword(val);
    else if (field === 'confirmPassword') setConfirmPassword(val);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col items-center justify-center p-4 md:p-6 lg:p-8 font-sans relative antialiased">
      
      {/* Background Subtle Geometry Lights */}
      <div className="absolute inset-0 bg-radial-[circle_800px_at_0%_300px] from-indigo-100/40 via-transparent to-transparent pointer-events-none" />
      <div className="absolute bottom-12 right-12 w-64 h-64 bg-indigo-200/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Responsive Grid Layout Wrapper */}
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch relative z-10">
        
        {/* Left Column: Register Form Section */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          
          {/* Brand logo header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl overflow-hidden shadow-lg border border-zinc-150 flex items-center justify-center bg-zinc-900 shrink-0">
              <img 
                src={dsaLogo} 
                alt="DSA Mentor AI Logo" 
                className="w-full h-full object-cover" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h2 className="text-md font-black tracking-tight text-zinc-950">DSA Mentor AI</h2>
              <span className="text-[10px] font-mono uppercase bg-indigo-50 border border-indigo-150 text-indigo-700 px-1.5 py-0.2 rounded font-black tracking-wider">Access Registry Server</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-zinc-200 p-6 md:p-8 shadow-sm space-y-6">
            <div className="space-y-1">
              <h1 className="text-xl font-extrabold tracking-tight text-zinc-900">Create Student Profile</h1>
              <p className="text-xs text-zinc-500">Initialize a custom authenticated competitor node to track personal accuracies.</p>
            </div>

            {/* Error alerts from validation mismatches */}
            {serverError && (
              <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-2.5 text-rose-800 text-xs">
                <ShieldAlert className="w-4.5 h-4.5 text-rose-650 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="font-bold">Registry Interruption</p>
                  <p className="text-rose-600/95">{serverError}</p>
                </div>
              </div>
            )}

            {/* Successful registration block */}
            {successMsg && (
              <div className="p-4 bg-emerald-50 border border-emerald-250 rounded-xl flex items-start gap-2.5 text-emerald-800 text-xs">
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="font-bold">Registry Verified Successfully</p>
                  <p className="text-emerald-700">{successMsg}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              
              {/* Grid block for username and email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Username */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono font-bold text-zinc-500 uppercase tracking-wider block">Username</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={username}
                      onChange={e => handleValueChange('username', e.target.value)}
                      placeholder="e.g. dev_genius"
                      className={`w-full pl-9 pr-3 py-2 text-xs rounded-lg border focus:outline-none focus:ring-1 focus:ring-indigo-650 text-zinc-850 bg-zinc-50/55 font-medium ${
                        validationErrors.username ? 'border-rose-350 focus:ring-rose-300' : 'border-zinc-200'
                      }`}
                    />
                  </div>
                  {validationErrors.username && (
                    <p className="text-[10px] text-rose-600 font-medium flex items-center gap-1 leading-normal">
                      <ShieldAlert className="w-3 h-3 text-rose-500 shrink-0" /> {validationErrors.username}
                    </p>
                  )}
                </div>

                {/* Email address */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono font-bold text-zinc-500 uppercase tracking-wider block">Email Destination</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={email}
                      onChange={e => handleValueChange('email', e.target.value)}
                      placeholder="e.g. dev@domain.com"
                      className={`w-full pl-9 pr-3 py-2 text-xs rounded-lg border focus:outline-none focus:ring-1 focus:ring-indigo-650 text-zinc-850 bg-zinc-50/55 font-medium ${
                        validationErrors.email ? 'border-rose-350 focus:ring-rose-300' : 'border-zinc-200'
                      }`}
                    />
                  </div>
                  {validationErrors.email && (
                    <p className="text-[10px] text-rose-600 font-medium flex items-center gap-1 leading-normal">
                      <ShieldAlert className="w-3 h-3 text-rose-500 shrink-0" /> {validationErrors.email}
                    </p>
                  )}
                </div>

              </div>

              {/* Grid block for passwords */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Password field */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono font-bold text-zinc-500 uppercase tracking-wider block">Access Key Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      value={password}
                      onChange={e => handleValueChange('password', e.target.value)}
                      placeholder="••••••••"
                      className={`w-full pl-9 pr-3 py-2 text-xs rounded-lg border focus:outline-none focus:ring-1 focus:ring-indigo-650 text-zinc-850 bg-zinc-50/55 font-mono ${
                        validationErrors.password ? 'border-rose-350 focus:ring-rose-300' : 'border-zinc-200'
                      }`}
                    />
                  </div>
                  {validationErrors.password && (
                    <p className="text-[10px] text-rose-600 font-medium flex items-center gap-1 leading-normal">
                      <ShieldAlert className="w-3 h-3 text-rose-500 shrink-0" /> {validationErrors.password}
                    </p>
                  )}
                </div>

                {/* Confirm Password field */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono font-bold text-zinc-500 uppercase tracking-wider block">Confirm Password</label>
                  <div className="relative">
                    <LockKeyhole className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={e => handleValueChange('confirmPassword', e.target.value)}
                      placeholder="••••••••"
                      className={`w-full pl-9 pr-3 py-2 text-xs rounded-lg border focus:outline-none focus:ring-1 focus:ring-indigo-650 text-zinc-850 bg-zinc-50/55 font-mono ${
                        validationErrors.confirmPassword ? 'border-rose-350 focus:ring-rose-300' : 'border-zinc-200'
                      }`}
                    />
                  </div>
                  {validationErrors.confirmPassword && (
                    <p className="text-[10px] text-rose-600 font-medium flex items-center gap-1 leading-normal">
                      <ShieldAlert className="w-3 h-3 text-rose-500 shrink-0" /> {validationErrors.confirmPassword}
                    </p>
                  )}
                </div>

              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isLoading || !!successMsg}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-4 rounded-lg text-xs tracking-wider transition-all shadow-sm flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 select-none"
              >
                {isLoading ? (
                  <>
                    <Activity className="w-4 h-4 animate-spin" />
                    <span>Seeding profile attributes...</span>
                  </>
                ) : (
                  <>
                    <span>Register and Sign In</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>

            <div className="pt-4 border-t border-zinc-150 flex items-center justify-between text-xs text-zinc-500">
              <span>Already registered inside index?</span>
              <Link to="/login" className="text-indigo-600 hover:text-indigo-700 font-bold flex items-center gap-0.5">
                <span>Sign In Instead</span> <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column: Dynamic registration metadata claims display */}
        <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
          <div className="bg-zinc-900 border border-zinc-950 rounded-2xl p-6 text-zinc-200 shadow-xl flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-2.5">
                <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-zinc-400 font-bold uppercase">
                  <Fingerprint className="w-4 h-4 text-emerald-450" />
                  <span>Emitted Dynamic Registration Claims payload</span>
                </div>
                <span className="text-[10px] bg-emerald-950/50 border border-emerald-900 text-emerald-400 font-mono px-2 py-0.5 rounded-full font-bold">
                  LIVE MODEL
                </span>
              </div>

              <p className="text-xs text-zinc-400 font-sans leading-normal">
                As you type, dynamic claims are mapped in real-time. Creating an account produces a cryptographically signed JSON Web Token (JWT) encapsulating your core metadata claims structure:
              </p>

              <div className="space-y-3">
                {/* Simulated Payload Claims */}
                <div>
                  <span className="text-[9px] font-mono text-zinc-500 uppercase font-black block">Simulated Dynamic Claims Structure</span>
                  <pre className="p-4 rounded-xl bg-zinc-950 text-emerald-400 font-mono text-[11px] border border-zinc-800 overflow-auto">
                    <code>
{JSON.stringify({
  sub: "usr_auto_generated_id",
  username: username || "dev_genius",
  email: email || "dev@dsamentor.ai",
  role: "STUDENT",
  iat: "current_timestamp",
  exp: "expiration_timestamp_1_hour"
}, null, 2)}
                    </code>
                  </pre>
                </div>

                {simulatedJWT && (
                  <div className="p-3 bg-emerald-950/20 border border-emerald-900/60 rounded-xl space-y-1 animate-fade-in text-xs text-emerald-200">
                    <p className="font-extrabold flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Token successfully cryptographically compiled!</p>
                    <p className="text-[10px] leading-relaxed text-emerald-300">
                      The browser successfully captured the emitted cookie header payload parameters. Redirecting to access nodes shortly...
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-800 text-[10px] text-zinc-550 flex items-center justify-between font-mono mt-4">
              <span>Standard: SEC_TLS SSL Cryptography</span>
              <span>DSA Mentor AI Ecosystem</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
