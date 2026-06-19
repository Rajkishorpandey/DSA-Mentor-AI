import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Filter, 
  CheckCircle, 
  Circle, 
  ArrowRight, 
  BookOpen, 
  Code2, 
  Award, 
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Layers,
  Cpu
} from 'lucide-react';
import { DSA_PROBLEMS } from '../problems_data';
import { Problem } from '../types';

export default function ProblemList() {
  // Search and filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [sortBy, setSortBy] = useState<'title' | 'difficulty'>('title');

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Local storage solved status lookup
  const [solvedProblemIds, setSolvedProblemIds] = useState<string[]>([]);

  useEffect(() => {
    const solved = localStorage.getItem('dsa_solved_list');
    if (solved) {
      try {
        setSolvedProblemIds(JSON.parse(solved));
      } catch (e) {
        setSolvedProblemIds([]);
      }
    } else {
      // Seed two-sum as default solved to make the experience feel realistic
      const initialSolved = ['two-sum'];
      localStorage.setItem('dsa_solved_list', JSON.stringify(initialSolved));
      setSolvedProblemIds(initialSolved);
    }
  }, []);

  // Synchronized dynamic question list mapping
  const problems = useMemo<Problem[]>(() => {
    const saved = localStorage.getItem('admin_dsa_problems');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length >= 100) {
          return parsed;
        }
      } catch (e) {
        // Fallback to DSA_PROBLEMS
      }
    }
    localStorage.removeItem('admin_dsa_problems');
    return DSA_PROBLEMS;
  }, []);

  // Set of all unique categories
  const categoriesList = useMemo(() => {
    const list = new Set(problems.map(p => p.category));
    return ['All', ...Array.from(list)];
  }, [problems]);

  // Filter & sort logic
  const filteredProblems = useMemo(() => {
    let result = [...problems];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Difficulty filter
    if (selectedDifficulty !== 'All') {
      result = result.filter(p => p.difficulty === selectedDifficulty);
    }

    // Solve Status filter
    if (selectedStatus !== 'All') {
      result = result.filter(p => {
        const isSolved = solvedProblemIds.includes(p.id);
        return selectedStatus === 'SOLVED' ? isSolved : !isSolved;
      });
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      } else {
        const diffWeight = { EASY: 1, MEDIUM: 2, HARD: 3 };
        return diffWeight[a.difficulty] - diffWeight[b.difficulty];
      }
    });

    return result;
  }, [searchQuery, selectedCategory, selectedDifficulty, selectedStatus, sortBy, solvedProblemIds]);

  // Reset page whenever filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, selectedDifficulty, selectedStatus, sortBy]);

  // Paginated chunk
  const paginatedProblems = useMemo(() => {
    const startIdx = (currentPage - 1) * itemsPerPage;
    return filteredProblems.slice(startIdx, startIdx + itemsPerPage);
  }, [filteredProblems, currentPage]);

  const totalPages = Math.ceil(filteredProblems.length / itemsPerPage) || 1;

  // Stats calculation
  const solvedCount = useMemo(() => {
    return problems.filter(p => solvedProblemIds.includes(p.id)).length;
  }, [problems, solvedProblemIds]);

  const totalCount = problems.length;
  const completionPercentage = totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0;

  return (
    <div className="space-y-6">
      
      {/* Title & Stats banner */}
      <div className="bg-white border border-zinc-200 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xs relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-[circle_400px_at_100%_0%] from-indigo-50/30 via-transparent to-transparent pointer-events-none" />
        
        <div className="space-y-1.5 z-10">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-indigo-650" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-indigo-705">Ecosystem Core</span>
          </div>
          <h1 className="text-2xl font-black text-zinc-950 font-sans tracking-tight">Practice Problem Hub</h1>
          <p className="text-xs text-zinc-500 max-w-lg leading-relaxed">
            Strengthen your memory. Work through highly filtered algorithm categories matched to automatic complexity diagnostics.
          </p>
        </div>

        {/* Accuracy and solve progress visualizer */}
        <div className="flex items-stretch gap-6 z-10 self-stretch md:self-auto">
          <div className="border-l-2 border-indigo-150 pl-5 flex flex-col justify-between py-1.5">
            <span className="text-[10px] font-mono uppercase font-bold text-zinc-400 block tracking-wider">Solving Accuracy</span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-2xl font-black text-indigo-900 leading-none">{solvedCount}</span>
              <span className="text-xs font-mono text-zinc-400">/ {totalCount} Solved</span>
            </div>
            {/* Small progress bar */}
            <div className="w-32 bg-zinc-100 h-1.5 rounded-full overflow-hidden mt-2">
              <div className="bg-indigo-650 h-full rounded-full transition-all duration-500" style={{ width: `${completionPercentage}%` }}></div>
            </div>
          </div>

          <div className="border-l-2 border-zinc-150 pl-5 flex flex-col justify-between py-1.5">
            <span className="text-[10px] font-mono uppercase font-bold text-zinc-400 block tracking-wider">Completion Ratio</span>
            <span className="text-2xl font-black text-zinc-800 leading-none mt-1">{completionPercentage}%</span>
            <span className="text-[10px] text-zinc-400 mt-1 block">Level progress: {completionPercentage >= 75 ? 'Expert' : 'Academic'}</span>
          </div>
        </div>
      </div>

      {/* Grid: 1. Filters & Search, 2. List component */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Filter Panel */}
        <div className="lg:col-span-3 bg-white border border-zinc-200 rounded-xl p-5 space-y-5">
          <div className="flex items-center gap-2 border-b border-zinc-100 pb-3">
            <Filter className="w-4 h-4 text-zinc-500" />
            <h3 className="text-xs font-black uppercase text-zinc-700 tracking-wider font-mono">Filter Workbench</h3>
          </div>

          {/* Search bar */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest block">Keyword Search</label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search arrays, stacks..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-8.5 pr-3 py-1.5 text-xs rounded-lg border border-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-zinc-850 bg-zinc-50/50"
              />
            </div>
          </div>

          {/* Category filter list */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest block">Category branch</label>
            <select
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
              className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2.5 py-1.5 text-xs text-zinc-700 font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all cursor-pointer"
            >
              {categoriesList.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Difficulty filter list */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest block">Difficulty Target</label>
            <div className="flex flex-col gap-1.5">
              {['All', 'EASY', 'MEDIUM', 'HARD'].map(diff => {
                const isActive = selectedDifficulty === diff;
                return (
                  <button
                    key={diff}
                    onClick={() => setSelectedDifficulty(diff)}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                      isActive 
                        ? 'bg-indigo-50/50 text-indigo-950 border-indigo-200 font-extrabold shadow-3xs'
                        : 'bg-transparent text-zinc-550 border-transparent hover:bg-zinc-50 hover:text-zinc-850'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{diff === 'All' ? 'All Difficulties' : diff}</span>
                      {diff !== 'All' && (
                        <span className={`w-2 h-2 rounded-full ${
                          diff === 'EASY' ? 'bg-emerald-505 bg-emerald-500' : diff === 'MEDIUM' ? 'bg-amber-550 bg-amber-500' : 'bg-rose-500'
                        }`}></span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Solve Status Filter */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest block">Solve State</label>
            <div className="grid grid-cols-3 bg-zinc-50 p-0.5 rounded-lg border border-zinc-200">
              {(['All', 'SOLVED', 'UNSOLVED'] as const).map(status => {
                const isActive = selectedStatus === status;
                return (
                  <button
                    key={status}
                    onClick={() => setSelectedStatus(status)}
                    className={`text-center py-1 text-[10px] font-bold rounded-md transition-all ${
                      isActive 
                        ? 'bg-white text-zinc-900 border border-zinc-200/50 font-extrabold shadow-3xs'
                        : 'text-zinc-500 hover:text-zinc-800'
                    }`}
                  >
                    {status === 'All' ? 'All' : status === 'SOLVED' ? 'Solved' : 'Open'}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sort By */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest block">Sort Priority</label>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as 'title' | 'difficulty')}
              className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-2.5 py-1.5 text-xs text-zinc-700 font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all cursor-pointer"
            >
              <option value="title">A-Z Name Sort</option>
              <option value="difficulty">Difficulty Sort</option>
            </select>
          </div>
        </div>

        {/* Right Column: Problems Grid/List */}
        <div id="problems-board" className="lg:col-span-9 space-y-4">
          
          <div className="flex justify-between items-center bg-white px-5 py-3.5 border border-zinc-200 rounded-xl text-xs font-mono">
            <span className="text-zinc-500">Showing <strong className="text-zinc-800">{filteredProblems.length}</strong> matching challenges</span>
            <span className="text-zinc-400">Page {currentPage} of {totalPages}</span>
          </div>

          {/* Render individual items */}
          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {paginatedProblems.map((problem, idx) => {
                const isSolved = solvedProblemIds.includes(problem.id);
                const colors = {
                  EASY: { bg: 'bg-emerald-50 border-emerald-150', text: 'text-emerald-700', badge: 'bg-emerald-500' },
                  MEDIUM: { bg: 'bg-amber-50 border-amber-150', text: 'text-amber-700', badge: 'bg-amber-500' },
                  HARD: { bg: 'bg-rose-50 border-rose-150', text: 'text-rose-700', badge: 'bg-rose-500' }
                }[problem.difficulty];

                return (
                  <motion.div
                    key={problem.id}
                    layoutId={problem.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className={`bg-white border rounded-xl p-5 hover:border-zinc-300 transition-all shadow-3xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-zinc-200`}
                  >
                    
                    {/* Concept & Metadata info group */}
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`text-[10px] font-mono uppercase font-bold text-white px-1.5 py-0.5 rounded ${colors.badge}`}>
                          {problem.difficulty}
                        </span>
                        
                        <span className="text-[10px] bg-zinc-50 border border-zinc-200 font-mono font-bold text-zinc-550 px-2 py-0.5 rounded-full uppercase">
                          {problem.category}
                        </span>

                        {isSolved && (
                          <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-150 px-2 py-0.5 rounded-full font-mono font-extrabold flex items-center gap-0.5">
                            <CheckCircle className="w-3 h-3 text-emerald-600 fill-emerald-50" />
                            <span>SOLVED</span>
                          </span>
                        )}
                      </div>

                      <h3 className="text-md font-bold text-zinc-900 group-hover:text-indigo-650 transition-colors flex items-center gap-1.5">
                        <span className="font-sans font-black tracking-tight">{problem.title}</span>
                      </h3>

                      <p className="text-xs text-zinc-400 line-clamp-1 max-w-[550px] font-medium leading-relaxed">
                        {problem.description.replace(/[\`\*]/g, '')}
                      </p>
                    </div>

                    {/* Complexity benchmarks metadata */}
                    <div className="flex items-center gap-4 align-middle shrink-0 self-stretch md:self-auto justify-between border-t border-zinc-100 pt-3 md:pt-0 md:border-0">
                      <div className="grid grid-cols-2 gap-x-3.5 gap-y-0.5 font-mono text-[10px] text-zinc-400">
                        <span className="text-zinc-400">Time target:</span>
                        <strong className="text-zinc-650 font-bold">{problem.timeComplexity}</strong>
                        <span className="text-zinc-400">Space target:</span>
                        <strong className="text-zinc-650 font-bold">{problem.spaceComplexity}</strong>
                      </div>

                      <Link
                        to={`/problems/${problem.id}`}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg border transition-all ${
                          isSolved 
                            ? 'bg-zinc-50 text-zinc-700 hover:bg-zinc-100 border-zinc-200' 
                            : 'bg-indigo-600 text-white hover:bg-indigo-700 border-indigo-600 font-extrabold shadow-3xs'
                        }`}
                      >
                        <span>{isSolved ? 'Review' : 'Resolve'}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </Link>
                    </div>

                  </motion.div>
                );
              })}

              {filteredProblems.length === 0 && (
                <div className="bg-white border border-dashed border-zinc-200 rounded-xl py-12 px-6 flex flex-col items-center justify-center text-center space-y-2">
                  <Cpu className="w-10 h-10 text-zinc-300 animate-spin" style={{ animationDuration: '6s' }} />
                  <p className="text-xs font-mono font-bold text-zinc-500 uppercase">Filtered Index Empty</p>
                  <p className="text-[11px] text-zinc-400 max-w-[340px] leading-relaxed">
                    Adjust search query, solve state, or category limits inside the filter workbench sidebar to locate matches.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                      setSelectedDifficulty('All');
                      setSelectedStatus('All');
                    }}
                    className="mt-3.5 px-3 py-1.5 bg-zinc-100 hover:bg-zinc-250 hover:bg-zinc-200 text-zinc-700 text-xs font-extrabold rounded-lg font-mono tracking-wider transition-all"
                  >
                    Reset Active Filters
                  </button>
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Pagination controls footer */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between border border-zinc-200 bg-white rounded-xl p-3 shadow-3xs">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1.5 border border-zinc-205 border-zinc-200 rounded-lg text-xs font-bold text-zinc-600 hover:bg-zinc-50 disabled:opacity-40 transition-all flex items-center gap-1"
                id="pagination-prev-btn"
              >
                <ChevronLeft className="w-4 h-4 shrink-0" />
                <span>Previous</span>
              </button>

              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => {
                  const isCurrent = page === currentPage;
                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-7.5 h-7.5 text-xs rounded-lg font-mono font-bold border transition-all ${
                        isCurrent 
                          ? 'bg-indigo-650 text-white font-black border-indigo-650 shadow-3xs' 
                          : 'bg-transparent text-zinc-500 border-transparent hover:border-zinc-200 hover:bg-zinc-50'
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1.5 border border-zinc-205 border-zinc-200 rounded-lg text-xs font-bold text-zinc-600 hover:bg-zinc-50 disabled:opacity-40 transition-all flex items-center gap-1"
                id="pagination-next-btn"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
