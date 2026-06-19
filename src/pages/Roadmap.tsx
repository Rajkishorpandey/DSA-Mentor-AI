import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Milestone, 
  Sparkles, 
  Lock, 
  Unlock, 
  CheckCircle2, 
  HelpCircle, 
  Building2, 
  ChevronRight, 
  Zap,
  RotateCcw,
  BookOpen
} from 'lucide-react';

interface RoadmapNode {
  id: string;
  stepOrder: number;
  problemTitle: string;
  category: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  status: 'LOCKED' | 'AVAILABLE' | 'COMPLETED';
  description: string;
  aiJustification: string;
  boilerplate: string;
}

// Initial Mock Curriculum database
const MOCK_DEVELOPER_PROBLEMS: Record<string, Partial<RoadmapNode>[]> = {
  'Graphs': [
    {
      problemTitle: 'Clone Graph',
      category: 'Graphs',
      difficulty: 'MEDIUM',
      description: 'Given a reference of a node in a connected undirected graph, return a deep copy (clone) of the graph. Each node contains a value (int) and a list (List[Node]) of its neighbors.',
      aiJustification: 'We begin with clone graph to master vertex traversal copies and establish dictionary mappings referencing visited vertices.'
    },
    {
      problemTitle: 'Course Schedule (Topological Sort)',
      category: 'Graphs',
      difficulty: 'MEDIUM',
      description: 'There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites. Return true if you can finish all courses, otherwise return false.',
      aiJustification: 'Since you struggled with topological sequencing logic, this problem enforces directed dependency sorting (In-degree & Out-degree arrays).'
    },
    {
      problemTitle: 'Number of Connected Components',
      category: 'Graphs',
      difficulty: 'MEDIUM',
      description: 'You have a graph of n nodes. You are given an integer n and an array edges. Return the number of connected components in the graph.',
      aiJustification: 'This cements your Union-Find (Disjoint Set Union) algorithms, allowing near O(1) group cluster categorization.'
    },
    {
      problemTitle: 'Network Delay Time (Dijkstra)',
      category: 'Graphs',
      difficulty: 'MEDIUM',
      description: 'You are given a network of n nodes, labeled from 1 to n. You are also given times, a list of travel times. Return the minimum time it takes for all the n nodes to receive the signal.',
      aiJustification: 'A classic greedily optimized weight traversal check. Perfecting weight queue updates is key for enterprise FAANG level tests.'
    },
    {
      problemTitle: 'Alien Dictionary',
      category: 'Graphs',
      difficulty: 'HARD',
      description: 'There is a new alien language that uses the English alphabet. However, the order among letters is unknown to you. You are given a list of strings words from the alien dictionary. Return the exact order rules.',
      aiJustification: 'Your ultimate milestone. Combines building logical dependency graphs from sorting mismatches, resolving cyclic issues, and outputting post-order traversals.'
    }
  ],
  'Dynamic Programming': [
    {
      problemTitle: 'Climbing Stairs',
      category: 'Dynamic Programming',
      difficulty: 'EASY',
      description: 'You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?',
      aiJustification: 'An introductory step reinforcing memoization states. Perfect for visualizing basic Fibonacci subproblem structures.'
    },
    {
      problemTitle: 'House Robber',
      category: 'Dynamic Programming',
      difficulty: 'MEDIUM',
      description: 'You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed. Enforce that adjacent houses cannot be breached.',
      aiJustification: 'Trains the fundamental choice paradigm: rob current house or skip Rob(i) = max(Rob(i-2)+val, Rob(i-1)).'
    },
    {
      problemTitle: 'Coin Change',
      category: 'Dynamic Programming',
      difficulty: 'MEDIUM',
      description: 'You are given an integer array coins representing coins of different denominations and an integer amount representing a total sum of money. Return the fewest number of coins needed.',
      aiJustification: 'Introduces decision combinations. Strengthens bottom-up iterative DP array building processes.'
    },
    {
      problemTitle: 'Longest Common Subsequence',
      category: 'Dynamic Programming',
      difficulty: 'MEDIUM',
      description: 'Given two strings text1 and text2, return the length of their longest common subsequence. If there is no common subsequence, return 0.',
      aiJustification: 'A standard 2-dimensional dynamic decision matrix. Vital for understanding sequence alignment algorithms.'
    },
    {
      problemTitle: 'Edit Distance',
      category: 'Dynamic Programming',
      difficulty: 'HARD',
      description: 'Given two strings word1 and word2, return the minimum number of operations required to convert word1 to word2. You have three operations: Insert, Delete, Replace.',
      aiJustification: 'This hard-level sequence progression pushes your 2D subproblem calculations to verify three different pathways concurrently.'
    }
  ]
};

