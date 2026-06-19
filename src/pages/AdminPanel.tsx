import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  BookOpen, 
  FolderGit2, 
  BarChart3, 
  Trash2, 
  Edit3, 
  Plus, 
  Search, 
  ShieldAlert, 
  CheckCircle2, 
  TrendingUp, 
  RefreshCw, 
  Award, 
  FileCode, 
  Sliders, 
  ShieldCheck, 
  Ban, 
  Sparkles,
  Zap
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { DSA_PROBLEMS } from '../problems_data';
import { Problem } from '../types';

interface SystemUser {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'STANDARD_USER' | 'PREMIUM_USER';
  solvedCount: number;
  accuracy: number;
  streak: number;
  status: 'ACTIVE' | 'SUSPENDED';
  joinedDate: string;
}

const INITIAL_USERS: SystemUser[] = [
  { id: 'usr-1', name: 'Rajkishor Pandey', email: 'rajkishorpandey640@gmail.com', role: 'ADMIN', solvedCount: 12, accuracy: 88, streak: 17, status: 'ACTIVE', joinedDate: '2026-04-10' },
  { id: 'usr-2', name: 'Jane Doe', email: 'jane.doe@standard.io', role: 'STANDARD_USER', solvedCount: 5, accuracy: 64, streak: 3, status: 'ACTIVE', joinedDate: '2026-05-18' },
  { id: 'usr-3', name: 'Dmitry Petrov', email: 'dmitry@mentor.bot', role: 'PREMIUM_USER', solvedCount: 18, accuracy: 94, streak: 12, status: 'ACTIVE', joinedDate: '2026-05-24' },
  { id: 'usr-4', name: 'Alice Watson', email: 'alice.w@logic.net', role: 'STANDARD_USER', solvedCount: 1, accuracy: 33, streak: 0, status: 'SUSPENDED', joinedDate: '2026-06-01' },
  { id: 'usr-5', name: 'John Smith', email: 'jsmith@codeacademy.com', role: 'PREMIUM_USER', solvedCount: 9, accuracy: 72, streak: 5, status: 'ACTIVE', joinedDate: '2026-06-12' }
];

const INITIAL_TOPIC_CONFIGS = [
  { name: 'Arrays & Hashing', level: 0, targetHours: 8, unlockThreshold: 'None' },
  { name: 'Two Pointers', level: 1, targetHours: 12, unlockThreshold: 'Arrays & Hashing 30%' },
  { name: 'Sliding Window', level: 1, targetHours: 15, unlockThreshold: 'Arrays & Hashing 30%' },
  { name: 'Trees & DFS/BFS', level: 2, targetHours: 20, unlockThreshold: 'Two Pointers 40%' },
  { name: 'Graphs & Topological Sort', level: 3, targetHours: 24, unlockThreshold: 'Trees & DFS/BFS 40%' },
  { name: 'Dynamic Programming', level: 4, targetHours: 30, unlockThreshold: 'Graphs 50%' }
];

const SYSTEM_TRAFFIC_DATA = [
  { day: 'Mon', Submissions: 110, Solved: 80, ActiveUsers: 45 },
  { day: 'Tue', Submissions: 140, Solved: 95, ActiveUsers: 56 },
  { day: 'Wed', Submissions: 125, Solved: 70, ActiveUsers: 51 },
  { day: 'Thu', Submissions: 195, Solved: 155, ActiveUsers: 84 },
  { day: 'Fri', Submissions: 160, Solved: 115, ActiveUsers: 72 },
  { day: 'Sat', Submissions: 90, Solved: 80, ActiveUsers: 39 },
  { day: 'Sun', Submissions: 210, Solved: 165, ActiveUsers: 95 }
];

