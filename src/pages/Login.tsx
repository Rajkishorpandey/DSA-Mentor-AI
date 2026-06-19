import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  KeyRound, 
  Mail, 
  Sparkles, 
  User, 
  ArrowRight,
  ShieldAlert,
  Fingerprint,
  Info,
  Terminal,
  Activity,
  CheckCircle2,
  Lock,
  Unlock,
  Building2,
  Globe,
  Database
} from 'lucide-react';
import { generateJWT, getUsersRegistry, decodeJWT } from '../utils/auth';
import dsaLogo from '../assets/images/dsa_portal_logo_1781901805987.jpg';

export default function Login() {
  const navigate = useNavigate();
  
  // Form states
  const [identifier, setIdentifier] = useState(''); // can be username or email
  const [password, setPassword] = useState('');
  
  // Validation / interaction states
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showDemoTip, setShowDemoTip] = useState(true);

  // Inspector panel states for visual JWT breakdown
  const [lastGeneratedToken, setLastGeneratedToken] = useState<string>('');
  const [inspectedJWT, setInspectedJWT] = useState<{ header: any; payload: any; signature: string } | null>(null);

  // Quick fill preset credentials for demonstration
  const fillDemoAccount = (user: string, pass: string) => {
    setIdentifier(user);
    setPassword(pass);
    setValidationErrors({});
    setServerError('');
  };

  // Perform client-side validating checks
  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    
    if (!identifier.trim()) {
      errors.identifier = 'Username or email address is required';
    } else if (identifier.includes('@')) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(identifier)) {
        errors.identifier = 'Please specify a matches format email address';
      }
    }

    if (!password) {
      errors.password = 'Security access password is required';
    } else if (password.length < 5) {
      errors.password = 'Password must correspond to at least 5 alphanumeric characters';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const userDB = getUsersRegistry();
      
      // Match by username or email
      const matched = userDB.find(
        u => (u.username.toLowerCase() === identifier.toLowerCase() || 
              u.email.toLowerCase() === identifier.toLowerCase()) && 
             u.passwordHash === password
      );

      if (!matched) {
        setServerError('Invalid credentials. Password or identity mismatch found inside registry database index.');
        setIsLoading(false);
        return;
      }

      // Generate simulated valid HS256 JWT
      const token = generateJWT({
        sub: 'usr_' + Math.random().toString(36).substr(2, 9),
        username: matched.username,
        email: matched.email,
        role: matched.role || 'STUDENT'
      });

      // Save token to localStorage
      localStorage.setItem('dsa_auth_token', token);
      
      // Store reference inside log panel
      setLastGeneratedToken(token);
      const decodedResult = decodeJWT(token);
      setInspectedJWT(decodedResult);

      setIsLoading(false);

      // Brief pause to showcase successful token emission
      setTimeout(() => {
        navigate('/');
      }, 1200);

    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col items-center justify-center p-4 md:p-6 lg:p-8 font-sans relative antialiased">
      
      {/* Background Subtle Geometry Lights */}
      <div className="absolute inset-0 bg-radial-[circle_800px_at_100%_200px] from-indigo-100/40 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-12 left-12 w-64 h-64 bg-indigo-200/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Responsive Grid Layout Wrapper */}
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch relative z-10">
        
        {/* Left Column: Form Section */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          
          {/* Brand header summary */}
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
              <span className="text-[10px] font-mono uppercase bg-indigo-50 border border-indigo-150 text-indigo-700 px-1.5 py-0.2 rounded font-black tracking-wider">Access Point Security</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-zinc-200 p-6 md:p-8 shadow-sm space-y-6">
            <div className="space-y-1">
              <h1 className="text-xl font-extrabold tracking-tight text-zinc-900">Portal Authentication</h1>
              <p className="text-xs text-zinc-500">Sign in to initialize secure websocket connections and synchronize benchmarks.</p>
            </div>

            {/* Error alerts from database authentication mismatch */}
            {serverError && (
              <div id="credential-alert" className="p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-2.5 text-rose-800 text-xs">
                <ShieldAlert className="w-4.5 h-4.5 text-rose-650 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="font-bold">Access Verification Terminated</p>
                  <p className="text-rose-600/90 leading-relaxed">{serverError}</p>
                </div>
              </div>
            )}

            {/* Success Token Banner notification */}
            {lastGeneratedToken && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-2.5 text-emerald-800 text-xs animate-pulse">
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="font-bold">Token Emitted Successfully</p>
                  <p className="text-emerald-700/90 font-mono text-[10px] truncate max-w-[340px]">{lastGeneratedToken}</p>
                  <p className="text-emerald-600 text-[10px] mt-1 italic">Initializing routing nodes...</p>
                </div>
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {/* Identity field (Username / Email) */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono font-bold text-zinc-500 uppercase tracking-wider block">Identifier (Username or Email)</label>
                <div className="relative">
                  <User className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={identifier}
                    onChange={e => {
                      setIdentifier(e.target.value);
                      if (validationErrors.identifier) {
                        setValidationErrors(prev => ({ ...prev, identifier: '' }));
                      }
                    }}
                    placeholder="e.g. alice_coder or alice@dsamentor.ai"
                    className={`w-full pl-9 pr-3 py-2 text-xs rounded-lg border focus:outline-none focus:ring-1 focus:ring-indigo-650 text-zinc-850 bg-zinc-50/50 font-medium ${
                      validationErrors.identifier ? 'border-rose-350 focus:ring-rose-300' : 'border-zinc-200'
                    }`}
                  />
                </div>
                {validationErrors.identifier && (
                  <p className="text-[10px] text-rose-600 font-medium flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3" /> {validationErrors.identifier}
                  </p>
                )}
              </div>

              {/* Password field */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[11px] font-mono font-bold text-zinc-500 uppercase tracking-wider block">Access Key Password</label>
                  <span className="text-[10px] text-zinc-400 font-medium cursor-not-allowed select-none">Recovery disabled</span>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={password}
                    onChange={e => {
                      setPassword(e.target.value);
                      if (validationErrors.password) {
                        setValidationErrors(prev => ({ ...prev, password: '' }));
                      }
                    }}
                    placeholder="••••••••"
                    className={`w-full pl-9 pr-3 py-2 text-xs rounded-lg border focus:outline-none focus:ring-1 focus:ring-indigo-650 text-zinc-850 bg-zinc-50/50 font-mono ${
                      validationErrors.password ? 'border-rose-350 focus:ring-rose-300' : 'border-zinc-200'
                    }`}
                  />
                </div>
                {validationErrors.password && (
                  <p className="text-[10px] text-rose-600 font-medium flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3" /> {validationErrors.password}
                  </p>
                )}
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isLoading || !!lastGeneratedToken}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-4 rounded-lg text-xs tracking-wider transition-all shadow-sm flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 select-none"
              >
                {isLoading ? (
                  <>
                    <Activity className="w-4 h-4 animate-spin" />
                    <span>Resolving secure signature...</span>
                  </>
                ) : (
                  <>
                    <span>Decrypt and Authenticate</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>

            <div className="pt-4 border-t border-zinc-150 flex items-center justify-between text-xs text-zinc-500">
              <span>Need a custom student profile?</span>
              <Link to="/register" className="text-indigo-600 hover:text-indigo-700 font-bold flex items-center gap-0.5">
                <span>Create Profile</span> <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column: JWT Inspector & Demo Sandbox tools */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          
          {/* Interactive credentials panel */}
          {showDemoTip && (
            <div className="bg-white rounded-xl border border-zinc-200 p-5 space-y-3 shadow-xs">
              <div className="flex justify-between items-start">
                <h4 className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-indigo-605" />
                  <span>Sandbox Quick Credential Registry</span>
                </h4>
                <button 
                  onClick={() => setShowDemoTip(false)}
                  className="text-zinc-400 hover:text-zinc-700 text-xs font-mono font-bold"
                >
                  [Dismiss]
                </button>
              </div>
              <p className="text-xs text-zinc-650 leading-normal">
                Avoid manual typing by selecting pre-authorized secure profiles mapped inside the global competitor index directly below.
              </p>
              
              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => fillDemoAccount('alice_coder', 'alice123')}
                  className="p-2.5 rounded-lg border border-indigo-100 bg-indigo-50/20 hover:bg-indigo-50/50 text-left transition-all active:scale-95"
                >
                  <div className="text-[10px] font-mono text-zinc-400">PROFILE #1 (LEADERBOARD #1)</div>
                  <div className="text-xs font-extrabold text-indigo-900 mt-0.5">alice_coder</div>
                  <div className="text-[11px] font-mono text-zinc-500 mt-0.5">pass: alice123</div>
                </button>

                <button
                  type="button"
                  onClick={() => fillDemoAccount('bob_stack', 'bob123')}
                  className="p-2.5 rounded-lg border border-zinc-150 bg-zinc-50/50 hover:bg-zinc-100/50 text-left transition-all active:scale-95"
                >
                  <div className="text-[10px] font-mono text-zinc-400">PROFILE #2 (LEADERBOARD #2)</div>
                  <div className="text-xs font-extrabold text-zinc-850 mt-0.5">bob_stack</div>
                  <div className="text-[11px] font-mono text-zinc-500 mt-0.5">pass: bob123</div>
                </button>
              </div>
            </div>
          )}

          {/* Real-time Dynamic JWT Decrypter Inspector */}
          <div className="bg-zinc-900 text-zinc-100 rounded-2xl p-5 border border-zinc-950 flex-1 flex flex-col justify-between shadow-lg">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-2.5">
                <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-zinc-400 font-bold uppercase">
                  <Fingerprint className="w-4 h-4 text-indigo-400" />
                  <span>Real-time RFC 7519 JWT Cryptography Decoder</span>
                </div>
                <span className="text-[10px] bg-indigo-950 border border-zinc-800 text-indigo-350 font-mono px-2 py-0.5 rounded-full font-semibold">
                  HS256 Standard
                </span>
              </div>

              {inspectedJWT ? (
                <div className="space-y-3.5 animate-fade-in">
                  
                  {/* Header Part */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] font-mono text-rose-450 uppercase font-black">
                      <span>PART 1: Header (Metadata)</span>
                      <span>JSON Web Token Description</span>
                    </div>
                    <pre className="p-3 rounded-lg bg-zinc-950 text-rose-300 font-mono text-[10px] border border-rose-950/20 overflow-auto">
                      <code>{JSON.stringify(inspectedJWT.header, null, 2)}</code>
                    </pre>
                  </div>

                  {/* Payload Part */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] font-mono text-indigo-405 uppercase font-black">
                      <span>PART 2: Payload (Claims / User Attributes)</span>
                      <span>Simulated Secure Token Claims</span>
                    </div>
                    <pre className="p-3 rounded-lg bg-zinc-950 text-indigo-300 font-mono text-[10px] border border-indigo-950/20 overflow-auto max-h-[140px]">
                      <code>{JSON.stringify(inspectedJWT.payload, null, 2)}</code>
                    </pre>
                  </div>

                  {/* Signature Part */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] font-mono text-zinc-500 uppercase font-bold">
                      <span>PART 3: Cryptographic Signature</span>
                      <span>Verified matching key lookup</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-zinc-950 font-mono text-[10px] text-zinc-400 border border-zinc-850 break-all select-none leading-normal">
                      {inspectedJWT.signature}
                    </div>
                  </div>

                </div>
              ) : (
                <div className="py-12 flex flex-col items-center justify-center text-center text-zinc-500 font-mono space-y-2">
                  <Terminal className="w-10 h-10 text-zinc-700" />
                  <p className="text-xs font-semibold">Decryption System Idle</p>
                  <p className="text-[10px] text-zinc-600 max-w-[320px] leading-relaxed">
                    Submit authenticating form or click demo accounts to emit active JWT signatures into the console logs.
                  </p>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-zinc-800/60 mt-4 flex items-center justify-between text-[10px] font-mono text-zinc-550">
              <span className="flex items-center gap-1">
                <Globe className="w-3 h-3 text-zinc-650" />
                <span>Issuer: dsamentor.ai</span>
              </span>
              <span className="flex items-center gap-1">
                <Database className="w-3.5 h-3.5 text-zinc-650" />
                <span>Secure storage session</span>
              </span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
