import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { 
  Award, 
  Search, 
  Flame, 
  CheckSquare, 
  TrendingUp, 
  Activity, 
  ShieldCheck, 
  UserCheck
} from 'lucide-react';

interface LeaderboardUser {
  userId: number;
  username: string;
  problemsSolved: number;
  accuracyPercentage: number;
  activeStreak: number;
  isCurrentUser?: boolean;
}

// Initial records (consistent with the specs & generated Spring DTO / Service data)
const MOCK_LEADERBOARD_USERS: LeaderboardUser[] = [
  { userId: 1, username: 'alice_coder', problemsSolved: 31, accuracyPercentage: 81.2, activeStreak: 14, isCurrentUser: true },
  { userId: 2, username: 'bob_stack', problemsSolved: 34, accuracyPercentage: 74.5, activeStreak: 8 },
  { userId: 3, username: 'charlie_rust', problemsSolved: 40, accuracyPercentage: 62.0, activeStreak: 2 },
  { userId: 4, username: 'danielle_go', problemsSolved: 28, accuracyPercentage: 90.1, activeStreak: 12 },
  { userId: 5, username: 'elena_node', problemsSolved: 25, accuracyPercentage: 85.5, activeStreak: 4 },
  { userId: 6, username: 'frank_py', problemsSolved: 21, accuracyPercentage: 68.0, activeStreak: 0 },
  { userId: 7, username: 'grace_cpp', problemsSolved: 33, accuracyPercentage: 79.4, activeStreak: 5 },
  { userId: 8, username: 'henry_java', problemsSolved: 19, accuracyPercentage: 72.1, activeStreak: 1 }
];

