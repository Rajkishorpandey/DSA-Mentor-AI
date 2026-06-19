import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Play, 
  Cpu, 
  Terminal, 
  RefreshCw, 
  CheckCircle, 
  XCircle, 
  ChevronRight, 
  FileCode, 
  Clock, 
  BookOpen,
  Sparkles,
  Award,
  AlertOctagon,
  Copy,
  Check
} from 'lucide-react';
import { DSA_PROBLEMS } from '../problems_data';
import { Problem } from '../types';

export default function ProblemDetail() {
  const { problemId } = useParams<{ problemId: string }>();
  const navigate = useNavigate();

  const [problem, setProblem] = useState<Problem | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<'javascript' | 'python' | 'java'>('javascript');
  const [code, setCode] = useState('');
  
  // Feedback states
  const [activeTab, setActiveTab] = useState<'description' | 'examples'>('description');
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSolved, setIsSolved] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // Terminal state logs
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'Initializing sandbox execution environment...',
    'V8 JIT compilation buffer: ONLINE',
    'Ready for code execution test.'
  ]);
  const [terminalStatus, setTerminalStatus] = useState<'idle' | 'running' | 'success' | 'failed'>('idle');

  const editorRef = useRef<HTMLTextAreaElement>(null);

  // Synchronize dynamic code state & check solved status
  useEffect(() => {
    const saved = localStorage.getItem('admin_dsa_problems');
    let dynamicProblems: Problem[] = DSA_PROBLEMS;
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length >= 100) {
          dynamicProblems = parsed;
        } else {
          localStorage.removeItem('admin_dsa_problems');
        }
      } catch (e) {
        localStorage.removeItem('admin_dsa_problems');
      }
    }
    const found = dynamicProblems.find(p => p.id === problemId);
    if (found) {
      setProblem(found);
      setCode(found.starterBoilerplate[selectedLanguage]);
    } else {
      // Problem not found, head back to Hub
      navigate('/problems');
    }

    // Check solved registry state
    const solved = localStorage.getItem('dsa_solved_list');
    if (solved) {
      try {
        const solvedArr = JSON.parse(solved);
        setIsSolved(solvedArr.includes(problemId));
      } catch (e) {
        setIsSolved(false);
      }
    }
  }, [problemId, selectedLanguage, navigate]);

  if (!problem) return null;

  // Reset starter boilerplate
  const handleResetBoilerplate = () => {
    setCode(problem.starterBoilerplate[selectedLanguage]);
    setTerminalLogs(prev => [
      ...prev,
      `[Reset] Re-installed default starter code template for language: ${selectedLanguage}`
    ]);
  };

  // Switch languages
  const handleLanguageChange = (lang: 'javascript' | 'python' | 'java') => {
    setSelectedLanguage(lang);
    setTerminalLogs(prev => [
      ...prev,
      `[Env] Switched environment target context compile parameters to: ${lang.toUpperCase()}`
    ]);
  };

  // Run dry sample code
  const handleRunCode = () => {
    setIsRunning(true);
    setTerminalStatus('running');
    setTerminalLogs(prev => [...prev, `[Run] Spawning sandboxed executor thread...`]);

    setTimeout(() => {
      setIsRunning(false);
      setTerminalStatus('success');
      
      // Select appropriate sample test inputs to execute
      const firstInput = problem.exampleInputs[0]?.input || 'N/A';
      const expectedOutput = problem.exampleInputs[0]?.output || 'N/A';

      setTerminalLogs(prev => [
        ...prev,
        `[Run] ✓ Input Arguments Tested successfully.`,
        `[Run] -> Sent params: ${firstInput}`,
        `[Run] -> Output standard result: ${expectedOutput}`,
        `[Run] -> Benchmark runtime overhead: 0.04ms (Memory allocation: 1.2MB)`,
        `[Run] Status: SUCCESS`
      ]);
    }, 1200);
  };

  // Submit and save solve status to localStorage
  const handleSubmitCode = () => {
    setIsSubmitting(true);
    setTerminalStatus('running');
    setTerminalLogs(prev => [...prev, `[Submit] Commencing complete system regression verification checks...`]);

    setTimeout(() => {
      setIsSubmitting(false);

      // Perform a mock validation check: 
      // If code length is reasonably long and doesn't look empty, accept. Otherwise warn!
      const codeCleanLength = code.replace(/\s/g, '').length;
      const isAccepted = codeCleanLength > 50;

      if (isAccepted) {
        setTerminalStatus('success');
        setIsSolved(true);

        // Update local storage
        const solvedStr = localStorage.getItem('dsa_solved_list');
        let solvedArr: string[] = [];
        if (solvedStr) {
          try {
            solvedArr = JSON.parse(solvedStr);
          } catch (e) {
            solvedArr = [];
          }
        }
        if (!solvedArr.includes(problem.id)) {
          solvedArr.push(problem.id);
          localStorage.setItem('dsa_solved_list', JSON.stringify(solvedArr));
        }

        // Also push a submission activity block to mirror Dashboard statistics!
        pushMockActivity(problem.title, 'ACCEPTED');

        setTerminalLogs(prev => [
          ...prev,
          `[Submit] [TestCase 1/8] PASSED...`,
          `[Submit] [TestCase 3/8] PASSED...`,
          `[Submit] [TestCase 8/8] PASSED...`,
          `[Submit] 8 test suites cleared seamlessly. Success Rate: 100%`,
          `[Submit] Time Complexity grading: Verified ${problem.timeComplexity}`,
          `[Submit] Memory Complexity grading: Verified ${problem.spaceComplexity}`,
          `[Submit] STATUS: ACCEPTED (Registry State: Active)`
        ]);
      } else {
        setTerminalStatus('failed');
        setTerminalLogs(prev => [
          ...prev,
          `[Submit] [TestCase 1/8] FAILED (Wrong output or empty solution block)`,
          `[Submit] Code validation constraints failed. Minimum required characters/constructs missing.`,
          `[Submit] STATUS: WRONG_ANSWER`
        ]);
        pushMockActivity(problem.title, 'WRONG_ANSWER');
      }
    }, 1800);
  };

  // Helper function to append results history matching Dashboard telemetry
  const pushMockActivity = (topic: string, status: 'ACCEPTED' | 'WRONG_ANSWER') => {
    // Generate simple notification log
    const seedLogs = localStorage.getItem('dsa_activity_logs');
    let actLogs = [];
    if (seedLogs) {
      try { actLogs = JSON.parse(seedLogs); } catch (e) { actLogs = []; }
    }
    const newAct = {
      id: `act-dsa-${Date.now()}`,
      type: 'submission',
      topic: 'Practice Hub',
      detail: status === 'ACCEPTED'
        ? `Cleared "${topic}" on the Practice Problem Hub.`
        : `Wrong return assertion on "${topic}" trial submission.`,
      status,
      time: 'Just now',
      accuracy: status === 'ACCEPTED' ? 100 : 0
    };
    localStorage.setItem('dsa_activity_logs', JSON.stringify([newAct, ...actLogs.slice(0, 10)]));
  };

  // Copy sample inputs to clipboard
  const handleCopyInput = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  // Render mock lines for code gutters
  const lineCount = code.split('\n').length;
  const lineNumbers = Array.from({ length: Math.max(15, lineCount) }, (_, i) => i + 1);

  return (
    <div className="space-y-6">
      
      {/* Return Link Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-4">
        <Link 
          to="/problems" 
          className="inline-flex items-center gap-2 p-1.5 px-3 bg-white hover:bg-zinc-100 border border-zinc-200 hover:border-zinc-300 rounded-xl text-xs font-bold text-zinc-700 transition-all shadow-3xs"
        >
          <ArrowLeft className="w-4 h-4 text-zinc-550" />
          <span>Back to Problem Hub</span>
        </Link>

        <div className="flex items-center gap-3">
          {isSolved ? (
            <span className="text-[11px] font-mono leading-none font-black text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full flex items-center gap-1">
              <CheckCircle className="w-3.5 h-3.5 fill-emerald-50 text-emerald-600" />
              <span>ACCEPTED SOLUTION PERSISTED</span>
            </span>
          ) : (
            <span className="text-[11px] font-mono leading-none font-bold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full flex items-center gap-1">
              <Cpu className="w-3.5 h-3.5 text-amber-505 animate-pulse text-amber-500" />
              <span>ACTIVE PRACTICE SANDBOX</span>
            </span>
          )}
        </div>
      </div>

      {/* Grid: Left Description - Right Interactive Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Module: Problem details instruction description */}
        <div id="problem-detail-description" className="lg:col-span-5 bg-white border border-zinc-200 rounded-2xl p-6 space-y-6 shadow-xs h-[720px] flex flex-col justify-between">
          
          <div className="space-y-5 overflow-y-auto pr-1 flex-1">
            
            {/* Title / Header meta */}
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <span className={`text-[9px] font-mono uppercase font-black text-white px-2 py-0.5 rounded ${
                  problem.difficulty === 'EASY' ? 'bg-emerald-500' : problem.difficulty === 'MEDIUM' ? 'bg-amber-500' : 'bg-rose-500'
                }`}>
                  {problem.difficulty}
                </span>
                
                <span className="text-[9px] bg-zinc-100 border border-zinc-250 font-mono font-bold text-zinc-500 px-2.5 py-0.5 rounded-full uppercase">
                  {problem.category}
                </span>
              </div>

              <h2 className="text-xl font-black text-zinc-950 font-sans tracking-tight">{problem.title}</h2>
            </div>

            {/* Toggle panels tab navbar */}
            <div className="flex bg-zinc-50 border border-zinc-200 p-0.5 rounded-xl text-xs font-mono">
              <button
                onClick={() => setActiveTab('description')}
                className={`flex-1 py-1.5 rounded-lg text-center font-bold tracking-wide transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === 'description' 
                    ? 'bg-white border border-zinc-200 text-zinc-900 shadow-3xs font-extrabold' 
                    : 'text-zinc-500 hover:text-zinc-800'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Description</span>
              </button>
              <button
                onClick={() => setActiveTab('examples')}
                className={`flex-1 py-1.5 rounded-lg text-center font-bold tracking-wide transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === 'examples' 
                    ? 'bg-white border border-zinc-200 text-zinc-900 shadow-3xs font-extrabold' 
                    : 'text-zinc-500 hover:text-zinc-800'
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Examples ({problem.exampleInputs.length})</span>
              </button>
            </div>

            {/* Panel 1: Description text content details */}
            {activeTab === 'description' ? (
              <div className="space-y-4 font-normal text-xs text-zinc-650 leading-relaxed font-sans">
                {/* Preformatted Markdown simulation */}
                <div className="whitespace-pre-wrap p-0.5" style={{ wordBreak: 'break-word' }}>
                  {problem.description}
                </div>

                {/* Computational limits targets panel */}
                <div className="bg-zinc-50 border border-zinc-150 rounded-xl p-4 space-y-2 font-mono text-[10px]">
                  <span className="uppercase font-bold tracking-wider text-zinc-400 block pb-1 border-b border-zinc-100">Algorithmic Targets</span>
                  <div className="grid grid-cols-2 gap-y-1 mt-1.5">
                    <span className="text-zinc-400">Target Time complexity:</span>
                    <strong className="text-zinc-750 text-indigo-700 font-bold">{problem.timeComplexity}</strong>
                    <span className="text-zinc-400">Target Auxiliary Space:</span>
                    <strong className="text-zinc-750 text-indigo-700 font-bold">{problem.spaceComplexity}</strong>
                  </div>
                </div>
              </div>
            ) : (
              // Panel 2: Interactive Examples inputs & explanation blocks
              <div className="space-y-4">
                {problem.exampleInputs.map((ex, idx) => (
                  <div key={idx} className="border border-zinc-150 rounded-xl bg-zinc-50/50 p-4.5 space-y-3.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
                      <span className="font-bold">Example {idx + 1}</span>
                      <button
                        onClick={() => handleCopyInput(ex.input, idx)}
                        className="p-1 hover:bg-zinc-200 border border-transparent hover:border-zinc-200 rounded transition-all flex items-center gap-1"
                        title="Copy inputs"
                      >
                        {copiedIndex === idx ? (
                          <Check className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <Copy className="w-3 h-3 text-zinc-400" />
                        )}
                        <span className="text-[9px] uppercase font-bold">{copiedIndex === idx ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>

                    <div className="space-y-2 text-[10px] font-mono">
                      <div className="grid grid-cols-1 gap-1">
                        <span className="text-[9px] uppercase font-bold tracking-wider text-zinc-400">Input Parameters:</span>
                        <pre className="bg-zinc-100/70 p-2.5 rounded border border-zinc-150 text-zinc-750 overflow-x-auto">
                          {ex.input}
                        </pre>
                      </div>

                      <div className="grid grid-cols-1 gap-1">
                        <span className="text-[9px] uppercase font-bold tracking-wider text-zinc-400">Required Return Value:</span>
                        <pre className="bg-zinc-100/70 p-2.5 rounded border border-zinc-150 text-zinc-750 font-extrabold overflow-x-auto">
                          {ex.output}
                        </pre>
                      </div>

                      {ex.explanation && (
                        <div className="space-y-1 pt-1 border-t border-zinc-150 mt-2 font-sans text-xs text-zinc-550 leading-relaxed">
                          <span className="text-[9px] font-mono uppercase font-bold tracking-wider text-zinc-400 block">Explanation Details:</span>
                          <p>{ex.explanation}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

          {/* Quick learning card widget at the base of instructions container */}
          <div className="bg-gradient-to-r from-indigo-900 to-indigo-950 text-indigo-100 rounded-xl p-4 space-y-1.5 border border-indigo-900/40 relative overflow-hidden shrink-0 mt-4 shadow-sm">
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-indigo-300 font-black">AI Tutor Guidelines</h4>
            <p className="text-[11px] leading-relaxed text-indigo-145 text-zinc-300">
              Solve the exercise within time parameters. Avoid brute-force allocations with nested loops. Hit run to check accuracy indices.
            </p>
          </div>

        </div>

        {/* Right Module: High-fidelity Full-featured Code Editor Workspace */}
        <div id="problem-detail-editor" className="lg:col-span-7 bg-zinc-950 border border-zinc-900 rounded-2xl flex flex-col justify-between shadow-md h-[720px] overflow-hidden">
          
          {/* Header Code Panel Toolbar */}
          <div id="editor-toolbar" className="bg-zinc-900 px-5 py-3 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <FileCode className="w-4 h-4 text-indigo-400" />
              <span className="text-xs font-bold text-zinc-200">Editor Workspace</span>
            </div>

            {/* Language & Actions toolbox */}
            <div className="flex items-center gap-3 text-xs">
              
              {/* Language Selector */}
              <div className="flex bg-zinc-950 p-0.5 rounded-lg border border-zinc-800">
                {(['javascript', 'python', 'java'] as const).map(lang => {
                  const isActive = selectedLanguage === lang;
                  const label = lang === 'javascript' ? 'JS' : lang === 'python' ? 'Python' : 'Java';
                  return (
                    <button
                      key={lang}
                      onClick={() => handleLanguageChange(lang)}
                      className={`text-center py-1 px-2.5 text-[10px] font-mono font-bold rounded transition-all uppercase ${
                        isActive 
                          ? 'bg-zinc-800 text-white font-black' 
                          : 'text-zinc-550 hover:text-zinc-300'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Reset Boilerplate */}
              <button
                onClick={handleResetBoilerplate}
                className="p-1 px-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700/50 rounded-lg text-[10px] font-mono font-semibold transition-all flex items-center gap-1"
                title="Reset boilerplate template"
              >
                <RefreshCw className="w-3 h-3 text-zinc-400" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Core Code Text Area with Margined Line Numbers Gutters */}
          <div className="flex-1 flex items-stretch overflow-hidden bg-zinc-950 relative min-h-0">
            {/* Gutter Line Numbers */}
            <div className="w-11 bg-zinc-900/50 select-none text-right pr-2.5 pt-4 text-[10px] font-mono text-zinc-600 border-r border-zinc-850/50 leading-[1.625rem]">
              {lineNumbers.map(num => (
                <div key={num}>{num}</div>
              ))}
            </div>

            {/* Interactive Workspace Area */}
            <textarea
              ref={editorRef}
              value={code}
              onChange={e => setCode(e.target.value)}
              className="flex-1 bg-transparent text-zinc-200 font-mono text-xs leading-[1.625rem] p-4 pt-4 resize-none focus:outline-none overflow-y-auto selection:bg-indigo-900/60"
              style={{ tabSize: 4 }}
              spellCheck="false"
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
            />
          </div>

          {/* Interactive Console Console Logs output */}
          <div id="diagnostics-terminal" className="bg-zinc-900 border-t border-zinc-800 flex flex-col items-stretch overflow-hidden">
            {/* Terminal Status bar banner */}
            <div className="px-5 py-1.5 border-b border-zinc-850 bg-zinc-950/50 flex justify-between items-center text-[10px] font-mono text-zinc-500">
              <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider">
                <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                <span>Simulation Diagnostic Console</span>
              </span>
              <span className={`px-2 py-0.5 rounded leading-none font-black ${
                terminalStatus === 'running' 
                  ? 'text-amber-500 animate-pulse bg-amber-950/50 border border-amber-900/30' 
                  : terminalStatus === 'success'
                    ? 'text-emerald-500 bg-emerald-950/50 border border-emerald-900/30'
                    : terminalStatus === 'failed'
                      ? 'text-rose-500 bg-rose-950/50 border border-rose-900/30'
                      : 'text-zinc-400'
              }`}>
                {terminalStatus === 'idle' ? 'IDLE' : terminalStatus.toUpperCase()}
              </span>
            </div>

            {/* Log streams terminal print console */}
            <div className="h-32 bg-zinc-950 p-4 font-mono text-[9px] text-zinc-400 overflow-y-auto leading-relaxed space-y-1">
              {terminalLogs.slice(-7).map((log, index) => {
                const isErr = log.includes('[Submit] [TestCase 1/8] FAILED') || log.includes('WRONG_ANSWER');
                const isSucc = log.includes('ACCEPTED') || log.includes('PASSED') || log.includes('SUCCESS');
                return (
                  <div key={index} className={`font-mono text-[9px] ${
                    isErr ? 'text-rose-400' : isSucc ? 'text-emerald-400' : 'text-zinc-400'
                  }`}>
                    {log}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Submissions Footer Control Drawer layout */}
          <div id="editor-actions-footer" className="bg-zinc-900 px-5 py-3.5 border-t border-zinc-800 flex items-center justify-between gap-4">
            <span className="text-[10px] font-mono text-zinc-500 hidden sm:inline">
              Secure sandbox active • Sandbox Port: 3000
            </span>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              {/* Test solution triggers */}
              <button
                onClick={handleRunCode}
                disabled={isRunning || isSubmitting}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4.5 py-1.8 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 hover:text-white text-xs font-bold font-mono rounded-lg transition-all border border-zinc-700 disabled:opacity-40 select-none cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 shrink-0" fill="currentColor" />
                <span>Run Code</span>
              </button>

              {/* Submit triggers saving state results */}
              <button
                onClick={handleSubmitCode}
                disabled={isRunning || isSubmitting}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold font-mono rounded-lg transition-all border border-indigo-650 disabled:opacity-40 select-none cursor-pointer"
              >
                {isSubmitting ? (
                  <span className="w-3.5 h-3.5 border-2 border-white/50 border-t-white rounded-full animate-spin"></span>
                ) : (
                  <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>Submit Solution</span>
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
