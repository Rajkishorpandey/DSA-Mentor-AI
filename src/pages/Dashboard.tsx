import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GitFork, 
  Search, 
  Brain, 
  Activity, 
  Flame, 
  CheckCircle, 
  XOctagon, 
  TrendingUp, 
  ArrowRight,
  BookOpen,
  Award,
  PlusCircle,
  RotateCcw,
  MessageSquare,
  Clock,
  Target,
  FileCode,
  Users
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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Cell,
  PieChart,
  Pie
} from 'recharts';

interface GraphNode {
  id: string;
  name: string;
  level: number;
  prereqs: string[];
}

const TOPIC_NODES: GraphNode[] = [
  { id: '1', name: 'Arrays & Hashing', level: 0, prereqs: [] },
  { id: '2', name: 'Two Pointers', level: 1, prereqs: ['1'] },
  { id: '3', name: 'Sliding Window', level: 1, prereqs: ['1'] },
  { id: '4', name: 'Trees & DFS/BFS', level: 2, prereqs: ['2'] },
  { id: '5', name: 'Graphs & Topological Sort', level: 3, prereqs: ['4'] },
  { id: '6', name: 'Dynamic Programming', level: 4, prereqs: ['3', '5'] }
];

interface TopicStat {
  name: string;
  solved: number;
  total: number;
  attempts: number;
}

// Initial stats (representing HashMap data aggregations)
const INITIAL_TOPIC_STATS: Record<string, TopicStat> = {
  'Arrays & Hashing': { name: 'Arrays & Hashing', solved: 12, total: 15, attempts: 20 },
  'Two Pointers': { name: 'Two Pointers', solved: 7, total: 10, attempts: 11 },
  'Sliding Window': { name: 'Sliding Window', solved: 4, total: 8, attempts: 10 },
  'Trees & DFS/BFS': { name: 'Trees & DFS/BFS', solved: 5, total: 12, attempts: 13 },
  'Graphs & Topological Sort': { name: 'Graphs & Topological Sort', solved: 2, total: 9, attempts: 8 },
  'Dynamic Programming': { name: 'Dynamic Programming', solved: 1, total: 11, attempts: 9 }
};

interface ActivityLog {
  id: string;
  type: 'submission' | 'chat' | 'interview';
  topic: string;
  detail: string;
  status?: string;
  time: string;
  accuracy?: number;
}

const INITIAL_ACTIVITY_LOGS: ActivityLog[] = [
  { 
    id: 'act-1', 
    type: 'submission', 
    topic: 'Two Pointers', 
    detail: 'Completed "Container With Most Water" in Java', 
    status: 'ACCEPTED', 
    time: '2 hours ago',
    accuracy: 100
  },
  { 
    id: 'act-2', 
    type: 'chat', 
    topic: 'Dynamic Programming', 
    detail: 'Discussed index boundaries alignment on 2D LCS grid matrix', 
    time: '4 hours ago' 
  },
  { 
    id: 'act-3', 
    type: 'interview', 
    topic: 'Trees & DFS/BFS', 
    detail: 'Finished simulated whiteboard session with AI Mentor Dmitry', 
    status: 'COMPLETED', 
    time: '1 day ago',
    accuracy: 85
  },
  { 
    id: 'act-4', 
    type: 'submission', 
    topic: 'Arrays & Hashing', 
    detail: 'Wrong answer on "Top K Frequent Elements" corner testcase', 
    status: 'WRONG_ANSWER', 
    time: '1 day ago',
    accuracy: 45
  },
  { 
    id: 'act-5', 
    type: 'submission', 
    topic: 'Sliding Window', 
    detail: 'Perfect submission for "Longest Repeating Character Replacement"', 
    status: 'ACCEPTED', 
    time: '2 days ago',
    accuracy: 100
  }
];

const WEEKLY_SUBMISSIONS_SERIES = [
  { day: 'Mon', Submissions: 4, Solved: 3, Rate: 75 },
  { day: 'Tue', Submissions: 6, Solved: 4, Rate: 66 },
  { day: 'Wed', Submissions: 3, Solved: 1, Rate: 33 },
  { day: 'Thu', Submissions: 8, Solved: 7, Rate: 87 },
  { day: 'Fri', Submissions: 5, Solved: 4, Rate: 80 },
  { day: 'Sat', Submissions: 2, Solved: 2, Rate: 100 },
  { day: 'Sun', Submissions: 7, Solved: 5, Rate: 71 }
];

