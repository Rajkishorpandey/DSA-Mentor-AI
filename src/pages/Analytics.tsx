import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, 
  Target, 
  Flame, 
  Award, 
  Brain, 
  HelpCircle,
  Activity, 
  BookOpen, 
  GitFork, 
  Clock, 
  Play, 
  RotateCcw,
  Sparkles,
  Zap,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  TrendingDown,
  Info
} from 'lucide-react';
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { DSA_PROBLEMS } from '../problems_data';
import { Problem } from '../types';

interface CategoryScore {
  category: string;
  solved: number;
  total: number;
  attempts: number;
  accuracy: number;
}

// Initial category attempts seed to provide safe benchmarks before custom sandbox trials
const BASE_ATTEMPTS: Record<string, { attempts: number; solvedAdjustment: number }> = {
  'Arrays & Hashing': { attempts: 18, solvedAdjustment: 2 },
  'Two Pointers': { attempts: 12, solvedAdjustment: 1 },
  'Sliding Window': { attempts: 9, solvedAdjustment: 0 },
  'Trees & DFS/BFS': { attempts: 14, solvedAdjustment: 1 },
  'Graphs & Topological Sort': { attempts: 4, solvedAdjustment: 0 },
  'Dynamic Programming': { attempts: 7, solvedAdjustment: 0 },
  'Priority Queue': { attempts: 5, solvedAdjustment: 0 }
};