const DEFAULT_ROADMAP: RoadmapNode[] = [
  {
    id: '1',
    stepOrder: 1,
    problemTitle: 'Two Sum',
    category: 'Arrays & Hashing',
    difficulty: 'EASY',
    status: 'AVAILABLE',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
    aiJustification: 'Analyzing your baseline, we start with hash map lookups reducing standard exponential search O(n^2) to linear runtime overhead O(1).',
    boilerplate: 'function twoSum(nums, target) {\n  // Write code\n}'
  },
  {
    id: '2',
    stepOrder: 2,
    problemTitle: 'Container With Most Water',
    category: 'Two Pointers',
    difficulty: 'MEDIUM',
    status: 'LOCKED',
    description: 'You are given an integer array height of length n. Find two lines that together with the x-axis form a container, such that the container contains the most water. Return the maximum fluid level.',
    aiJustification: 'Moving to two-pointer calculations, we optimize boundary compression while holding greedy maximum arrays.',
    boilerplate: 'function maxArea(height) {\n  // Write code\n}'
  },
  {
    id: '3',
    stepOrder: 3,
    problemTitle: 'Longest Palindromic Substring',
    category: 'Dynamic Programming',
    difficulty: 'MEDIUM',
    status: 'LOCKED',
    description: 'Given a string s, return the longest palindromic substring in s. Expand recursively around central indices.',
    aiJustification: 'Your performance metrics indicate an optimal time to introduce palindrome expansion states prior to launching detailed dynamic programming trees.',
    boilerplate: 'function longestPalindrome(s) {\n  // Write code\n}'
  }
];

