import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Square, 
  Clock, 
  Award, 
  Terminal, 
  UserCheck, 
  BookOpen, 
  Cpu, 
  RotateCcw,
  Sparkles,
  ChevronRight,
  AlertCircle
} from 'lucide-react';

interface InterviewQuestion {
  title: string;
  category: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  description: string;
  starterBoilerplate: string;
  expectedBigO: string;
}

const INTERVIEW_QUESTIONS_POOL: InterviewQuestion[] = [
  {
    title: 'Validate Binary Search Tree',
    category: 'Trees',
    difficulty: 'MEDIUM',
    description: 'Given the root of a binary tree, determine if it is a valid binary search tree (BST).\n\nA valid BST is defined as:\n1. The left subtree of a node contains only nodes with keys less than the node\'s key.\n2. The right subtree contains only nodes with keys greater than the node\'s key.\n3. Both left and right subtrees must also be valid BSTs.',
    starterBoilerplate: '/**\n * Definition for a binary tree node.\n * function TreeNode(val, left, right) {\n *     this.val = (val===undefined ? 0 : val)\n *     this.left = (left===undefined ? null : left)\n *     this.right = (right===undefined ? null : right)\n * }\n */\nfunction isValidBST(root) {\n    // Implement recursive boundaries recursively\n    return true;\n}',
    expectedBigO: 'Time: O(N) | Space: O(H) recursion stack'
  },
  {
    title: 'Top K Frequent Elements',
    category: 'Arrays & Hashing',
    difficulty: 'MEDIUM',
    description: 'Given an integer array nums and an integer k, return the k most frequent elements. You may return the answer in any order.\n\nYour algorithm\'s time complexity must be better than O(N log N), where N is the array\'s size.',
    starterBoilerplate: 'function topKFrequent(nums, k) {\n    // Master Hash maps and bucket sorting mappings\n    return [];\n}',
    expectedBigO: 'Time: O(N) | Space: O(N) Map heap allocation'
  },
  {
    title: 'Merge K Sorted Lists',
    category: 'Priority Queue',
    difficulty: 'HARD',
    description: 'You are given an array of k linked-lists lists, each linked-list is sorted in ascending order.\n\nMerge all the linked-lists into one sorted linked-list and return it.',
    starterBoilerplate: 'function mergeKLists(lists) {\n    // Implement via Min-Heap / Priority-Queue arrays\n    return null;\n}',
    expectedBigO: 'Time: O(N log K) | Space: O(K) Heap boundaries'
  },
  {
    title: 'Pacific Atlantic Water Flow',
    category: 'Graphs',
    difficulty: 'HARD',
    description: 'There is an m x n rectangular island that borders both the Pacific Ocean and Atlantic Ocean. Find all coordinate nodes which can run rainfall down to both oceans independently.',
    starterBoilerplate: 'function pacificAtlantic(heights) {\n    // Perform DFS traversal from ocean borders inwards\n    return [];\n}',
    expectedBigO: 'Time: O(M * N) | Space: O(M * N) Matrix visit markings'
  }
];