export default function Analytics() {
  const [solvedIds, setSolvedIds] = useState<string[]>([]);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | 'all'>('30d');
  const [filterCategory, setFilterCategory] = useState<string>('All');
  
  // Dynamic sandbox adjustments to simulate real-time submissions
  const [sandboxAttempts, setSandboxAttempts] = useState<Record<string, { attempts: number; solved: number }>>({});
  const [sandboxLogs, setSandboxLogs] = useState<{ id: string; time: string; msg: string; status: 'SUCCESS' | 'ERROR' }[]>([]);
  const [activeTab, setActiveTab ] = useState<'accuracy' | 'radar'>('accuracy');

  // Load solve list from localStorage
  useEffect(() => {
    const solved = localStorage.getItem('dsa_solved_list');
    if (solved) {
      try {
        setSolvedIds(JSON.parse(solved));
      } catch (e) {
        setSolvedIds(['two-sum']); // seed baseline fallback
      }
    } else {
      // Seed fallback solved problems
      const initial = ['two-sum'];
      localStorage.setItem('dsa_solved_list', JSON.stringify(initial));
      setSolvedIds(initial);
    }
  }, []);

  const problems = useMemo<Problem[]>(() => {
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
    return DSA_PROBLEMS;
  }, []);

  // Compute stats dynamically by grouping our full problems pool
  const topicBreakdown = useMemo<CategoryScore[]>(() => {
    const categoriesMap: Record<string, { total: number; solved: number }> = {};
    
    // Group totals
    problems.forEach(p => {
      if (!categoriesMap[p.category]) {
        categoriesMap[p.category] = { total: 0, solved: 0 };
      }
      categoriesMap[p.category].total += 1;
      if (solvedIds.includes(p.id)) {
        categoriesMap[p.category].solved += 1;
      }
    });

    // Translate to Score items incorporating safe BASE_ATTEMPTS + user custom sandbox runs
    return Object.keys(categoriesMap).map(cat => {
      const base = BASE_ATTEMPTS[cat] || { attempts: 5, solvedAdjustment: 0 };
      const sandbox = sandboxAttempts[cat] || { attempts: 0, solved: 0 };
      
      const solved = categoriesMap[cat].solved + sandbox.solved;
      const total = categoriesMap[cat].total;
      
      // Attempt counts must cover at least the solved count
      const totalAttempts = Math.max(solved, base.attempts + sandbox.attempts);
      const calculatedAccuracy = totalAttempts === 0 ? 0 : Math.round((solved / totalAttempts) * 100);

      return {
        category: cat,
        solved: Math.min(total, solved),
        total,
        attempts: totalAttempts,
        accuracy: calculatedAccuracy
      };
    });
  }, [solvedIds, sandboxAttempts]);

  // Compute aggregate accuracy metrics
  const aggregateMetrics = useMemo(() => {
    let totalSolved = 0;
    let totalAttempts = 0;
    let totalAvailable = 0;

    topicBreakdown.forEach(t => {
      totalSolved += t.solved;
      totalAttempts += t.attempts;
      totalAvailable += t.total;
    });

    const averageAccuracy = totalAttempts === 0 ? 0 : Math.round((totalSolved / totalAttempts) * 100);
    const overallCompleteness = totalAvailable === 0 ? 0 : Math.round((totalSolved / totalAvailable) * 100);

    return {
      totalSolved,
      totalAttempts,
      totalAvailable,
      averageAccuracy,
      overallCompleteness
    };
  }, [topicBreakdown]);

  // Priority Queue Classifications using Heaps guidelines (Strong vs Weak)
  const sortedStrongTopics = useMemo(() => {
    return [...topicBreakdown]
      .filter(t => t.attempts > 0 && t.accuracy >= 65)
      .sort((a, b) => b.accuracy - a.accuracy);
  }, [topicBreakdown]);

  const sortedWeakTopics = useMemo(() => {
    return [...topicBreakdown]
      .filter(t => t.attempts === 0 || t.accuracy < 65)
      .sort((a, b) => a.accuracy - b.accuracy);
  }, [topicBreakdown]);

  // Progress over time series trends (Modern composed chart data)
  const trendSeriesData = useMemo(() => {
    const baseline = [
      { date: 'June 05', Submissions: 12, Solved: 8, Accuracy: 66, Efficiency: 70 },
      { date: 'June 07', Submissions: 19, Solved: 11, Accuracy: 57, Efficiency: 72 },
      { date: 'June 09', Submissions: 15, Solved: 10, Accuracy: 66, Efficiency: 78 },
      { date: 'June 11', Submissions: 25, Solved: 19, Accuracy: 76, Efficiency: 81 },
      { date: 'June 13', Submissions: 31, Solved: 22, Accuracy: 70, Efficiency: 84 },
      { date: 'June 15', Submissions: 22, Solved: 17, Accuracy: 77, Efficiency: 88 },
      { date: 'June 17', Submissions: 28, Solved: 21, Accuracy: 75, Efficiency: 91 },
      { date: 'June 19', Submissions: aggregateMetrics.totalAttempts, Solved: aggregateMetrics.totalSolved, Accuracy: aggregateMetrics.averageAccuracy, Efficiency: 94 }
    ];

    if (timeRange === '7d') {
      return baseline.slice(-4);
    }
    return baseline;
  }, [timeRange, aggregateMetrics]);

  // Handler to inject a dry test run in the sandbox
  const handleSimulateCustomRun = (cat: string, status: 'SUCCESS' | 'ERROR') => {
    setSandboxAttempts(prev => {
      const current = prev[cat] || { attempts: 0, solved: 0 };
      return {
        ...prev,
        [cat]: {
          attempts: current.attempts + 1,
          solved: status === 'SUCCESS' ? current.solved + 1 : current.solved
        }
      };
    });

    const isSuccess = status === 'SUCCESS';
    const logId = `log-${Date.now()}`;
    const newLog = {
      id: logId,
      time: new Date().toLocaleTimeString(),
      msg: isSuccess 
        ? `Compiled successful submission for ${cat}. (Complexity test clearance positive)`
        : `Encountered runtime regression check failed in ${cat}.`,
      status
    };

    setSandboxLogs(prev => [newLog, ...prev.slice(0, 5)]);
  };

  const handleResetSandbox = () => {
    setSandboxAttempts({});
    setSandboxLogs([]);
  };

  // Modern Color Palettes
  const PIE_COLORS = ['#4f46e5', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#a855f7', '#6366f1'];

  return (
    <div className="space-y-6">
      
      {/* Dynamic Diagnostic Header */}
      <div className="bg-white border border-zinc-200 rounded-2xl p-6 md:p-8 flex flex-col xl:flex-row xl:items-center justify-between gap-6 shadow-xs relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-[circle_400px_at_100%_0%] from-indigo-50/20 via-transparent to-transparent pointer-events-none" />
        
        <div className="space-y-1.5 z-10">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-indigo-605 text-indigo-600" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-indigo-700">Analytical Insights Engine</span>
          </div>
          <h1 className="text-2xl font-black text-zinc-950 font-sans tracking-tight">System Performance & Cognitive Metrics</h1>
          <p className="text-xs text-zinc-500 max-w-xl leading-relaxed">
            Real-time algorithmic training metrics, topological memory index mappings, and max/min priority heap bottlenecks parsed from your interactive playground status.
          </p>
        </div>

        {/* Aggregate summary cards floating info panel */}
        <div className="flex flex-wrap items-center gap-3 z-10">
          <select
            value={timeRange}
            onChange={e => setTimeRange(e.target.value as '7d' | '30d' | 'all')}
            className="bg-zinc-50 border border-zinc-250 border-zinc-200 rounded-xl px-3 py-1.8 py-2 text-xs font-bold text-zinc-700 hover:bg-zinc-100 cursor-pointer focus:outline-none transition-all"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="all">Cumulative (All time)</option>
          </select>

          <button
            onClick={handleResetSandbox}
            className="p-2 bg-zinc-105 bg-zinc-100 hover:bg-zinc-200 text-zinc-650 rounded-xl transition-all border border-transparent hover:border-zinc-300"
            title="Reset simulated playground attempts"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Aggregate metrics grid dashboard view */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Cumulative Accuracy Dashboard block */}
        <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-xs flex items-center justify-between hover:border-indigo-250 transition-all">
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase font-bold text-zinc-400 block tracking-wider">Average Diagnostic accuracy</span>
            <div className="flex items-baseline gap-1.5 mt-2">
              <span className="text-3xl font-black tracking-tight text-indigo-950 leading-none">{aggregateMetrics.averageAccuracy}%</span>
              <span className="text-[9px] font-mono uppercase font-bold px-1.5 py-0.2 rounded border border-emerald-250 text-emerald-600 bg-emerald-50">
                Optimal
              </span>
            </div>
            <p className="text-[10px] text-zinc-400 mt-1 font-sans">
              Calculated over {aggregateMetrics.totalAttempts} total commits
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
            <Target className="w-6 h-6" />
          </div>
        </div>

        {/* Global Solved checklist Ratio block */}
        <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-xs flex items-center justify-between hover:border-emerald-250 transition-all">
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase font-bold text-zinc-400 block tracking-wider">Concept Pool Completeness</span>
            <div className="flex items-baseline gap-1.5 mt-2">
              <span className="text-3xl font-black tracking-tight text-zinc-950 leading-none">{aggregateMetrics.totalSolved}</span>
              <span className="text-xs font-mono text-zinc-400">/ {aggregateMetrics.totalAvailable} Problems</span>
            </div>
            {/* Tiny completeness percentage progress */}
            <div className="w-28 bg-zinc-100 h-1 rounded-full overflow-hidden mt-2">
              <div className="bg-emerald-505 bg-emerald-500 h-full rounded-full transition-all duration-300" style={{ width: `${aggregateMetrics.overallCompleteness}%` }} />
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
            <CheckCircle className="w-6 h-6" />
          </div>
        </div>

        {/* Peak consecutive training streak metric */}
        <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-xs flex items-center justify-between hover:border-amber-250 transition-all">
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase font-bold text-zinc-400 block tracking-wider">Active Stream Streak</span>
            <div className="flex items-baseline gap-1.5 mt-2">
              <span className="text-3xl font-black tracking-tight text-amber-600 leading-none">17 Days</span>
              <span className="text-[9px] font-mono uppercase font-black text-amber-700 bg-amber-50 px-1 border border-amber-150 rounded">
                Supercharged
              </span>
            </div>
            <p className="text-[10px] text-zinc-400 mt-1 font-sans">
              Top 4% of system competitors
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-505 shrink-0 text-amber-500">
            <Flame className="w-6 h-6" fill="currentColor" />
          </div>
        </div>

        {/* Highest Mastery Level Unit Card */}
        <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-xs flex items-center justify-between hover:border-violet-250 transition-all">
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase font-bold text-zinc-400 block tracking-wider">Top Proficiency Branch</span>
            <div className="mt-2.5">
              <span className="text-sm font-black text-zinc-850 line-clamp-1 max-w-[155px]">
                {sortedStrongTopics[0]?.category || 'Initializing...'}
              </span>
              <p className="text-[11px] font-mono font-bold text-violet-600 mt-0.5">
                Current accuracy: {sortedStrongTopics[0]?.accuracy || 0}%
              </p>
            </div>
            <p className="text-[10px] text-zinc-400 mt-1 font-sans">
              {sortedStrongTopics[0]?.solved || 0} solutions validated in hub
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-violet-50 border border-violet-100 flex items-center justify-center text-violet-600 shrink-0 font-bold">
            <Award className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Charts: Modern progress Compose chart & Radar Area mapping */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Progress Composed Chart Block */}
        <div className="lg:col-span-8 bg-white border border-zinc-200 rounded-xl p-6 shadow-xs flex flex-col justify-between">
          <div className="space-y-1">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-indigo-600" />
                <div>
                  <h3 className="text-sm font-black text-zinc-850 font-sans tracking-tight">Algorithmic Training Trends</h3>
                  <p className="text-[11px] text-zinc-400">Chronological analysis profiling continuous compile commits, checks, and overall accuracy output.</p>
                </div>
              </div>

              {/* Chart Legend helper */}
              <div className="flex items-center gap-3.5 text-[9px] font-mono font-bold">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded bg-indigo-500 inline-block"></span>
                  <span className="text-zinc-550">Commits</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded bg-emerald-500 inline-block"></span>
                  <span className="text-zinc-550">Validated</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-0.5 bg-violet-600 inline-block"></span>
                  <span className="text-zinc-550">Diagnostic Accuracy</span>
                </span>
              </div>
            </div>

            {/* Recharts modern viewport composed structure */}
            <div className="h-72 w-full mt-6">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={trendSeriesData}
                  margin={{ top: 10, right: -5, left: -25, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorTrendSub" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#818cf8" stopOpacity={0.10}/>
                      <stop offset="95%" stopColor="#818cf8" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorTrendSol" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#34d399" stopOpacity={0.10}/>
                      <stop offset="95%" stopColor="#34d399" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="date" 
                    tick={{ fontSize: 9, fill: '#64748b', fontFamily: 'monospace' }} 
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis 
                    tick={{ fontSize: 9, fill: '#64748b', fontFamily: 'monospace' }} 
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#18181b', 
                      borderColor: '#27272a',
                      borderRadius: '10px',
                      color: '#f4f4f5',
                      fontSize: '11px',
                      fontFamily: 'monospace'
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="Submissions"
                    fill="url(#colorTrendSub)"
                    stroke="none"
                  />
                  <Bar 
                    dataKey="Submissions" 
                    barSize={14} 
                    fill="#818cf8" 
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar 
                    dataKey="Solved" 
                    barSize={14} 
                    fill="#34d399" 
                    radius={[4, 4, 0, 0]}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="Accuracy" 
                    stroke="#4f46e5" 
                    strokeWidth={3}
                    dot={{ fill: '#4f46e5', strokeWidth: 1 }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-150 mt-4 flex justify-between items-center text-[10px] font-mono text-zinc-400">
            <span>Overall Success Trend: Moving average positive (Clearwards)</span>
            <span className="text-indigo-600 font-bold flex items-center gap-1">
              <Zap className="w-3 h-3 text-indigo-505" />
              <span>Diagnostic Rate optimized</span>
            </span>
          </div>
        </div>

        {/* Cognitive Radar mapping branch distribution card */}
        <div className="lg:col-span-4 bg-white border border-zinc-200 rounded-xl p-6 shadow-xs flex flex-col justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2 pb-2">
              <Brain className="w-5 h-5 text-indigo-650" />
              <div>
                <h3 className="text-sm font-black text-zinc-850 font-sans tracking-tight">Logical Footprint Radar</h3>
                <p className="text-[11px] text-zinc-400">Category mastery radar metrics illustrating structural density vectors.</p>
              </div>
            </div>

            {/* Radar layout viewport block */}
            <div className="h-64 w-full flex items-center justify-center mt-3">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="75%" data={topicBreakdown}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis 
                    dataKey="category" 
                    tick={{ fontSize: 8, fill: '#64748b', fontWeight: 'bold' }}
                  />
                  <PolarRadiusAxis 
                    angle={30} 
                    domain={[0, 100]} 
                    tick={{ fontSize: 8, fill: '#94a3b8' }}
                  />
                  <Radar
                    name="Accuracy %"
                    dataKey="accuracy"
                    stroke="#4f46e5"
                    fill="#4f46e5"
                    fillOpacity={0.2}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#18181b',
                      borderColor: '#18181b',
                      borderRadius: '8px',
                      color: '#f4f4f5',
                      fontSize: '10px'
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-zinc-50 border border-zinc-150 rounded-xl p-3 text-[10px] text-zinc-500 font-mono text-center flex items-center justify-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
            <span>High density verified inside <strong>Arrays & Trees</strong>.</span>
          </div>
        </div>

      </div>

      {/* Grid: Heap Classifications queues (Strong vs Weak Heaps) & Sandbox Control deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Priority Heaps Classification */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Strong Topics Heap Panel */}
          <div className="bg-white border border-zinc-200 rounded-xl p-5 space-y-4 shadow-xs">
            <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <h3 className="text-xs font-black uppercase text-emerald-805 tracking-wider font-mono text-emerald-700">✓ Strong Masteries (Max-Priority Heap)</h3>
              </div>
              <span className="text-[10px] font-mono text-zinc-400">Accuracy &ge; 65%</span>
            </div>

            <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
              {sortedStrongTopics.map(item => (
                <div 
                  key={item.category} 
                  className="p-3 bg-emerald-50/40 border border-emerald-150 rounded-xl flex items-center justify-between hover:bg-emerald-50/70 transition-all"
                >
                  <div className="space-y-1">
                    <span className="text-xs font-black text-zinc-850 font-sans tracking-tight block">{item.category}</span>
                    <span className="text-[10px] text-zinc-400 font-mono block">Solved: <strong className="text-zinc-600 font-bold">{item.solved}</strong> / {item.total} problems pool</span>
                  </div>
                  <div className="text-right font-mono">
                    <span className="text-[10px] text-emerald-600 font-bold block uppercase tracking-wide">Validated</span>
                    <span className="text-sm font-black text-emerald-650 font-sans">{item.accuracy}% Acc</span>
                  </div>
                </div>
              ))}

              {sortedStrongTopics.length === 0 && (
                <div className="text-center py-8 text-zinc-400 space-y-1 text-xs">
                  <AlertTriangle className="w-5 h-5 text-zinc-300 mx-auto" strokeWidth={1.5} />
                  <p className="font-mono uppercase font-bold text-[10px]">Max-Heap Empty</p>
                  <p className="text-zinc-400 max-w-xs mx-auto">Complete exercises in the Training Hub or trigger success sandbox runs above to record masteries.</p>
                </div>
              )}
            </div>
          </div>

          {/* Weak Topics Heap Panel */}
          <div className="bg-white border border-zinc-200 rounded-xl p-5 space-y-4 shadow-xs">
            <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-rose-500" />
                <h3 className="text-xs font-black uppercase text-rose-805 tracking-wider font-mono text-rose-700">⚠ focus targets (Min-Priority Heap)</h3>
              </div>
              <span className="text-[10px] font-mono text-zinc-400">Accuracy &lt; 65%</span>
            </div>

            <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
              {sortedWeakTopics.map(item => (
                <div 
                  key={item.category} 
                  className="p-3 bg-rose-50/40 border border-rose-150 rounded-xl flex items-center justify-between hover:bg-rose-50/70 transition-all"
                >
                  <div className="space-y-1">
                    <span className="text-xs font-black text-zinc-850 font-sans tracking-tight block">{item.category}</span>
                    <span className="text-[10px] text-zinc-400 font-mono block">Solved: <strong className="text-zinc-600 font-bold">{item.solved}</strong> / {item.total} problems pool</span>
                  </div>
                  <div className="text-right font-mono">
                    <span className="text-[10px] text-rose-650 font-bold block uppercase tracking-wide">Review Level</span>
                    <span className="text-sm font-black text-rose-600 font-sans">{item.accuracy}% Acc</span>
                  </div>
                </div>
              ))}

              {sortedWeakTopics.length === 0 && (
                <div className="text-center py-8 text-zinc-400 space-y-1 text-xs">
                  <CheckCircle className="w-5 h-5 text-emerald-500 mx-auto" />
                  <p className="font-mono uppercase font-bold text-[10px]">No Gaps Logged</p>
                  <p className="text-zinc-400">You have completed all review limits seamlessly!</p>
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Sandbox Attempt Simulation Interactive Control Panel */}
        <div className="lg:col-span-4 bg-zinc-900 border border-zinc-950 text-zinc-100 rounded-xl p-5 shadow-sm space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            
            {/* Header branding */}
            <div className="flex items-center gap-2">
              <Play className="w-5 h-5 text-indigo-400 animate-pulse" />
              <div>
                <h3 className="text-xs font-black text-white tracking-widest uppercase font-mono">Sandbox Diagnostics Deck</h3>
                <p className="text-[10px] text-zinc-400">Simulate test validation commits directly to re-balance statistics.</p>
              </div>
            </div>

            {/* Selection parameters form list */}
            <div className="space-y-3 pt-2">
              {topicBreakdown.map(topic => (
                <div key={topic.category} className="flex justify-between items-center text-xs bg-zinc-800/60 p-2.5 rounded-lg border border-zinc-800">
                  <div className="min-w-0 flex-1 pr-2">
                    <span className="font-extrabold text-zinc-150 font-medium block truncate max-w-[170px]">{topic.category}</span>
                    <span className="text-[9px] font-mono text-zinc-500 block">Current Acc: <strong className="text-indigo-400 font-bold">{topic.accuracy}%</strong></span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleSimulateCustomRun(topic.category, 'SUCCESS')}
                      className="px-2 py-1 bg-emerald-950 hover:bg-emerald-900 text-emerald-400 border border-emerald-900/50 rounded font-mono text-[9px] font-black tracking-wide"
                      title="Simulate accepted trial solve"
                    >
                      + ACC
                    </button>
                    <button
                      onClick={() => handleSimulateCustomRun(topic.category, 'ERROR')}
                      className="px-2 py-1 bg-rose-950 hover:bg-rose-900 text-rose-400 border border-rose-900/50 rounded font-mono text-[9px] font-bold"
                      title="Simulate logical failure WA solve"
                    >
                      + FAIL
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Sandbox Logs terminal stream */}
          <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3 space-y-1.5 mt-4 shrink-0">
            <span className="text-[8.5px] font-mono text-zinc-500 uppercase tracking-widest block pb-1 border-b border-zinc-900">Sandbox Logs Output</span>
            <div className="space-y-1 max-h-[75px] overflow-y-auto font-mono text-[9px] text-zinc-400 pr-1 select-none">
              {sandboxLogs.map(log => (
                <div key={log.id} className="flex justify-between items-start gap-1">
                  <span className={log.status === 'SUCCESS' ? 'text-emerald-400' : 'text-rose-400'}>
                    [{log.time}] {log.msg}
                  </span>
                </div>
              ))}
              {sandboxLogs.length === 0 && (
                <span className="text-zinc-600 block italic text-[9px]">Initializing execution monitor logs. No commands verified.</span>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