export default function Roadmap() {
  const [targetCompany, setTargetCompany] = useState('Google');
  const [focusArea, setFocusArea] = useState('Graphs');
  const [difficultyTier, setDifficultyTier] = useState<'MIXED' | 'HARD'>('MIXED');
  
  const [nodes, setNodes] = useState<RoadmapNode[]>(DEFAULT_ROADMAP);
  const [selectedNode, setSelectedNode] = useState<RoadmapNode | null>(DEFAULT_ROADMAP[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isCompletedSuccess, setIsCompletedSuccess] = useState(false);

  // Trigger custom AI pipeline simulation
  const handleGenerateRoadmap = () => {
    setIsGenerating(true);
    setIsCompletedSuccess(false);

    setTimeout(() => {
      // Pick simulated records matching focal weakness
      const templates = MOCK_DEVELOPER_PROBLEMS[focusArea] || MOCK_DEVELOPER_PROBLEMS['Graphs'];
      
      const generated: RoadmapNode[] = templates.map((t, idx) => ({
        id: String(idx + 1),
        stepOrder: idx + 1,
        problemTitle: t.problemTitle!,
        category: t.category!,
        difficulty: (difficultyTier === 'HARD' && idx < 2) ? 'HARD' : t.difficulty!,
        status: idx === 0 ? 'AVAILABLE' : 'LOCKED',
        description: t.description!,
        aiJustification: t.aiJustification!,
        boilerplate: `function solver(params) {\n  // AI Personalized Starter code\n}`
      }));

      setNodes(generated);
      setSelectedNode(generated[0]);
      setIsGenerating(false);
    }, 1100);
  };

  // Resolve currently active available problem node to unlock downstream steps
  const handleCompleteCurrentNode = (nodeID: string) => {
    const updatedNodes = nodes.map((node, index) => {
      if (node.id === nodeID) {
        return { ...node, status: 'COMPLETED' as const };
      }
      // Unlock subsequent step directly when previous finishes
      if (index > 0 && nodes[index - 1].id === nodeID) {
        return { ...node, status: 'AVAILABLE' as const };
      }
      return node;
    });

    setNodes(updatedNodes);
    
    // Auto-advance selection
    const currentNodeIdx = nodes.findIndex(n => n.id === nodeID);
    if (currentNodeIdx < nodes.length - 1) {
      setSelectedNode({
        ...updatedNodes[currentNodeIdx + 1]
      });
    } else {
      setSelectedNode(updatedNodes[currentNodeIdx]);
      setIsCompletedSuccess(true);
    }
  };

  return (
    <div className="space-y-6">
      {/* Introduction Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Personalized Algorithmic Pathway</h1>
          <p className="text-sm text-zinc-500">
            Diagnose code weaknesses and generate linear progression sequences designed with rigorous AI mentorship.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Navigation / Control Panel Form (Left Column) */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          
          <div className="bg-white rounded-xl border border-zinc-200 p-5 space-y-4 shadow-xs">
            <h3 className="text-sm font-bold text-zinc-805 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span>Career Target & Settings</span>
            </h3>
            
            <div className="space-y-3.5">
              {/* Target Company */}
              <div>
                <label className="text-[11px] font-mono font-bold text-zinc-500 uppercase tracking-wider block mb-1">Target Company Destination</label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <select 
                    value={targetCompany} 
                    onChange={e => setTargetCompany(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-650 bg-zinc-50 text-zinc-800 font-medium"
                  >
                    <option value="Google">Google (Heavy Trees & Graphs)</option>
                    <option value="Meta">Meta (Heavy Arrays & Double Pointers)</option>
                    <option value="Netflix">Netflix (Heavy Concurrency & Architecture)</option>
                    <option value="Apple">Apple (Low-level Arrays & Sorting)</option>
                  </select>
                </div>
              </div>

              {/* Target Area */}
              <div>
                <label className="text-[11px] font-mono font-bold text-zinc-500 uppercase tracking-wider block mb-1">Focus algorithmic weakness</label>
                <select 
                  value={focusArea} 
                  onChange={e => setFocusArea(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-650 bg-zinc-50 text-zinc-800 font-medium font-sans"
                >
                  <option value="Graphs">Graphs & Connected Islands (Unresolved 15% acc)</option>
                  <option value="Dynamic Programming">Dynamic Programming (Unresolved 9% acc)</option>
                </select>
              </div>

              {/* Scope Limits */}
              <div>
                <label className="text-[11px] font-mono font-bold text-zinc-500 uppercase tracking-wider block mb-1">Complexity Threshold</label>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    type="button"
                    onClick={() => setDifficultyTier('MIXED')}
                    className={`py-1.5 px-3 rounded-lg border text-xs font-semibold transition-all ${
                      difficultyTier === 'MIXED' 
                        ? 'bg-indigo-600 border-indigo-600 text-white' 
                        : 'bg-zinc-50 border-zinc-250 text-zinc-700 hover:bg-zinc-100'
                    }`}
                  >
                    Mixed Tier
                  </button>
                  <button 
                    type="button"
                    onClick={() => setDifficultyTier('HARD')}
                    className={`py-1.5 px-3 rounded-lg border text-xs font-semibold transition-all ${
                      difficultyTier === 'HARD' 
                        ? 'bg-indigo-600 border-indigo-600 text-white' 
                        : 'bg-zinc-50 border-zinc-250 text-zinc-700 hover:bg-zinc-100'
                    }`}
                  >
                    Hard Only Elite
                  </button>
                </div>
              </div>

              {/* Action Submit */}
              <button
                type="button"
                onClick={handleGenerateRoadmap}
                disabled={isGenerating}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 px-4 rounded-lg text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5 disabled:opacity-50 active:scale-[0.99]"
              >
                {isGenerating ? (
                  <>
                    <RotateCcw className="w-3.5 h-3.5 animate-spin" />
                    <span>Analyzing Weak Topics...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-3.5 h-3.5" />
                    <span>Generate AI Pathway</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Roadmap Milestones Sequence Navigator */}
          <div className="bg-white rounded-xl border border-zinc-200 p-5 space-y-4 shadow-xs">
            <div className="flex justify-between items-center">
              <h4 className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-wider">Milestone Chronology</h4>
              <span className="text-[10px] bg-indigo-50 border border-indigo-150 text-indigo-700 font-mono px-2 py-0.5 rounded-full font-bold">
                {nodes.filter(n => n.status === 'COMPLETED').length} / {nodes.length} Done
              </span>
            </div>

            <div className="space-y-2.5 relative">
              {nodes.map((node, index) => {
                const isSelected = selectedNode?.id === node.id;
                
                return (
                  <button
                    key={node.id}
                    onClick={() => setSelectedNode(node)}
                    className={`w-full text-left p-3 rounded-xl transition-all border outline-none flex items-center gap-3.5 relative ${
                      isSelected 
                        ? 'bg-indigo-50/50 border-indigo-500 shadow-xs' 
                        : 'bg-zinc-50/30 border-zinc-150 hover:bg-zinc-50 hover:border-zinc-300'
                    }`}
                  >
                    {/* Checkbox state markers */}
                    <div className="shrink-0">
                      {node.status === 'COMPLETED' ? (
                        <div className="w-6 h-6 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-600">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </div>
                      ) : node.status === 'AVAILABLE' ? (
                        <div className="w-6 h-6 rounded-full bg-indigo-50 border border-indigo-300 flex items-center justify-center text-indigo-600">
                          <Unlock className="w-3.5 h-3.5 animate-pulse" />
                        </div>
                      ) : (
                        <div className="w-6 h-6 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-400">
                          <Lock className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>

                    {/* Step details content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-mono tracking-wider font-semibold uppercase text-zinc-400">Step {node.stepOrder}</span>
                        <span className={`text-[9px] px-1.5 py-0.2 rounded font-mono border ${
                          node.difficulty === 'EASY' 
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-150' 
                            : node.difficulty === 'MEDIUM' 
                              ? 'bg-amber-50 text-amber-700 border-amber-150' 
                              : 'bg-rose-50 text-rose-700 border-rose-150'
                        }`}>
                          {node.difficulty}
                        </span>
                      </div>
                      <h4 className={`text-xs font-bold truncate mt-1 ${isSelected ? 'text-indigo-900' : 'text-zinc-800'}`}>
                        {node.problemTitle}
                      </h4>
                    </div>

                    <div>
                      <ChevronRight className="w-4 h-4 text-zinc-300" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Milestone Specs/Solving detail View (Right Column) */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {selectedNode ? (
              <motion.div
                key={selectedNode.id}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                className="bg-white rounded-xl border border-zinc-200 p-6 space-y-6 shadow-sm"
              >
                {/* Header detail info */}
                <div className="border-b border-zinc-150 pb-4">
                  <div className="flex flex-wrap justify-between items-center gap-2 mb-1.5">
                    <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase font-bold">Dynamic Curricula Node Spec</span>
                    <span className="text-[9px] bg-indigo-50 text-indigo-700 border border-indigo-200 px-2.5 py-0.5 rounded-full font-mono font-medium">{selectedNode.category.toUpperCase()}</span>
                  </div>
                  <h2 className="text-lg font-bold text-zinc-900 flex items-center gap-2 font-sans">
                    <Milestone className="w-5 h-5 text-indigo-600 shrink-0" />
                    <span>{selectedNode.problemTitle}</span>
                  </h2>
                </div>

                {/* AI Explanation / Reasoning */}
                <div className="bg-indigo-950 text-white rounded-xl p-4 border border-zinc-950 flex items-start gap-3 shadow-inner">
                  <Sparkles className="w-5 h-5 text-indigo-300 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h5 className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-300 font-sans">AI Integration Reasoning (Path Justification)</h5>
                    <p className="text-xs text-zinc-200 leading-relaxed font-sans">{selectedNode.aiJustification}</p>
                  </div>
                </div>

                {/* Question Description */}
                <div className="space-y-2">
                  <h4 className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-wider">Problem Description</h4>
                  <div className="bg-zinc-50 p-4 rounded-xl border border-zinc-150 text-xs text-zinc-700 leading-relaxed max-h-[190px] overflow-y-auto">
                    {selectedNode.description}
                  </div>
                </div>

                {/* Starter Boilerplate Mock Code area */}
                <div className="space-y-2 font-mono text-xs">
                  <h4 className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-wide">Developer Starter Code</h4>
                  <pre className="p-4 rounded-xl bg-zinc-900 border border-zinc-950 text-zinc-300 leading-relaxed overflow-x-auto text-[11px]">
                    <code>{selectedNode.boilerplate}</code>
                  </pre>
                </div>

                {/* Control Action solving */}
                <div className="pt-2 border-t border-zinc-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs text-zinc-500 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-zinc-400" />
                    <span>Completing opens sequential roadmap branches.</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCompleteCurrentNode(selectedNode.id)}
                    disabled={selectedNode.status === 'COMPLETED' || selectedNode.status === 'LOCKED'}
                    className={`px-5 py-2 rounded-lg text-xs font-bold transition-all shadow-sm leading-none flex items-center gap-1.5 active:scale-[0.98] ${
                      selectedNode.status === 'COMPLETED'
                        ? 'bg-zinc-100 text-zinc-400 border border-zinc-200 cursor-default shadow-none'
                        : selectedNode.status === 'LOCKED'
                          ? 'bg-zinc-50 text-zinc-400 border border-zinc-200 cursor-not-allowed shadow-none'
                          : 'bg-indigo-650 hover:bg-indigo-700 text-white'
                    }`}
                  >
                    {selectedNode.status === 'COMPLETED' ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <span>Milestone Completed</span>
                      </>
                    ) : selectedNode.status === 'LOCKED' ? (
                      <>
                        <Lock className="w-4 h-4" />
                        <span>Completed Prior Milestones</span>
                      </>
                    ) : (
                      <>
                        <Unlock className="w-4 h-4" />
                        <span>Verify & Mark Completed</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Success Finished Pathway Celebration message */}
                {isCompletedSuccess && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-emerald-50 border border-emerald-250 rounded-xl flex items-center justify-center text-center text-emerald-800 text-xs font-semibold gap-2"
                  >
                    🏆 Outstanding! You solved all sequential milestones. Your core algorithmic accuracy metrics have been adjusted!
                  </motion.div>
                )}

              </motion.div>
            ) : (
              <div className="bg-zinc-50/50 p-12 text-center rounded-xl border border-zinc-200/60 text-zinc-400 flex flex-col items-center justify-center">
                <HelpCircle className="w-10 h-10 text-zinc-300 mb-3" />
                <p className="text-sm font-medium">Please generate an AI route map, or tap a milestone node step above.</p>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