export default function AdminPanel() {
  const [activeSubTab, setActiveSubTab] = useState<'analytics' | 'users' | 'questions' | 'topics'>('analytics');

  // User list state
  const [users, setUsers] = useState<SystemUser[]>(() => {
    const saved = localStorage.getItem('dsa_admin_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  // Questions dynamic database list state
  const [questions, setQuestions] = useState<Problem[]>(() => {
    const saved = localStorage.getItem('admin_dsa_problems');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length >= 100) {
          return parsed;
        }
      } catch (e) {
        // Fallback
      }
    }
    localStorage.removeItem('admin_dsa_problems');
    return DSA_PROBLEMS;
  });

  // Topic configurations state
  const [topicConfigs, setTopicConfigs] = useState(() => {
    const saved = localStorage.getItem('dsa_admin_topics');
    return saved ? JSON.parse(saved) : INITIAL_TOPIC_CONFIGS;
  });

  // Search parameters
  const [userSearch, setUserSearch] = useState('');
  const [questionSearch, setQuestionSearch] = useState('');

  // Form states: New custom question add
  const [showQuestionModal, setShowQuestionModal] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<Problem | null>(null);
  const [qTitle, setQTitle] = useState('');
  const [qCategory, setQCategory] = useState('Arrays & Hashing');
  const [qDifficulty, setQDifficulty] = useState<'EASY' | 'MEDIUM' | 'HARD'>('EASY');
  const [qDescription, setQDescription] = useState('');
  const [qTimeComplexity, setQTimeComplexity] = useState('O(N)');
  const [qSpaceComplexity, setQSpaceComplexity] = useState('O(1)');
  const [qStarterJS, setQStarterJS] = useState('');
  const [qInput1, setQInput1] = useState('');
  const [qOutput1, setQOutput1] = useState('');

  // Form states: New user add
  const [showUserModal, setShowUserModal] = useState(false);
  const [uName, setUName] = useState('');
  const [uEmail, setUEmail] = useState('');
  const [uRole, setURole] = useState<'ADMIN' | 'STANDARD_USER' | 'PREMIUM_USER'>('STANDARD_USER');

  // Sync back to local storage
  useEffect(() => {
    localStorage.setItem('dsa_admin_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('admin_dsa_problems', JSON.stringify(questions));
  }, [questions]);

  useEffect(() => {
    localStorage.setItem('dsa_admin_topics', JSON.stringify(topicConfigs));
  }, [topicConfigs]);

  // Handle system success signals
  const [feedback, setFeedback] = useState('');
  const triggerFeedback = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(''), 4000);
  };

  // User list logic: Filtered
  const filteredUsers = useMemo(() => {
    if (!userSearch.trim()) return users;
    const s = userSearch.toLowerCase();
    return users.filter(u => u.name.toLowerCase().includes(s) || u.email.toLowerCase().includes(s));
  }, [users, userSearch]);

  // Questions index logic: Filtered
  const filteredQuestions = useMemo(() => {
    if (!questionSearch.trim()) return questions;
    const s = questionSearch.toLowerCase();
    return questions.filter(q => q.title.toLowerCase().includes(s) || q.category.toLowerCase().includes(s));
  }, [questions, questionSearch]);

  // User CRUD actions
  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uName.trim() || !uEmail.trim()) return;

    const newUser: SystemUser = {
      id: `usr-${Date.now()}`,
      name: uName,
      email: uEmail,
      role: uRole,
      solvedCount: 0,
      accuracy: 0,
      streak: 0,
      status: 'ACTIVE',
      joinedDate: new Date().toISOString().split('T')[0]
    };

    setUsers(prev => [newUser, ...prev]);
    setShowUserModal(false);
    setUName('');
    setUEmail('');
    triggerFeedback(`User "${newUser.name}" successfully provisioned to the live sandbox.`);
  };

  const handleToggleUserStatus = (id: string) => {
    setUsers(prev => prev.map(u => {
      if (u.id === id) {
        const nextStatus = u.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
        triggerFeedback(`Account ID ${id} security rule updated to: ${nextStatus}`);
        return { ...u, status: nextStatus };
      }
      return u;
    }));
  };

  const handleDeleteUser = (id: string, name: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
    triggerFeedback(`Revoked core authentication token for user ${name}.`);
  };

  // Question CRUD edit modal helper
  const handleOpenEditQuestion = (p: Problem) => {
    setEditingQuestion(p);
    setQTitle(p.title);
    setQCategory(p.category);
    setQDifficulty(p.difficulty);
    setQDescription(p.description);
    setQTimeComplexity(p.timeComplexity);
    setQSpaceComplexity(p.spaceComplexity);
    setQStarterJS(p.starterBoilerplate.javascript || '');
    setQInput1(p.exampleInputs[0]?.input || '');
    setQOutput1(p.exampleInputs[0]?.output || '');
    setShowQuestionModal(true);
  };

  const handleOpenAddQuestion = () => {
    setEditingQuestion(null);
    setQTitle('');
    setQCategory('Arrays & Hashing');
    setQDifficulty('EASY');
    setQDescription('Given an array indices, return target...');
    setQTimeComplexity('O(N)');
    setQSpaceComplexity('O(1)');
    setQStarterJS('function solve() {\n    // Write code here\n}');
    setQInput1('arg = [1,2,3]');
    setQOutput1('[3,2,1]');
    setShowQuestionModal(true);
  };

  // Save/Update question handler
  const handleSaveQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qTitle.trim() || !qDescription.trim()) return;

    if (editingQuestion) {
      // Edit mode
      setQuestions(prev => prev.map(q => {
        if (q.id === editingQuestion.id) {
          return {
            ...q,
            title: qTitle,
            category: qCategory,
            difficulty: qDifficulty,
            description: qDescription,
            timeComplexity: qTimeComplexity,
            spaceComplexity: qSpaceComplexity,
            starterBoilerplate: {
              ...q.starterBoilerplate,
              javascript: qStarterJS,
            },
            exampleInputs: [
              { input: qInput1, output: qOutput1 }
            ]
          };
        }
        return q;
      }));
      triggerFeedback(`Updated training challenge parameters for "${qTitle}" successfully.`);
    } else {
      // Add mode
      const newId = qTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const newQuestion: Problem = {
        id: newId,
        title: qTitle,
        category: qCategory,
        difficulty: qDifficulty,
        description: qDescription,
        timeComplexity: qTimeComplexity,
        spaceComplexity: qSpaceComplexity,
        starterBoilerplate: {
          javascript: qStarterJS,
          python: `class Solution:\n    def solve(self):\n        pass`,
          java: `class Solution {\n    public void solve() {\n    }\n}`
        },
        exampleInputs: [
          { input: qInput1, output: qOutput1, explanation: 'Primary verified simulation testcase.' }
        ]
      };

      setQuestions(prev => [newQuestion, ...prev]);
      triggerFeedback(`Injected new live algorithmic container "${qTitle}" into practice registers.`);
    }

    setShowQuestionModal(false);
  };

  const handleDeleteQuestion = (id: string, title: string) => {
    setQuestions(prev => prev.filter(q => q.id !== id));
    triggerFeedback(`De-allocated challenge "${title}" container cleanly from Sandbox.`);
  };

  // Adjust targetHours for a topic
  const handleUpdateTopicTarget = (name: string, value: number) => {
    setTopicConfigs(prev => prev.map(t => {
      if (t.name === name) {
        return { ...t, targetHours: Math.max(1, value) };
      }
      return t;
    }));
  };

  return (
    <div className="space-y-6">
      
      {/* Dynamic Diagnostic Header */}
      <div className="bg-white border border-zinc-200 rounded-2xl p-6 flex flex-col xl:flex-row xl:items-center justify-between gap-6 shadow-xs relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-[circle_400px_at_100%_0%] from-indigo-50/20 via-transparent to-transparent pointer-events-none" />
        
        <div className="space-y-1.5 z-10">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-indigo-700 animate-pulse" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-indigo-800">SuperUser Privileged Admin Mode</span>
          </div>
          <h1 className="text-2xl font-black text-zinc-950 font-sans tracking-tight">System Administration Console</h1>
          <p className="text-xs text-zinc-500 max-w-xl leading-relaxed">
            Configure system directories, edit core algorithmic containers, update user permissions, and monitor sandboxed compiler performance grades instantly.
          </p>
        </div>

        {/* Tab Navbar Switcher layout */}
        <div className="flex bg-zinc-50 border border-zinc-200 p-0.5 rounded-xl text-xs font-mono z-10">
          <button
            onClick={() => setActiveSubTab('analytics')}
            className={`py-2 px-3 rounded-lg text-center font-bold tracking-wide transition-all flex items-center gap-1.5 ${
              activeSubTab === 'analytics' 
                ? 'bg-white border border-zinc-200 text-zinc-900 shadow-3xs font-extrabold' 
                : 'text-zinc-500 hover:text-zinc-850'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">System Stats</span>
          </button>
          <button
            onClick={() => setActiveSubTab('users')}
            className={`py-2 px-3 rounded-lg text-center font-bold tracking-wide transition-all flex items-center gap-1.5 ${
              activeSubTab === 'users'
                ? 'bg-white border border-zinc-200 text-zinc-900 shadow-3xs font-extrabold'
                : 'text-zinc-500 hover:text-zinc-850'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Manage Users</span>
          </button>
          <button
            onClick={() => setActiveSubTab('questions')}
            className={`py-2 px-3 rounded-lg text-center font-bold tracking-wide transition-all flex items-center gap-1.5 ${
              activeSubTab === 'questions'
                ? 'bg-white border border-zinc-200 text-zinc-900 shadow-3xs font-extrabold'
                : 'text-zinc-500 hover:text-zinc-850'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Live Questions</span>
          </button>
          <button
            onClick={() => setActiveSubTab('topics')}
            className={`py-2 px-3 rounded-lg text-center font-bold tracking-wide transition-all flex items-center gap-1.5 ${
              activeSubTab === 'topics'
                ? 'bg-white border border-zinc-200 text-zinc-900 shadow-3xs font-extrabold'
                : 'text-zinc-500 hover:text-zinc-850'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Roadmap Topics</span>
          </button>
        </div>
      </div>

      {feedback && (
        <motion.div 
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-indigo-50 border border-indigo-200 text-indigo-900 rounded-xl p-3.5 text-xs font-mono flex items-center gap-2 shadow-3xs"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-650 animate-ping"></span>
          <span>{feedback}</span>
        </motion.div>
      )}

      {/* Conditionally render admin sections */}
      {activeSubTab === 'analytics' && (
        <div className="space-y-6">
          
          {/* Top Aggregates panel */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-3xs flex justify-between items-center">
              <div>
                <span className="text-[10px] font-mono uppercase font-bold text-zinc-400 block pb-1">Live Sandbox Users</span>
                <span className="text-3xl font-black text-zinc-900 font-sans block">{users.length}</span>
                <span className="text-[10px] text-zinc-400 mt-1 block">Active logins: {users.filter(u => u.status === 'ACTIVE').length}</span>
              </div>
              <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                <Users className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-3xs flex justify-between items-center">
              <div>
                <span className="text-[10px] font-mono uppercase font-bold text-zinc-400 block pb-1">Containerized Qs</span>
                <span className="text-3xl font-black text-zinc-900 font-sans block">{questions.length}</span>
                <span className="text-[10px] text-zinc-400 mt-1 block">Baseline pool of 8 cleared</span>
              </div>
              <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
                <BookOpen className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-3xs flex justify-between items-center">
              <div>
                <span className="text-[10px] font-mono uppercase font-bold text-zinc-400 block pb-1">Compiler Submissions</span>
                <span className="text-3xl font-black text-zinc-900 font-sans block">1,125</span>
                <span className="text-[10px] text-indigo-600 font-bold mt-1 block">✓ Pass Margin: 78%</span>
              </div>
              <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600">
                <FileCode className="w-5 h-5" />
              </div>
            </div>

            <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-3xs flex justify-between items-center">
              <div>
                <span className="text-[10px] font-mono uppercase font-bold text-zinc-400 block pb-1">Auxiliary Topics</span>
                <span className="text-3xl font-black text-zinc-900 font-sans block">{topicConfigs.length}</span>
                <span className="text-[10px] text-zinc-400 mt-1 block">Total Target: 109 Hrs</span>
              </div>
              <div className="w-10 h-10 rounded-lg bg-violet-50 flex items-center justify-center text-violet-600">
                <FolderGit2 className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Area charts row */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-8 bg-white border border-zinc-200 rounded-xl p-5 shadow-xs">
              <div className="flex justify-between items-center pb-4 border-b border-zinc-100">
                <div>
                  <h3 className="text-xs font-black uppercase text-zinc-800 tracking-wider font-mono">System Traffic & Compiler Logs Load</h3>
                  <p className="text-[10px] text-zinc-400">Total evaluations tested and daily active compiler threads.</p>
                </div>
                <div className="flex gap-4 text-[9px] font-mono">
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-indigo-500 rounded"></span>Submissions</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-violet-400 rounded"></span>Users Active</span>
                </div>
              </div>

              <div className="h-64 w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={SYSTEM_TRAFFIC_DATA} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorSub" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="day" tick={{ fontSize: 9, fill: '#64748b' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 9, fill: '#64748b' }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: '#18181b', borderRadius: '8px', color: '#f4f4f5', fontSize: '10px' }} />
                    <Area type="monotone" dataKey="Submissions" stroke="#4f46e5" strokeWidth={2} fill="url(#colorSub)" />
                    <Area type="monotone" dataKey="ActiveUsers" stroke="#a78bfa" strokeWidth={1.5} fill="none" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="md:col-span-4 bg-white border border-zinc-200 rounded-xl p-5 shadow-xs flex flex-col justify-between">
              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase text-zinc-800 tracking-wider font-mono">Security Rule Status</h3>
                <p className="text-[11px] text-zinc-500 leading-relaxed">
                  Firewall sandbox filters and security monitors are operating normally. Database writes have been recorded via persistent state trackers.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-indigo-50/50 border border-indigo-100 flex items-center gap-3">
                <ShieldCheck className="w-8 h-8 text-indigo-700 shrink-0" />
                <div>
                  <span className="text-[10px] font-mono uppercase font-black text-indigo-805 text-indigo-700 block">JIT Sandbox Core Active</span>
                  <span className="text-[11px] text-zinc-650 mt-0.5 block">Docker Sandbox port 3000 mapping: OK</span>
                </div>
              </div>

              <div className="space-y-1 text-[10px] font-mono text-zinc-400">
                <p>• Auth verification tokens: active</p>
                <p>• Local database synchronization: active</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'users' && (
        <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-zinc-100">
            <div className="flex items-center gap-2">
              <Plus 
                onClick={() => setShowUserModal(true)}
                className="w-4 h-4 text-indigo-600 bg-indigo-50 border border-indigo-200 rounded-lg p-0.5 cursor-pointer hover:bg-indigo-100 transition-all"
              />
              <h3 className="text-xs font-black uppercase text-zinc-800 tracking-wider font-mono">LIVE USER DATABASE ({users.length})</h3>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search email, name..."
                value={userSearch}
                onChange={e => setUserSearch(e.target.value)}
                className="pl-8.5 pr-3 py-1.5 text-xs rounded-lg border border-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-zinc-850 bg-zinc-50"
              />
            </div>
          </div>

          {/* User Table Desktop presentation */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-zinc-650">
              <thead>
                <tr className="border-b border-zinc-150 text-[10px] font-mono uppercase text-zinc-400 bg-zinc-50">
                  <th className="py-2.5 px-4 font-bold">User Details</th>
                  <th className="py-2.5 px-4 font-bold">Role</th>
                  <th className="py-2.5 px-4 font-bold">Streaks / Solved</th>
                  <th className="py-2.5 px-4 font-bold">Avg Accuracy</th>
                  <th className="py-2.5 px-4 font-bold">Sandbox Status</th>
                  <th className="py-2.5 px-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {filteredUsers.map(user => (
                  <tr key={user.id} className="hover:bg-zinc-50/50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-extrabold text-zinc-900 text-sm font-sans">{user.name}</div>
                      <span className="text-[10px] font-mono text-zinc-400">{user.email}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`text-[9px] font-mono uppercase font-black px-2 py-0.5 rounded leading-none ${
                        user.role === 'ADMIN' 
                          ? 'bg-indigo-100 text-indigo-700 border border-indigo-200' 
                          : user.role === 'PREMIUM_USER'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : 'bg-zinc-105 bg-zinc-100 text-zinc-600 border border-zinc-200'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1.5 font-mono text-xs">
                        <strong className="text-zinc-800">{user.solvedCount}</strong> Solved
                        <span className="text-zinc-300">•</span>
                        <span className="text-amber-650 flex items-center gap-0.5"><Zap className="w-3.5 h-3.5 fill-amber-50" /> {user.streak}d</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-zinc-700">{user.accuracy}%</td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center gap-1 text-[9px] font-mono uppercase font-bold px-1.5 py-0.2 rounded border ${
                        user.status === 'ACTIVE'
                          ? 'bg-emerald-50 border-emerald-150 text-emerald-700'
                          : 'bg-rose-50 border-rose-150 text-rose-700'
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button
                        onClick={() => handleToggleUserStatus(user.id)}
                        className={`p-1 hover:bg-zinc-200 border rounded-lg transition-all ${
                          user.status === 'ACTIVE' ? 'text-zinc-400 hover:text-rose-600' : 'text-emerald-550'
                        }`}
                        title="Toggle suspended active sandbox rule"
                      >
                        <Ban className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteUser(user.id, user.name)}
                        className="p-1 hover:bg-zinc-200 text-zinc-405 hover:text-rose-600 border rounded-lg transition-all"
                        title="Delete User Token"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredUsers.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center py-8 text-zinc-400 font-mono text-xs">
                      No matching user credentials detected. Try adjusting filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeSubTab === 'questions' && (
        <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-zinc-100">
            <div className="flex items-center gap-2">
              <button
                onClick={handleOpenAddQuestion}
                className="inline-flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold transition-all shadow-3xs"
              >
                <Plus className="w-4 h-4" />
                <span>Inject Question</span>
              </button>
              <h3 className="text-xs font-black uppercase text-zinc-800 tracking-wider font-mono">LIVE CONTAINERS ({questions.length})</h3>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search DSA registry..."
                value={questionSearch}
                onChange={e => setQuestionSearch(e.target.value)}
                className="pl-8.5 pr-3 py-1.5 text-xs rounded-lg border border-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-zinc-850 bg-zinc-50"
              />
            </div>
          </div>

          {/* Table index representing database collection */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-zinc-650">
              <thead>
                <tr className="border-b border-zinc-150 text-[10px] font-mono uppercase text-zinc-400 bg-zinc-50">
                  <th className="py-2.5 px-4 font-bold">Algorithmic Title</th>
                  <th className="py-2.5 px-4 font-bold">Category</th>
                  <th className="py-2.5 px-4 font-bold">Difficulty</th>
                  <th className="py-2.5 px-4 font-bold">Complexity Bound</th>
                  <th className="py-2.5 px-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-150">
                {filteredQuestions.map(problem => {
                  const labelColors = {
                    EASY: 'bg-emerald-50 text-emerald-700 border-emerald-150',
                    MEDIUM: 'bg-amber-50 text-amber-700 border-amber-150',
                    HARD: 'bg-rose-50 text-rose-700 border-rose-150'
                  }[problem.difficulty];

                  return (
                    <tr key={problem.id} className="hover:bg-zinc-50/50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-extrabold text-zinc-900 text-sm font-sans">{problem.title}</div>
                        <span className="text-[10px] text-zinc-400 font-mono italic">ID: {problem.id}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-[10px] font-mono uppercase bg-zinc-100 text-zinc-500 border px-2 py-0.5 rounded-full font-bold">
                          {problem.category}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono">
                        <span className={`text-[10px] font-mono uppercase font-black px-2 py-0.5 rounded border ${labelColors}`}>
                          {problem.difficulty}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono text-[11px] text-zinc-500">
                        <span>Time: {problem.timeComplexity}</span>
                        <span className="mx-1.5 text-zinc-300">|</span>
                        <span>Space: {problem.spaceComplexity}</span>
                      </td>
                      <td className="py-3 px-4 text-right space-x-1.5 shrink-0">
                        <button
                          onClick={() => handleOpenEditQuestion(problem)}
                          className="p-1 hover:bg-zinc-200 text-zinc-650 hover:text-indigo-600 border rounded-lg transition-all"
                          title="Edit Question details"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteQuestion(problem.id, problem.title)}
                          className="p-1 hover:bg-zinc-200 text-zinc-650 hover:text-rose-600 border rounded-lg transition-all"
                          title="Delete algorithmic container"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}

                {filteredQuestions.length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center py-8 text-zinc-400 font-mono text-xs">
                      No dynamic questions matches found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeSubTab === 'topics' && (
        <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-xs space-y-4">
          <div className="pb-3 border-b border-zinc-100 flex justify-between items-center">
            <h3 className="text-xs font-black uppercase text-zinc-800 tracking-wider font-mono">Topological Roadmap target parameters</h3>
            <span className="text-[10px] font-mono text-zinc-400">Total target time allocated: {topicConfigs.reduce((acc, curr) => acc + curr.targetHours, 0)} hours</span>
          </div>

          {/* Grid layout of topics configurable inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {topicConfigs.map((tc, index) => (
              <div key={tc.name} className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl space-y-3 shadow-3xs hover:border-indigo-150 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start gap-2">
                    <span className="font-extrabold text-zinc-850 font-sans tracking-tight text-sm">{tc.name}</span>
                    <span className="text-[9px] font-mono uppercase bg-zinc-200 px-1.5 py-0.2 rounded font-bold">Level {tc.level}</span>
                  </div>
                  <p className="text-[11px] text-zinc-500 mt-1">Unlock sequence target criteria: <strong>{tc.unlockThreshold}</strong></p>
                </div>

                <div className="flex items-center justify-between gap-4 pt-2 border-t border-zinc-150 text-xs">
                  <span className="text-zinc-500">Practice benchmark target:</span>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="number"
                      value={tc.targetHours}
                      onChange={e => handleUpdateTopicTarget(tc.name, parseInt(e.target.value) || tc.targetHours)}
                      className="w-16 px-1.5 py-1 text-center font-bold font-mono border border-zinc-250 bg-white rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 text-zinc-800"
                    />
                    <span className="font-mono text-[11px] text-zinc-400">hrs</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL 1: Create or Edit Question */}
      <AnimatePresence>
        {showQuestionModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white border rounded-2xl w-full max-w-2xl shadow-xl overflow-hidden"
            >
              <div className="bg-zinc-900 text-white px-5 py-3.5 flex justify-between items-center">
                <span className="text-xs font-bold uppercase tracking-wider font-mono flex items-center gap-1.5">
                  <Sliders className="w-4 h-4 text-indigo-400" />
                  <span>{editingQuestion ? 'Edit Algorithmic Container parameters' : 'Inject New Algorithmic Container'}</span>
                </span>
                <button 
                  onClick={() => setShowQuestionModal(false)}
                  className="p-1 text-zinc-400 hover:text-white transition-all text-xs font-mono font-bold"
                >
                  Close
                </button>
              </div>

              <form onSubmit={handleSaveQuestion} className="p-5 space-y-4 max-h-[500px] overflow-y-auto text-xs text-zinc-650">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold text-zinc-700">Problem Title</label>
                    <input
                      type="text"
                      value={qTitle}
                      onChange={e => setQTitle(e.target.value)}
                      placeholder="e.g. Find Minimum in Rotated Sorted Array"
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2.5 py-1.5 text-zinc-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-bold"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-zinc-700">Category Node Branch</label>
                    <select
                      value={qCategory}
                      onChange={e => setQCategory(e.target.value)}
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2.5 py-1.5 text-zinc-700 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-bold"
                    >
                      {INITIAL_TOPIC_CONFIGS.map(tc => (
                        <option key={tc.name} value={tc.name}>{tc.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold text-zinc-700">Difficulty Grade</label>
                    <select
                      value={qDifficulty}
                      onChange={e => setQDifficulty(e.target.value as 'EASY' | 'MEDIUM' | 'HARD')}
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2.5 py-1.5 text-zinc-700 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono font-bold"
                    >
                      <option value="EASY">EASY</option>
                      <option value="MEDIUM">MEDIUM</option>
                      <option value="HARD">HARD</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-zinc-700">Time Bound (Target)</label>
                    <input
                      type="text"
                      value={qTimeComplexity}
                      onChange={e => setQTimeComplexity(e.target.value)}
                      placeholder="e.g. O(log N)"
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2.5 py-1.5 text-zinc-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-zinc-700">Auxiliary Space Bound</label>
                    <input
                      type="text"
                      value={qSpaceComplexity}
                      onChange={e => setQSpaceComplexity(e.target.value)}
                      placeholder="e.g. O(1)"
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2.5 py-1.5 text-zinc-800 focus:outline-none focus:ring-1 focus:ring-indigo-505 focus:ring-indigo-500 font-mono"
                    />
                  </div>
                </div>

                {/* Description Body */}
                <div className="space-y-1">
                  <label className="font-bold text-zinc-700">Detailed Description (Supports standard Markdown)</label>
                  <textarea
                    value={qDescription}
                    onChange={e => setQDescription(e.target.value)}
                    rows={4}
                    placeholder="Provide full description markdown requirements..."
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 text-zinc-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-sans"
                    required
                  />
                </div>

                {/* Example test IO */}
                <div className="grid grid-cols-2 gap-4 border-t border-zinc-150 pt-3">
                  <div className="space-y-1 col-span-2 text-[10px] font-mono text-zinc-400 uppercase tracking-widest block font-bold">Standard Primary Verification Testcase</div>
                  <div className="space-y-1">
                    <label className="font-bold text-zinc-700">Example Input Arguments</label>
                    <input
                      type="text"
                      value={qInput1}
                      onChange={e => setQInput1(e.target.value)}
                      placeholder="e.g. nums = [2,1,5], k = 3"
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2.5 py-1.5 text-zinc-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-zinc-700">Expected Solved Return Output</label>
                    <input
                      type="text"
                      value={qOutput1}
                      onChange={e => setQOutput1(e.target.value)}
                      placeholder="e.g. [1,2,5]"
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2.5 py-1.5 text-zinc-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
                    />
                  </div>
                </div>

                {/* Template starter compilation */}
                <div className="space-y-1 border-t border-zinc-150 pt-3">
                  <label className="font-bold text-zinc-700">Javascript Starter Template Boilerplate Code</label>
                  <textarea
                    value={qStarterJS}
                    onChange={e => setQStarterJS(e.target.value)}
                    rows={4}
                    className="w-full bg-zinc-950 text-zinc-100 p-2.5 rounded-lg font-mono"
                  />
                </div>

                {/* Actions Footer */}
                <div className="flex justify-end gap-3 pt-3.5 border-t border-zinc-150">
                  <button
                    type="button"
                    onClick={() => setShowQuestionModal(false)}
                    className="px-4 py-1.8 py-2 border border-zinc-200 bg-white hover:bg-zinc-50 rounded-lg font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold shadow-xs flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{editingQuestion ? 'Update Challenge' : 'Deploy Challenge'}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 2: Create user Modal */}
      <AnimatePresence>
        {showUserModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white border rounded-2xl w-full max-w-md shadow-xl overflow-hidden"
            >
              <div className="bg-zinc-900 text-white px-5 py-3.5 flex justify-between items-center">
                <span className="text-xs font-bold uppercase tracking-wider font-mono flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-indigo-400" />
                  <span>Provision New Sandbox User Account</span>
                </span>
                <button 
                  onClick={() => setShowUserModal(false)}
                  className="p-1 text-zinc-400 hover:text-white transition-all text-xs font-mono font-bold"
                >
                  Close
                </button>
              </div>

              <form onSubmit={handleAddUser} className="p-5 space-y-4 text-xs text-zinc-650">
                <div className="space-y-1">
                  <label className="font-bold text-zinc-700">Full Name</label>
                  <input
                    type="text"
                    value={uName}
                    onChange={e => setUName(e.target.value)}
                    placeholder="e.g. Emily Watson"
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2.5 py-1.5 text-zinc-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-bold"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-zinc-700">Email Address (Registry mapping Identity)</label>
                  <input
                    type="email"
                    value={uEmail}
                    onChange={e => setUEmail(e.target.value)}
                    placeholder="emily@logic.net"
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2.5 py-1.5 text-zinc-800 focus:outline-none focus:ring-1 focus:ring-indigo-505 focus:ring-indigo-500 font-bold"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-zinc-700">System Role Authorization</label>
                  <select
                    value={uRole}
                    onChange={e => setURole(e.target.value as 'ADMIN' | 'STANDARD_USER' | 'PREMIUM_USER')}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2.5 py-1.5 text-zinc-700 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono font-bold"
                  >
                    <option value="STANDARD_USER">STANDARD_USER</option>
                    <option value="PREMIUM_USER">PREMIUM_USER (Mentee access)</option>
                    <option value="ADMIN">ADMIN (Superuser authority)</option>
                  </select>
                </div>

                {/* Actions Footer */}
                <div className="flex justify-end gap-3 pt-3.5 border-t border-zinc-150 mt-4 animate-fadeIn">
                  <button
                    type="button"
                    onClick={() => setShowUserModal(false)}
                    className="px-4 py-2 border border-zinc-200 bg-white hover:bg-zinc-50 rounded-lg font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-indigo-650 hover:bg-indigo-700 text-white rounded-lg font-bold shadow-xs flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Authorize & Create Pool</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
