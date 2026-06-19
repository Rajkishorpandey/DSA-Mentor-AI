import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Roadmap from './pages/Roadmap';
import MockInterview from './pages/MockInterview';
import Leaderboard from './pages/Leaderboard';
import SpecsViewer from './pages/SpecsViewer';
import ProblemList from './pages/ProblemList';
import ProblemDetail from './pages/ProblemDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Analytics from './pages/Analytics';
import AdminPanel from './pages/AdminPanel';
import { isAuthenticated } from './utils/auth';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Auth routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected app routes */}
        <Route 
          path="/" 
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="roadmap" element={<Roadmap />} />
          <Route path="interview" element={<MockInterview />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="problems" element={<ProblemList />} />
          <Route path="problems/:problemId" element={<ProblemDetail />} />
          <Route path="admin" element={<AdminPanel />} />
          <Route path="specs" element={<SpecsViewer />} />
        </Route>

        {/* Fallback pattern */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