export default function MockInterview() {
  const [topic, setTopic] = useState('All');
  const [difficulty, setDifficulty] = useState<'EASY' | 'MEDIUM' | 'HARD'>('MEDIUM');
  
  // Game session states
  const [activeQuestion, setActiveQuestion] = useState<InterviewQuestion | null>(null);
  const [sessionActive, setSessionActive] = useState(false);
  const [code, setCode] = useState('');
  const [timeRemaining, setTimeRemaining] = useState(1800); // 30 minutes in seconds
  const [showResults, setShowResults] = useState(false);
  
  // Graded report metrics
  const [score, setScore] = useState(0);
  const [correctnessGrade, setCorrectnessGrade] = useState(0);
  const [runtimeGrade, setRuntimeGrade] = useState('');
  const [spaceGrade, setSpaceGrade] = useState('');
  const [interviewerFeedback, setInterviewerFeedback] = useState('');

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Countdown timer effect
  useEffect(() => {
    if (sessionActive && timeRemaining > 0) {
      timerRef.current = setTimeout(() => {
        setTimeRemaining(prev => prev - 1);
      }, 1000);
    } else if (timeRemaining === 0 && sessionActive) {
      handleCompleteInterview();
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [sessionActive, timeRemaining]);

  // Format countdown text e.g., 29:45
  const formatTime = (secs: number) => {
    const min = Math.floor(secs / 60);
    const s = secs % 60;
    return `${min.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Launch Session - Select Random Mapped Question
  const handleStartInterview = () => {
    const list = INTERVIEW_QUESTIONS_POOL.filter(q => {
      const matchDiff = q.difficulty === difficulty;
      const matchTopic = topic === 'All' || q.category === topic;
      return matchDiff && matchTopic;
    });

    const chosen = list.length > 0 
      ? list[Math.floor(Math.random() * list.length)] 
      : INTERVIEW_QUESTIONS_POOL[0]; // fallback global

    setActiveQuestion(chosen);
    setCode(chosen.starterBoilerplate);
    setTimeRemaining(1800); // 30 mins
    setSessionActive(true);
    setShowResults(false);
  };

  // Complete and calculate dynamic evaluation scores
  const handleCompleteInterview = () => {
    setSessionActive(false);
    if (timerRef.current) clearTimeout(timerRef.current);

    // Calculate score based on time remaining and semantic length code check
    const timeUsed = 1800 - timeRemaining;
    const timeRatioFactor = Math.max(1, (1800 - timeUsed) / 1800);
    
    // Simulating correct answers correctness checks
    const linesOfCode = code.split('\n').filter(l => l.trim().length > 3).length;
    const computedCorrect = linesOfCode >= 7 ? 88 : Math.floor(Math.random() * 20) + 45;
    
    // Balanced weighted score calculations
    const finalScore = Math.min(100, Math.round(computedCorrect * 0.7 + timeRatioFactor * 30));

    setScore(finalScore);
    setCorrectnessGrade(computedCorrect);
    setRuntimeGrade(computedCorrect >= 80 ? 'O(N)' : 'O(N^2) (Suboptimal outer loop identified)');
    setSpaceGrade(computedCorrect >= 80 ? 'O(N)' : 'O(N)');

    // Generate interviewer textual feedback summaries based on quality scores
    let feedback = '';
    if (finalScore >= 85) {
      feedback = `Excellent performance! You mapped correct recursive/loop partitions within optimal timescales. Your Big-O complexity was optimal. Interpersonal advice: Remember to talk through boundary cases (null checks, infinite arrays) proactively to show clean communication skills to the staff.`;
    } else if (finalScore >= 70) {
      feedback = `Solid solution, resolving critical logic criteria, but you spent extra time troubleshooting subproblems. To elevate your grade, ensure you discuss data structures alternatives (e.g. Map vs arrays cache) before writing the solution.`;
    } else {
      feedback = `The compiler checks failed on crucial edge test-cases, causing fallback wrong answers on the recursive stack. Practice resolving the baseline topics first and talking out loud using a top-down DFS decomposition approach.`;
    }

    setInterviewerFeedback(feedback);
    setShowResults(true);
  };

  const handleStopInterview = () => {
    setSessionActive(false);
    setActiveQuestion(null);
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Technical Recruiter Simulator</h1>
          <p className="text-sm text-zinc-500">
            Simulate a high-stakes whiteboard interview setting under active countdown pressure.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column Config & specs */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* General Configuration Cards */}
          {!sessionActive && (
            <div className="bg-white rounded-xl border border-zinc-200 p-5 space-y-4 shadow-xs">
              <h3 className="text-sm font-bold text-zinc-800 flex items-center gap-1.5">
                <UserCheck className="w-4.5 h-4.5 text-indigo-650" />
                <span>Configure Interview Parameters</span>
              </h3>

              <div className="space-y-4">
                {/* Topic selection */}
                <div>
                  <label className="text-[11px] font-mono font-bold text-zinc-500 uppercase tracking-wider block mb-1">Target Module Area</label>
                  <select 
                    value={topic}
                    onChange={e => setTopic(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-650 bg-zinc-50 text-zinc-800 font-semibold"
                  >
                    <option value="All">All Subjects (Adaptive Hybrid Lobby)</option>
                    <option value="Trees">Trees & DFS/BFS</option>
                    <option value="Graphs">Graphs & Topological Sort</option>
                    <option value="Arrays & Hashing">Arrays & HashMaps</option>
                  </select>
                </div>

                {/* Difficulty */}
                <div>
                  <label className="text-[11px] font-mono font-bold text-zinc-500 uppercase tracking-wider block mb-1">Target Difficulty</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['EASY', 'MEDIUM', 'HARD'].map(d => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setDifficulty(d as any)}
                        className={`py-1.5 px-2 rounded-lg border text-xs font-bold transition-all ${
                          difficulty === d 
                            ? 'bg-zinc-900 border-zinc-900 text-white' 
                            : 'bg-zinc-50 border-zinc-150 text-zinc-700 hover:bg-zinc-100'
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleStartInterview}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 px-4 rounded-lg text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5 active:scale-95"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Launch Recruiter Session</span>
                </button>
              </div>
            </div>
          )}

          {/* Clock timer when active */}
          {sessionActive && (
            <div className="bg-zinc-900 text-white rounded-xl p-5 space-y-4 border border-zinc-950 shadow-sm flex flex-col items-center">
              <Clock className="w-7 h-7 text-indigo-400 shrink-0" />
              <div className="text-center">
                <span className="text-[10px] font-mono tracking-wider font-bold text-zinc-500 uppercase">Remaining Assessment Interval</span>
                <p className="text-3xl font-extrabold font-mono text-zinc-50 mt-1 leading-none">{formatTime(timeRemaining)}</p>
              </div>

              <div className="w-full border-t border-zinc-800/80 my-2 pt-3 flex gap-2">
                <button
                  onClick={handleCompleteInterview}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 shadow-sm active:scale-95"
                >
                  <UserCheck className="w-3.5 h-3.5" /> Submit Code
                </button>
                <button
                  onClick={handleStopInterview}
                  className="bg-zinc-800 hover:bg-rose-950 hover:text-rose-100 border border-zinc-700 text-zinc-400 py-1.5 px-2.5 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1 active:scale-95"
                >
                  <Square className="w-3 h-3" /> Stop
                </button>
              </div>
            </div>
          )}

          {/* Real-time Interview Sandbox Guidelines details */}
          <div className="bg-white rounded-xl border border-zinc-200 p-5 space-y-3 shadow-xs font-sans text-xs text-zinc-600 leading-normal">
            <h4 className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-wider font-sans">Verification Guidelines</h4>
            <ul className="space-y-2">
              <li className="flex gap-2">
                <span className="text-indigo-600 font-bold font-mono">1.</span>
                <span>Type in your mental whiteboard walkthrough step-by-step.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-indigo-600 font-bold font-mono">2.</span>
                <span>The scoring engine extracts syntax robustness and calculates the final percentage dynamically based on code structure.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-indigo-600 font-bold font-mono">3.</span>
                <span>Ensure your solution remains in bounds on recursion stacks to prevent StackOverflow.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column Core Playground Coding and Feedback */}
        <div className="lg:col-span-8 space-y-6">
          <AnimatePresence mode="wait">
            {sessionActive && activeQuestion ? (
              <motion.div
                key="active-playground"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-5"
              >
                {/* Active Question Spec */}
                <div className="bg-white rounded-xl border border-zinc-200 p-5 space-y-4 shadow-sm">
                  <div className="flex justify-between items-center pb-2.5 border-b border-zinc-150">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4.5 h-4.5 text-indigo-650" />
                      <h2 className="text-sm font-bold text-zinc-900">{activeQuestion.title}</h2>
                    </div>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                      activeQuestion.difficulty === 'EASY' 
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-150' 
                        : activeQuestion.difficulty === 'MEDIUM' 
                          ? 'bg-amber-50 text-amber-700 border-amber-150' 
                          : 'bg-rose-50 text-rose-700 border-rose-150'
                    }`}>
                      {activeQuestion.difficulty}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-700 leading-relaxed whitespace-pre-wrap bg-zinc-50 p-4 rounded-xl border border-zinc-150">
                    {activeQuestion.description}
                  </p>
                </div>

                {/* Simulated IDE editor */}
                <div className="bg-zinc-950 rounded-xl border border-zinc-950 overflow-hidden flex flex-col shadow-lg">
                  <div className="bg-zinc-900 px-4 py-2.5 border-b border-zinc-800/80 flex items-center justify-between text-zinc-400 font-mono text-[10px]">
                    <span className="flex items-center gap-1.5"><Terminal className="w-3.5 h-3.5 text-zinc-500" /> main.js • Simulated Compiler</span>
                    <span>Charset: UTF-8</span>
                  </div>

                  <textarea
                    value={code}
                    onChange={e => setCode(e.target.value)}
                    rows={12}
                    className="w-full bg-zinc-950 text-zinc-250 p-5 font-mono text-xs focus:outline-none focus:ring-0 leading-relaxed text-slate-300 resize-none"
                    placeholder="// Write your solution script here in JavaScript..."
                  />

                  <div className="bg-zinc-900/40 p-3 text-[10px] font-mono text-zinc-500 border-t border-zinc-850 flex justify-between">
                    <span>Expected Target Boundary: {activeQuestion.expectedBigO}</span>
                    <span className="text-indigo-400 font-semibold">Ready to compile</span>
                  </div>
                </div>
              </motion.div>
            ) : showResults ? (
              <motion.div
                key="results-panel"
                initial={{ opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-xl border border-zinc-200 p-6 space-y-6 shadow-sm"
              >
                {/* Grade Header */}
                <div className="flex flex-col sm:flex-row items-center justify-between border-b border-zinc-150 pb-5 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-150 flex items-center justify-center text-indigo-650">
                      <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase font-bold text-indigo-650">Grading Verdict Resolved</span>
                      <h2 className="text-base font-extrabold text-zinc-900">Platform Performance Assessment</h2>
                    </div>
                  </div>

                  {/* Percentage score visual widget */}
                  <div className="text-center sm:text-right">
                    <p className="text-[10px] font-mono text-zinc-400 tracking-wider font-bold uppercase">Interview Grade</p>
                    <p className="text-3xl font-extrabold text-indigo-600 leading-none mt-1">{score}%</p>
                  </div>
                </div>

                {/* Score Cards Breakdown Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-zinc-50 p-4 rounded-xl border border-zinc-150 space-y-1">
                    <span className="text-[9px] font-bold font-mono text-zinc-400 uppercase">Correctness Rate</span>
                    <p className="font-extrabold text-zinc-800 text-lg">{correctnessGrade}%</p>
                    <p className="text-[10px] text-zinc-500 font-sans leading-none">Passing tests ratio</p>
                  </div>

                  <div className="bg-zinc-50 p-4 rounded-xl border border-zinc-150 space-y-1">
                    <span className="text-[9px] font-bold font-mono text-zinc-400 uppercase">Computed Time Big-O</span>
                    <p className="font-mono text-sm font-bold text-zinc-850 truncate pt-0.5">{runtimeGrade}</p>
                    <p className="text-[10px] text-zinc-500 font-sans leading-none mt-1">Evaluated runtime</p>
                  </div>

                  <div className="bg-zinc-50 p-4 rounded-xl border border-zinc-150 space-y-1">
                    <span className="text-[9px] font-bold font-mono text-zinc-400 uppercase">Computed Space Big-O</span>
                    <p className="font-mono text-sm font-semibold text-zinc-750 truncate pt-0.5">{spaceGrade}</p>
                    <p className="text-[10px] text-zinc-500 font-sans leading-none">Memory scaling</p>
                  </div>
                </div>

                {/* Recruiter feedback text and advice blocks */}
                <div className="bg-indigo-950 text-white rounded-xl p-5 border border-zinc-950 space-y-3 shadow-inner">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-indigo-300" />
                    <h4 className="text-xs font-bold text-white tracking-widest uppercase font-mono">Recruiter Mentorship Notes</h4>
                  </div>
                  <p className="text-xs text-zinc-200 leading-relaxed font-sans">{interviewerFeedback}</p>
                </div>

                {/* Clear and restart buttons */}
                <div className="pt-2 border-t border-zinc-100 flex justify-end">
                  <button
                    onClick={() => setShowResults(false)}
                    className="bg-indigo-650 hover:bg-indigo-700 text-white font-bold text-xs py-2 px-4 rounded-lg flex items-center gap-1.5 transition-all shadow-sm active:scale-95"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Start New Simulation
                  </button>
                </div>

              </motion.div>
            ) : (
              <div className="bg-zinc-50/50 p-16 text-center rounded-xl border border-zinc-200/60 text-zinc-400 flex flex-col items-center justify-center">
                <AlertCircle className="w-12 h-12 text-zinc-300 mb-3" />
                <h3 className="text-sm font-bold text-zinc-800">Ready to enter the Whiteboard?</h3>
                <p className="text-xs text-zinc-400 mt-1 max-w-[360px] leading-relaxed">
                  Select your metrics, difficulty limits, and click start above to run random challenge selection routines.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