export default function Dashboard() {
  const [topicStats, setTopicStats] = useState<Record<string, TopicStat>>(INITIAL_TOPIC_STATS);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(INITIAL_ACTIVITY_LOGS);
  const [weeklySeries, setWeeklySeries] = useState(WEEKLY_SUBMISSIONS_SERIES);
  const [searchTerm, setSearchTerm] = useState('');
  const [streakCount, setStreakCount] = useState(14);

  // Load custom activity logs from localStorage when mounted
  useEffect(() => {
    const saved = localStorage.getItem('dsa_activity_logs');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.length > 0) {
          // Merge custom client actions over static entries
          setActivityLogs([...parsed, ...INITIAL_ACTIVITY_LOGS]);
        }
      } catch (e) {
        // Safe fallback ignoring corrupted parses
      }
    }
  }, []);

  // Simulation controls state
  const [simTopic, setSimTopic] = useState('Arrays & Hashing');
  const [simStatus, setSimStatus] = useState<'ACCEPTED' | 'WRONG_ANSWER'>('ACCEPTED');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  // 1. HashMap Representation: Accumulate metrics to calculated percentages
  const calculatedAccuracyMap = useMemo(() => {
    const accuracyMap: Record<string, number> = {};
    Object.keys(topicStats).forEach(key => {
      const ts = topicStats[key];
      accuracyMap[key] = ts.attempts === 0 ? 0 : Math.round((ts.solved / ts.attempts) * 100);
    });
    return accuracyMap;
  }, [topicStats]);

  // 2. Priority Queue Classification (Simulated using Sorted Arrays mimicking Min/Max Priority Queues)
  // Strong Topics (High accuracy >= 65%)
  const strongTopics = useMemo(() => {
    return Object.keys(calculatedAccuracyMap)
      .map(key => ({ name: key, accuracy: calculatedAccuracyMap[key], details: topicStats[key] }))
      .filter(item => item.details.attempts > 0 && item.accuracy >= 65)
      .sort((a, b) => b.accuracy - a.accuracy); // Highest first
  }, [calculatedAccuracyMap, topicStats]);

  // Weak Topics (Low accuracy < 65% or untried)
  const weakTopics = useMemo(() => {
    return Object.keys(calculatedAccuracyMap)
      .map(key => ({ name: key, accuracy: calculatedAccuracyMap[key], details: topicStats[key] }))
      .filter(item => item.details.attempts === 0 || item.accuracy < 65)
      .sort((a, b) => a.accuracy - b.accuracy); // Lowest first (Min-Priority queue style)
  }, [calculatedAccuracyMap, topicStats]);

  // Recommendation Engine
  const recommendedTopics = useMemo(() => {
    const recommendations = [];
    
    // First, add the weakest topic
    if (weakTopics.length > 0) {
      recommendations.push({
        topic: weakTopics[0].name,
        reason: `Your accuracy score is currently down to ${weakTopics[0].accuracy}%. Focus on strengthening foundational rules.`,
        priority: 'High'
      });
    }

    // Next, recommend upcoming unlocked graph node in prerequisite DAG
    for (const node of TOPIC_NODES) {
      if (node.prereqs.length > 0) {
        const parentsSolved = node.prereqs.every(parentID => {
          const parentNode = TOPIC_NODES.find(n => n.id === parentID);
          if (!parentNode) return false;
          const parentStat = topicStats[parentNode.name];
          return parentStat && parentStat.solved > (parentStat.total / 3);
        });

        const currentStat = topicStats[node.name];
        const isNotMastered = !currentStat || (currentStat.solved < currentStat.total);

        if (parentsSolved && isNotMastered && !recommendations.some(r => r.topic === node.name)) {
          recommendations.push({
            topic: node.name,
            reason: `Prerequisite topics are cleared! Standard learning path unlocks this node next.`,
            priority: 'Medium'
          });
        }
      }
    }

    if (recommendations.length < 3 && weakTopics.length > 1) {
      recommendations.push({
        topic: weakTopics[1].name,
        reason: `Targeting your secondary gap to boost cumulative performance grades. Acc: ${weakTopics[1].accuracy}%`,
        priority: 'High'
      });
    }

    return recommendations;
  }, [weakTopics, topicStats]);

  const topicStatsList = Object.values(topicStats) as TopicStat[];
  const totalAttempted = topicStatsList.reduce((acc, curr) => acc + curr.attempts, 0);
  const totalSolved = topicStatsList.reduce((acc, curr) => acc + curr.solved, 0);
  const totalAvailable = topicStatsList.reduce((acc, curr) => acc + curr.total, 0);
  const overallSuccessRate = totalAttempted === 0 ? 0 : Math.round((totalSolved / totalAttempted) * 100);

  // RADAR DATA - Transform topics stats for recharts radar
  const radarChartData = useMemo(() => {
    return Object.keys(topicStats).map(key => {
      const shortName = key.replace(' & Hashing', '').replace(' & Topological Sort', '').replace(' & DFS/BFS', '');
      return {
        subject: shortName,
        Accuracy: calculatedAccuracyMap[key],
        Attempts: topicStats[key].attempts,
        Solved: topicStats[key].solved
      };
    });
  }, [topicStats, calculatedAccuracyMap]);

  // PIE CHART DATA - Completed vs Remaining represented elegantly
  const completenessPieChartData = useMemo(() => {
    const solved = totalSolved;
    const remaining = Math.max(0, totalAvailable - totalSolved);
    return [
      { name: 'Problems Solved', value: solved, color: '#10b981' },
      { name: 'Remaining Pool', value: remaining, color: '#e4e4e7' }
    ];
  }, [totalSolved, totalAvailable]);

  // Handler to simulate submission
  const handleSimulateSubmission = () => {
    // 1. Update topic stats state
    setTopicStats(prev => {
      const target = prev[simTopic];
      const nextSolved = simStatus === 'ACCEPTED' ? target.solved + 1 : target.solved;
      const nextAttempts = target.attempts + 1;
      
      return {
        ...prev,
        [simTopic]: {
          ...target,
          solved: Math.min(target.total, nextSolved),
          attempts: nextAttempts
        }
      };
    });

    // 2. Increments street counter optionally
    if (simStatus === 'ACCEPTED') {
      setStreakCount(prev => prev + 1);
    }

    // 3. Add to activity log state
    const newLogId = `act-${Date.now()}`;
    const newLog: ActivityLog = {
      id: newLogId,
      type: 'submission',
      topic: simTopic,
      detail: simStatus === 'ACCEPTED' 
        ? `Successfully compiled solution for highly integrated ${simTopic} challenge.`
        : `Encountered logical index or recursion mismatch on ${simTopic} trial.`,
      status: simStatus,
      time: 'Just now',
      accuracy: simStatus === 'ACCEPTED' ? 100 : 0
    };
    setActivityLogs(prev => [newLog, ...prev.slice(0, 7)]); // keep top logs constrained

    // 4. Slightly modulate the last day of weekly submissions series
    setWeeklySeries(prev => {
      return prev.map((item, i) => {
        if (i === prev.length - 1) { // Sunday (today)
          const nextSubs = item.Submissions + 1;
          const nextSolved = simStatus === 'ACCEPTED' ? item.Solved + 1 : item.Solved;
          return {
            ...item,
            Submissions: nextSubs,
            Solved: nextSolved,
            Rate: Math.round((nextSolved / nextSubs) * 100)
          };
        }
        return item;
      });
    });

    setFeedbackMsg(`Successfully registered ${simStatus === 'ACCEPTED' ? 'ACCEPTED' : 'WRONG ANSWER'} trial inside ${simTopic}! Chart values regenerated.`);
    setTimeout(() => setFeedbackMsg(''), 5000);
  };

  // Handler to reset stats to initial conditions
  const handleResetStats = () => {
    setTopicStats(INITIAL_TOPIC_STATS);
    setActivityLogs(INITIAL_ACTIVITY_LOGS);
    setWeeklySeries(WEEKLY_SUBMISSIONS_SERIES);
    setStreakCount(14);
    setFeedbackMsg('All metrics returned to initial seed baseline states.');
    setTimeout(() => setFeedbackMsg(''), 4000);
  };

  return (
    <div className="space-y-6">
      
      {/* 2-Column Row: Header & Simulator Engine Control */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 bg-white p-5 rounded-xl border border-zinc-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 animate-pulse"></span>
            <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-indigo-700">Dynamic AI Diagnostic Console</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-zinc-950 mt-1 font-sans">
            Cognitive Analytics Portal
          </h1>
          <p className="text-xs text-zinc-500 mt-1 max-w-xl">
            Real-time diagnostics mapping concept mastery rates, topological dependencies, and custom priorities. Powered by high fidelity reactive graphs.
          </p>
        </div>

        {/* Live Simulation Control Box */}
        <div className="flex flex-wrap items-center gap-3 bg-zinc-50 p-3.5 rounded-xl border border-zinc-150 text-xs flex-1 xl:flex-initial xl:min-w-[550px]">
          <div className="flex flex-col gap-1 flex-1 min-w-[140px]">
            <label className="text-[9px] uppercase font-bold font-mono text-zinc-400">Target Concept</label>
            <select 
              value={simTopic} 
              onChange={e => setSimTopic(e.target.value)}
              className="bg-white border border-zinc-200 rounded px-2 py-1 text-xs text-zinc-700 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-bold"
            >
              {Object.keys(topicStats).map(topic => (
                <option key={topic} value={topic}>{topic}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[9px] uppercase font-bold font-mono text-zinc-400">Trial Response</label>
            <div className="flex bg-white rounded border border-zinc-200 p-0.5">
              <button 
                onClick={() => setSimStatus('ACCEPTED')}
                className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${
                  simStatus === 'ACCEPTED' ? 'bg-emerald-600 text-white shadow-xs' : 'text-zinc-600 hover:bg-zinc-100'
                }`}
              >
                Accepted
              </button>
              <button 
                onClick={() => setSimStatus('WRONG_ANSWER')}
                className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${
                  simStatus === 'WRONG_ANSWER' ? 'bg-rose-600 text-white shadow-xs' : 'text-zinc-600 hover:bg-zinc-100'
                }`}
              >
                Fail
              </button>
            </div>
          </div>

          <button 
            onClick={handleSimulateSubmission}
            className="self-end px-3.5 py-1.5 bg-indigo-650 hover:bg-indigo-700 text-white rounded font-bold shadow-sm transition-all text-[11px] h-[28px] mt-2 sm:mt-0 flex items-center justify-center gap-1.5"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Apply Trial</span>
          </button>

          <button 
            onClick={handleResetStats}
            title="Reset sandbox stats to default"
            className="self-end p-1.5 bg-zinc-200 hover:bg-zinc-300 text-zinc-700 rounded transition-all h-[28px] mt-2 sm:mt-0 flex items-center justify-center"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {feedbackMsg && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-indigo-50 border border-indigo-200 text-indigo-900 rounded-xl p-3 text-xs font-mono font-medium flex items-center gap-2 shadow-xs"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-ping"></span>
            <span>{feedbackMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Level Summary Cards Grid (Features Solved, Accuracy, Streak, and Strongest metrics) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Problems Solved */}
        <div id="widget-solved" className="bg-white rounded-xl border border-zinc-200 p-5 flex items-center justify-between shadow-xs hover:border-emerald-250 transition-all">
          <div>
            <div className="flex items-center gap-1.5 text-zinc-500">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-bold uppercase tracking-wider font-mono">Problems Solved</span>
            </div>
            <div className="flex items-baseline gap-2 mt-2">
              <p className="text-3xl font-black tracking-tight text-zinc-900">{totalSolved}</p>
              <p className="text-xs text-zinc-400 font-mono">/ {totalAvailable} total pool</p>
            </div>
            <p className="text-[10px] text-zinc-400 mt-1 font-mono">
              Completeness Ratio: {Math.round((totalSolved / totalAvailable) * 100)}%
            </p>
          </div>
          <div className="w-14 h-14 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={completenessPieChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={18}
                  outerRadius={25}
                  startAngle={90}
                  endAngle={-270}
                  paddingAngle={0}
                  dataKey="value"
                >
                  {completenessPieChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Cumulative Accuracy */}
        <div id="widget-accuracy" className="bg-white rounded-xl border border-zinc-200 p-5 flex items-center justify-between shadow-xs hover:border-indigo-250 transition-all">
          <div>
            <div className="flex items-center gap-1.5 text-zinc-500">
              <TrendingUp className="w-4 h-4 text-indigo-600" />
              <span className="text-xs font-bold uppercase tracking-wider font-mono">Cumulative Accuracy</span>
            </div>
            <div className="flex items-baseline gap-2 mt-2">
              <p className="text-3xl font-black tracking-tight text-indigo-950">{overallSuccessRate}%</p>
              <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-emerald-600 bg-emerald-50 px-1 border border-emerald-100 rounded">
                Stable
              </span>
            </div>
            <p className="text-[10px] text-zinc-400 mt-1 font-mono">
              Based on {totalAttempted} runs
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
            <Target className="w-6 h-6" />
          </div>
        </div>

        {/* Active Coding Streak */}
        <div id="widget-streak" className="bg-white rounded-xl border border-zinc-200 p-5 flex items-center justify-between shadow-xs hover:border-amber-250 transition-all">
          <div>
            <div className="flex items-center gap-1.5 text-zinc-500">
              <Flame className="w-4 h-4 text-amber-500 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider font-mono">Active Streak</span>
            </div>
            <div className="flex items-baseline gap-2 mt-2">
              <p className="text-3xl font-black tracking-tight text-amber-600">{streakCount} Days</p>
              <span className="text-[9px] font-bold text-amber-700 bg-amber-50 border border-amber-100 px-1 rounded uppercase font-mono">
                1.4x Mult
              </span>
            </div>
            <p className="text-[10px] text-zinc-400 mt-1 font-mono">
              Consecutive platform push
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-500 shrink-0 shadow-xs">
            <Flame className="w-6 h-6" fill="#f59e0b" />
          </div>
        </div>

        {/* Strongest Concept Area */}
        <div id="widget-strongest" className="bg-white rounded-xl border border-zinc-200 p-5 flex items-center justify-between shadow-xs hover:border-violet-250 transition-all">
          <div>
            <div className="flex items-center gap-1.5 text-zinc-500">
              <Award className="w-4 h-4 text-violet-600" />
              <span className="text-xs font-bold uppercase tracking-wider font-mono">Highest Mastery Unit</span>
            </div>
            <div className="mt-2.5">
              <p className="text-sm font-black text-zinc-800 line-clamp-1 max-w-[160px]">
                {strongTopics[0]?.name || 'None yet'}
              </p>
              <p className="text-xs font-mono font-bold text-violet-600 mt-0.5">
                Accuracy: {strongTopics[0]?.accuracy || 0}%
              </p>
            </div>
            <p className="text-[10px] text-zinc-400 mt-1 font-mono">
              Cleared {strongTopics[0]?.details.solved || 0} tasks
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-violet-50 border border-violet-100 flex items-center justify-center text-violet-600 shrink-0">
            <Award className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Charts Row: Accuracy Area Chart & Domain Radar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Weekly Submissions activity trends chart */}
        <div id="chart-submissions" className="lg:col-span-8 bg-white rounded-xl border border-zinc-200 p-6 flex flex-col justify-between shadow-xs">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-indigo-600" />
                <div>
                  <h2 className="text-sm font-bold text-zinc-800 font-sans">Weekly Submissions Volume & success</h2>
                  <p className="text-[11px] text-zinc-400">Dynamic daily compile volumes matched to solution criteria statistics.</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-[10px] font-mono">
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded bg-indigo-500 inline-block"></span>
                  <span className="text-zinc-500">Submissions</span>
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded bg-emerald-500 inline-block"></span>
                  <span className="text-zinc-500">Solved</span>
                </span>
              </div>
            </div>

            {/* Recharts Area Chart */}
            <div className="h-64 w-full mt-6">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={weeklySeries}
                  margin={{ top: 10, right: 10, left: -22, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorSubmissions" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorSolved" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="day" 
                    tick={{ fontSize: 10, fill: '#64748b', fontFamily: 'monospace' }} 
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis 
                    tick={{ fontSize: 10, fill: '#64748b', fontFamily: 'monospace' }} 
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#18181b', 
                      borderColor: '#27272a',
                      borderRadius: '8px',
                      color: '#f4f4f5',
                      fontSize: '11px',
                      fontFamily: 'monospace'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="Submissions" 
                    stroke="#4f46e5" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorSubmissions)" 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="Solved" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorSolved)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-zinc-150 mt-4 text-[10px] font-mono text-zinc-400">
            <span>Peak Activity: Thursday</span>
            <span>Week Average Solved Acc: {Math.round(weeklySeries.reduce((acc, curr) => acc + curr.Rate, 0) / 7)}%</span>
          </div>
        </div>

        {/* Cognitive Radar Area (Category mastery radar chart) */}
        <div id="chart-radar" className="lg:col-span-4 bg-white rounded-xl border border-zinc-200 p-6 flex flex-col justify-between shadow-xs">
          <div>
            <div className="flex items-center gap-2 pb-2">
              <Brain className="w-5 h-5 text-indigo-600" />
              <div>
                <h2 className="text-sm font-bold text-zinc-800 font-sans">Cognitive Mastery Map</h2>
                <p className="text-[11px] text-zinc-400">Radar graph outlining accuracy ratios by algorithm branches.</p>
              </div>
            </div>

            {/* Radar Chart */}
            <div className="h-60 w-full flex items-center justify-center mt-3">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarChartData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis 
                    dataKey="subject" 
                    tick={{ fontSize: 9, fill: '#475569', fontWeight: 'bold', fontFamily: 'sans-serif' }}
                  />
                  <PolarRadiusAxis 
                    angle={30} 
                    domain={[0, 100]} 
                    tick={{ fontSize: 8, fill: '#94a3b8' }}
                  />
                  <Radar
                    name="Accuracy"
                    dataKey="Accuracy"
                    stroke="#4338ca"
                    fill="#4f46e5"
                    fillOpacity={0.25}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#18181b',
                      borderColor: '#18181b',
                      borderRadius: '6px',
                      color: '#f4f4f5',
                      fontSize: '10px',
                      fontFamily: 'monospace'
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-zinc-50 border border-zinc-150 rounded-lg p-2.5 text-[10px] text-zinc-500 font-mono text-center">
            Mastery imbalance detected. Focus on <strong className="text-indigo-600 font-bold">DP</strong> dependencies.
          </div>
        </div>

      </div>

      {/* Grid: 1. Full List of Topic Wise Accuracies (HashMap) & 2. Heap Priorities (Strong vs Weak) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Topic-Wise Accuracy list (HashMap Rendering) */}
        <div id="table-topics" className="lg:col-span-8 bg-white rounded-xl border border-zinc-200 p-6 space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-zinc-150">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-650" />
              <div>
                <h2 className="text-sm font-bold text-zinc-800 font-sans">Registry: Topic-Wise Accuracy Metrics</h2>
                <p className="text-[11px] text-zinc-400">Granular success statistics managed from active workspace accounts.</p>
              </div>
            </div>
            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search branches..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="pl-8 pr-3 py-1 text-xs rounded-lg border border-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-zinc-800 bg-zinc-50 placeholder-zinc-400 font-medium"
              />
            </div>
          </div>

          <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
            {Object.keys(topicStats)
              .filter(name => name.toLowerCase().includes(searchTerm.toLowerCase()))
              .map(name => {
                const stat = topicStats[name];
                const acc = calculatedAccuracyMap[name];
                return (
                  <div key={name} className="space-y-1.5 p-2 hover:bg-zinc-50/50 rounded-lg transition-all border border-transparent hover:border-zinc-100">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-zinc-800">{name}</span>
                      <div className="flex items-center gap-2.5 font-mono text-[11px] text-zinc-500">
                        <span>Solved: <strong className="text-zinc-700">{stat.solved}</strong> / {stat.total}</span>
                        <span>•</span>
                        <span>Accuracy: <strong className={acc >= 75 ? 'text-emerald-600 font-bold' : acc >= 50 ? 'text-amber-600 font-bold' : 'text-rose-600 font-bold'}>{acc}%</strong></span>
                      </div>
                    </div>
                    {/* Visual Bar */}
                    <div className="h-2 rounded-full bg-zinc-100 overflow-hidden flex">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          acc >= 75 ? 'bg-emerald-500' : acc >= 50 ? 'bg-amber-500' : 'bg-rose-500'
                        }`}
                        style={{ width: `${acc}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-zinc-400 font-mono">
                      <span>Attempts: {stat.attempts}</span>
                      <span>Category completeness: {Math.round((stat.solved / stat.total) * 100)}%</span>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        {/* Priority Queues: Strong Topics (Max Heap) & Weak Topics (Min Heap) */}
        <div id="diagnostics-stacks" className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Priority Classifications */}
          <div className="bg-white rounded-xl border border-zinc-200 p-5 space-y-4 shadow-xs">
            <div className="flex items-center gap-2 pb-2 border-b border-zinc-100">
              <Target className="w-4 h-4 text-indigo-600" />
              <h3 className="text-xs font-bold text-zinc-800 uppercase tracking-wider font-mono">Heap Priorities Classification</h3>
            </div>
            
            <div className="space-y-4">
              {/* Strong Stack */}
              <div>
                <span className="text-[10px] uppercase font-mono font-bold text-emerald-600 flex items-center gap-1 mb-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span>✓ Solid Masteries (Max-Heap Queue)</span>
                </span>
                <div className="space-y-1.5ClassName">
                  <div className="grid grid-cols-1 gap-1.5">
                    {strongTopics.slice(0, 3).map(st => (
                      <div key={st.name} className="flex items-center justify-between text-xs bg-emerald-50/40 px-3 py-2 rounded-lg border border-emerald-100">
                        <span className="font-bold text-zinc-800 truncate max-w-[190px]">{st.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] uppercase font-mono text-zinc-400">Acc</span>
                          <span className="text-xs font-bold text-emerald-600 font-mono">{st.accuracy}%</span>
                        </div>
                      </div>
                    ))}
                    {strongTopics.length === 0 && (
                      <p className="text-[11px] text-zinc-400 italic">No masteries registered yet.</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Weak Stack */}
              <div>
                <span className="text-[10px] uppercase font-mono font-bold text-rose-600 flex items-center gap-1 mb-2">
                  <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                  <span>⚠ Focus Gaps (Min-Heap Queue)</span>
                </span>
                <div className="space-y-1.5">
                  <div className="grid grid-cols-1 gap-1.5">
                    {weakTopics.slice(0, 3).map(wt => (
                      <div key={wt.name} className="flex items-center justify-between text-xs bg-rose-50/40 px-3 py-2 rounded-lg border border-rose-100">
                        <span className="font-bold text-zinc-800 truncate max-w-[190px]">{wt.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] uppercase font-mono text-zinc-400">Acc</span>
                          <span className="text-xs font-bold text-rose-600 font-mono">{wt.accuracy}%</span>
                        </div>
                      </div>
                    ))}
                    {weakTopics.length === 0 && (
                      <p className="text-[11px] text-zinc-400 italic">No weaknesses captured!</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Core advisor brief alerts */}
          <div className="bg-zinc-900 text-zinc-100 rounded-xl p-5 space-y-4 border border-zinc-950 shadow-sm relative overflow-hidden">
            <div className="absolute right-[-20px] top-[-20px] w-24 h-24 rounded-full bg-white/[0.03] pointer-events-none" />
            
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-indigo-400" />
              <div>
                <h3 className="text-xs font-bold text-white tracking-wide uppercase font-mono">Advisor Recommendations</h3>
                <p className="text-[10px] text-zinc-400">Next logic units automatically unlocked.</p>
              </div>
            </div>

            <div className="space-y-3 pt-1">
              {recommendedTopics.map((rec, i) => (
                <div key={i} className="bg-zinc-800/80 rounded-lg p-3 border border-zinc-700/50 space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-indigo-300">{rec.topic}</span>
                    <span className={`text-[9px] uppercase font-mono px-2 py-0.5 rounded leading-none font-bold ${
                      rec.priority === 'High' 
                        ? 'bg-rose-950 text-rose-300 border border-rose-800/50' 
                        : 'bg-amber-950 text-amber-300 border border-amber-800/50'
                    }`}>
                      {rec.priority}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-300 leading-normal">{rec.reason}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Grid: 1. Recent Activity Stream (SUBMISSIONS/CHAT/INTERVIEW) & 2. DAG Path */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Recent Activity Timeline Stream */}
        <div id="widget-activity-stream" className="lg:col-span-8 bg-white rounded-xl border border-zinc-200 p-6 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-zinc-150">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-indigo-600" />
                <div>
                  <h2 className="text-sm font-bold text-zinc-800 font-sans">Recent Activity Timeline</h2>
                  <p className="text-[11px] text-zinc-400">Interactive historical audit of compiled exercises, mock evaluations, and advisor chats.</p>
                </div>
              </div>
              <span className="text-[10px] font-mono bg-zinc-100 px-2 py-0.5 rounded-full text-zinc-500">
                {activityLogs.length} Events Logged
              </span>
            </div>

            <div className="space-y-5 mt-5">
              {activityLogs.map((log) => {
                const isSub = log.type === 'submission';
                const isChat = log.type === 'chat';
                const isInterview = log.type === 'interview';

                return (
                  <div key={log.id} className="flex gap-4 items-start group relative">
                    {/* Visual Line Anchor */}
                    <div className="flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
                        isSub
                          ? log.status === 'ACCEPTED'
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-600'
                            : 'bg-rose-50 border-rose-200 text-rose-600'
                          : isChat
                            ? 'bg-blue-50 border-blue-200 text-blue-600'
                            : 'bg-violet-50 border-violet-200 text-violet-600'
                      }`}>
                        {isSub ? (
                          <FileCode className="w-4 h-4" />
                        ) : isChat ? (
                          <MessageSquare className="w-4 h-4" />
                        ) : (
                          <Users className="w-4 h-4" />
                        )}
                      </div>
                      <div className="w-0.5 bg-zinc-100 flex-1 h-8 group-last:hidden mt-2"></div>
                    </div>

                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-zinc-800">{log.topic}</span>
                          <span className={`text-[9px] uppercase font-mono px-1.5 py-0.2 rounded border font-bold ${
                            isSub
                              ? log.status === 'ACCEPTED'
                                ? 'bg-emerald-100/50 border-emerald-200 text-emerald-700'
                                : 'bg-rose-100/50 border-rose-200 text-rose-700'
                              : isChat
                                ? 'bg-blue-50 border-blue-150 text-blue-700'
                                : 'bg-violet-50 border-violet-150 text-violet-700'
                          }`}>
                            {isSub ? log.status : log.type}
                          </span>
                        </div>
                        <span className="text-[10px] text-zinc-400 font-mono">{log.time}</span>
                      </div>
                      <p className="text-xs text-zinc-650">{log.detail}</p>
                      {log.accuracy !== undefined && (
                        <div className="flex items-center gap-1.5 pt-1.5">
                          <div className="w-16 bg-zinc-100 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-indigo-600 h-full" style={{ width: `${log.accuracy}%` }} />
                          </div>
                          <span className="text-[9px] font-mono font-bold text-indigo-600">Score: {log.accuracy}%</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-150 mt-6 text-center">
            <span className="text-[11px] text-zinc-400 font-medium">Use the "Apply Trial" engine above to generate live submissions instantly!</span>
          </div>
        </div>

        {/* Curriculum DAG Dependency Plot */}
        <div id="widget-dag" className="lg:col-span-4 bg-white rounded-xl border border-zinc-200 p-5 space-y-4 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 pb-2 border-b border-zinc-100">
              <GitFork className="w-5 h-5 text-indigo-600" />
              <div>
                <h3 className="text-xs font-black text-zinc-800 uppercase tracking-wider font-mono">DAG Paths Progress</h3>
                <p className="text-[10px] text-zinc-400">Unlock hierarchy by hitting targets.</p>
              </div>
            </div>

            <p className="text-[11px] text-zinc-500 mt-3 leading-relaxed">
              Subjects must be unlocked sequentially. Advanced trees/graphs require foundations from Arrays & pointers.
            </p>

            <div className="space-y-2 mt-4 max-h-[300px] overflow-y-auto">
              {TOPIC_NODES.map((node) => {
                const stat = topicStats[node.name];
                const acc = calculatedAccuracyMap[node.name];
                const isUnlocked = node.prereqs.every(pId => {
                  const pNode = TOPIC_NODES.find(n => n.id === pId);
                  const pAcc = pNode ? calculatedAccuracyMap[pNode.name] : 0;
                  return pAcc >= 45;
                });

                return (
                  <div 
                    key={node.id}
                    className={`p-3 rounded-lg border transition-all text-xs flex items-center justify-between ${
                      isUnlocked 
                        ? 'bg-gradient-to-r from-zinc-50 to-white border-zinc-200 shadow-3xs' 
                        : 'bg-zinc-50 border-zinc-150 opacity-60 text-zinc-400'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[9px] font-mono bg-zinc-200 text-zinc-700 px-1 rounded">Lvl {node.level}</span>
                        <h4 className="font-bold text-zinc-800 truncate max-w-[130px]">{node.name}</h4>
                      </div>
                      {!isUnlocked && (
                        <p className="text-[10px] italic text-zinc-400 mt-1">Prereqs locked</p>
                      )}
                    </div>
                    {isUnlocked ? (
                      <span className={`text-[10px] font-mono font-bold ${
                        acc >= 70 ? 'text-emerald-600' : acc >= 50 ? 'text-amber-600' : 'text-zinc-500'
                      }`}>
                        {acc}% Acc
                      </span>
                    ) : (
                      <span className="text-[9px] font-mono uppercase bg-zinc-150 px-1 border border-zinc-250 py-0.2 rounded text-zinc-400">Locked</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-indigo-50 border border-indigo-150 p-2.5 rounded-lg text-[10px] text-indigo-805 text-center mt-4">
            DP solves are blocked until Trees/Graphs are unlocked.
          </div>
        </div>

      </div>

    </div>
  );
}