export default function Leaderboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'SCORE' | 'SOLVED' | 'ACCURACY' | 'STREAK'>('SCORE');

  // Calculate scores utilizing formula: (Solved * 5) + Accuracy + (Streak * 10)
  const rankedUsers = useMemo(() => {
    const list = MOCK_LEADERBOARD_USERS.map(u => {
      // Streak Bonus = streak * 10
      const streakBonus = u.activeStreak * 10.0;
      const score = (u.problemsSolved * 5.0) + u.accuracyPercentage + streakBonus;
      return {
        ...u,
        leaderboardScore: Math.round(score * 10) / 10
      };
    });

    // Sort based on chosen column priority
    if (filterType === 'SCORE') {
      list.sort((a, b) => b.leaderboardScore - a.leaderboardScore);
    } else if (filterType === 'SOLVED') {
      list.sort((a, b) => b.problemsSolved - a.problemsSolved);
    } else if (filterType === 'ACCURACY') {
      list.sort((a, b) => b.accuracyPercentage - a.accuracyPercentage);
    } else if (filterType === 'STREAK') {
      list.sort((a, b) => b.activeStreak - a.activeStreak);
    }

    return list.map((user, index) => ({
      ...user,
      computedRank: index + 1
    }));
  }, [filterType]);

  // Search filter
  const filteredUsers = useMemo(() => {
    if (!searchTerm) return rankedUsers;
    return rankedUsers.filter(u => u.username.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [rankedUsers, searchTerm]);

  // Retrieve user placement info specifically
  const currentUserDetail = useMemo(() => {
    return rankedUsers.find(u => u.isCurrentUser);
  }, [rankedUsers]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Gamified Ranking Board</h1>
          <p className="text-sm text-zinc-500">
            Compare active programmer benchmarks computed utilizing our transparent evaluation indexing.
          </p>
        </div>

        {/* Dynamic Formula Display Box */}
        <div className="bg-zinc-900 text-zinc-150 p-3 rounded-xl border border-zinc-950 font-mono text-[10px] leading-relaxed shadow-sm">
          <p className="text-zinc-400 font-bold uppercase tracking-wider mb-1">Active Indexing Algorithm</p>
          <code className="text-indigo-400 font-bold">
            Score = (Problems Solved * 5) + Accuracy% + (Streak * 10)
          </code>
        </div>
      </div>

      {/* Top 3 Podium Visual Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Rank 2 */}
        {rankedUsers[1] && (
          <div className="bg-white rounded-xl border border-zinc-200 p-5 flex flex-col items-center justify-center text-center shadow-xs order-2 md:order-1 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-zinc-300" />
            <div className="w-9 h-9 rounded-full bg-zinc-100 border-2 border-zinc-300 flex items-center justify-center text-zinc-650 font-bold font-mono text-sm shadow-inner mt-1">2</div>
            <h4 className="font-bold text-zinc-800 text-sm mt-3 flex items-center gap-1">
              {rankedUsers[1].username}
              {rankedUsers[1].isCurrentUser && <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full shrink-0" />}
            </h4>
            <p className="text-[10px] text-zinc-500 mt-0.5">{rankedUsers[1].problemsSolved} solved • {rankedUsers[1].activeStreak}d streak</p>
            <p className="text-xl font-extrabold tracking-tight text-zinc-900 mt-3">{rankedUsers[1].leaderboardScore} pts</p>
          </div>
        )}

        {/* Rank 1 Podium Hero card */}
        {rankedUsers[0] && (
          <div className="bg-gradient-to-b from-indigo-50/70 to-white rounded-xl border-2 border-indigo-400 p-6 flex flex-col items-center justify-center text-center shadow-sm order-1 md:order-2 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-amber-400 animate-pulse" />
            <div className="w-11 h-11 rounded-full bg-amber-550 border-2 border-amber-300 text-white flex items-center justify-center font-black font-mono text-base shadow-lg animate-bounce">1</div>
            <h4 className="font-extrabold text-zinc-900 text-base mt-3 flex items-center gap-1.5">
              {rankedUsers[0].username}
              {rankedUsers[0].isCurrentUser && <span className="w-2 h-2 bg-indigo-600 rounded-full shrink-0" />}
            </h4>
            <p className="text-xs text-zinc-500 mt-1 font-semibold">{rankedUsers[0].problemsSolved} Solved • accuracy {rankedUsers[0].accuracyPercentage}%</p>
            <p className="text-2xl font-black tracking-tight text-indigo-700 mt-3">{rankedUsers[0].leaderboardScore} pts</p>
          </div>
        )}

        {/* Rank 3 */}
        {rankedUsers[2] && (
          <div className="bg-white rounded-xl border border-zinc-200 p-5 flex flex-col items-center justify-center text-center shadow-xs order-3 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-amber-600/80" />
            <div className="w-9 h-9 rounded-full bg-amber-100 border-2 border-amber-650 flex items-center justify-center text-amber-900 font-bold font-mono text-sm shadow-inner mt-1">3</div>
            <h4 className="font-bold text-zinc-800 text-sm mt-3 flex items-center gap-1">
              {rankedUsers[2].username}
              {rankedUsers[2].isCurrentUser && <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full shrink-0" />}
            </h4>
            <p className="text-[10px] text-zinc-500 mt-0.5">{rankedUsers[2].problemsSolved} solved • {rankedUsers[2].activeStreak}d streak</p>
            <p className="text-xl font-extrabold tracking-tight text-zinc-900 mt-3">{rankedUsers[2].leaderboardScore} pts</p>
          </div>
        )}

      </div>

      {/* Main Filter and Competitors Listing Grid */}
      <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden flex flex-col">
        
        {/* Search & Header control */}
        <div className="px-5 py-4 border-b border-zinc-150 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search competitor..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-1.5 text-xs rounded-lg border border-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-650 text-zinc-800 bg-zinc-50 font-sans"
            />
          </div>

          {/* Grid column filters */}
          <div className="flex bg-zinc-100/80 border border-zinc-200 p-1 rounded-xl self-start md:self-auto shadow-xs">
            <button
              onClick={() => setFilterType('SCORE')}
              className={`px-3 py-1 text-[11px] font-bold rounded-lg transition-all ${
                filterType === 'SCORE' ? 'bg-white text-zinc-800 shadow-xs border border-zinc-200/60' : 'text-zinc-500 hover:text-zinc-800'
              }`}
            >
              Custom Score
            </button>
            <button
              onClick={() => setFilterType('SOLVED')}
              className={`px-3 py-1 text-[11px] font-bold rounded-lg transition-all ${
                filterType === 'SOLVED' ? 'bg-white text-zinc-800 shadow-xs border border-zinc-200/60' : 'text-zinc-500 hover:text-zinc-800'
              }`}
            >
              Problems Solved
            </button>
            <button
              onClick={() => setFilterType('ACCURACY')}
              className={`px-3 py-1 text-[11px] font-bold rounded-lg transition-all ${
                filterType === 'ACCURACY' ? 'bg-white text-zinc-800 shadow-xs border border-zinc-200/60' : 'text-zinc-500 hover:text-zinc-800'
              }`}
            >
              Accuracy%
            </button>
            <button
              onClick={() => setFilterType('STREAK')}
              className={`px-3 py-1 text-[11px] font-bold rounded-lg transition-all ${
                filterType === 'STREAK' ? 'bg-white text-zinc-800 shadow-xs border border-zinc-200/60' : 'text-zinc-500 hover:text-zinc-800'
              }`}
            >
              Streak Count
            </button>
          </div>
        </div>

        {/* Competitor list layout */}
        <div className="overflow-x-auto min-w-0">
          <table className="w-full text-left border-collapse font-sans text-xs">
            <thead>
              <tr className="bg-zinc-50 text-[10px] font-mono tracking-wider text-zinc-500 uppercase border-b border-zinc-150">
                <th className="py-3 px-5 font-semibold text-center w-14">Rank</th>
                <th className="py-3 px-4 font-semibold">Username</th>
                <th className="py-3 px-4 font-semibold text-right">Problems Solved</th>
                <th className="py-3 px-4 font-semibold text-right">Accuracy Rate</th>
                <th className="py-3 px-4 font-semibold text-center w-28">Daily Streak</th>
                <th className="py-3 px-5 font-semibold text-right w-36">Leaderboard Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-150">
              {filteredUsers.map((user) => (
                <tr 
                  key={user.userId} 
                  className={`hover:bg-zinc-50/60 transition-colors ${
                    user.isCurrentUser ? 'bg-indigo-50/30' : ''
                  }`}
                >
                  {/* Rank Cell */}
                  <td className="py-3.5 px-5 font-mono text-center font-bold text-zinc-700">
                    {user.computedRank === 1 ? (
                      <span className="text-amber-500 font-extrabold text-sm">🥇</span>
                    ) : user.computedRank === 2 ? (
                      <span className="text-zinc-400 font-bold text-sm">🥈</span>
                    ) : user.computedRank === 3 ? (
                      <span className="text-amber-700 font-bold text-sm">🥉</span>
                    ) : (
                      user.computedRank
                    )}
                  </td>

                  {/* Username Cell */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      <span className={`font-semibold hover:text-indigo-650 transition-colors ${
                        user.isCurrentUser ? 'text-indigo-950 font-bold' : 'text-zinc-850'
                      }`}>
                        {user.username}
                      </span>
                      {user.isCurrentUser && (
                        <span className="bg-indigo-50 text-indigo-700 border border-indigo-200 text-[9px] px-1.5 py-0.2 rounded font-mono font-medium flex items-center gap-0.5 shadow-xs shrink-0 select-none">
                          <UserCheck className="w-2.5 h-2.5 shrink-0" /> YOU
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Problems Solved Cell */}
                  <td className="py-3.5 px-4 text-right font-mono font-medium text-zinc-700">
                    {user.problemsSolved}
                  </td>

                  {/* Accuracy Rate Cell */}
                  <td className="py-3.5 px-4 text-right font-mono text-zinc-600">
                    {user.accuracyPercentage}%
                  </td>

                  {/* Streak Count Cell */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center justify-center gap-1.5">
                      {user.activeStreak > 0 ? (
                        <>
                          <Flame className="w-3.5 h-3.5 text-amber-550 shrink-0" />
                          <span className="font-mono font-bold text-amber-700">{user.activeStreak} Days</span>
                        </>
                      ) : (
                        <span className="font-mono text-zinc-350">-</span>
                      )}
                    </div>
                  </td>

                  {/* Calculated Score */}
                  <td className="py-3.5 px-5 text-right font-mono font-black text-indigo-950 text-xs">
                    {user.leaderboardScore} <span className="text-[10px] text-zinc-400 font-normal">pts</span>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-zinc-400 italic">No competitors match your criteria.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Current Authenticated User Stat Banner footer */}
        {currentUserDetail && (
          <div className="bg-indigo-950 text-white px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-zinc-950">
            <div className="flex items-center gap-3">
              <Activity className="w-5 h-5 text-indigo-350 shrink-0" />
              <p className="text-xs text-zinc-200 leading-snug font-sans">
                You are currently ranked <strong className="text-indigo-350">#{currentUserDetail.computedRank}</strong> out of {rankedUsers.length} concurrent programmers on this server.
              </p>
            </div>

            <div className="flex gap-4 font-mono text-[10px] text-zinc-350">
              <span className="flex items-center gap-1"><CheckSquare className="w-3 h-3 text-emerald-400 shrink-0" /> Solved: {currentUserDetail.problemsSolved}</span>
              <span className="flex items-center gap-1"><Flame className="w-3 h-3 text-amber-400 shrink-0" /> Streak: {currentUserDetail.activeStreak}d</span>
              <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-indigo-400 shrink-0" /> Score: {currentUserDetail.leaderboardScore} pts</span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
