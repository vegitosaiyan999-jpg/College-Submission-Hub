'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import {
  BookOpen, CheckCircle, AlertCircle, Mail, Lock, User,
  GraduationCap, School
} from 'lucide-react';

export default function LoginPage() {
  const { login } = useApp();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isTeacher, setIsTeacher] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailToUse = isTeacher ? 'teacher@college.edu' : email || 'student@college.edu';
    if (login(emailToUse, password)) {
      router.push('/dashboard');
    } else {
      setError('Invalid credentials. Try any password.');
    }
  };

  const features = [
    'Role-based access for student and teacher journeys',
    'Submission tracking with duplicate prevention and late detection',
    'Grading, feedback, and notification visibility from one portal',
  ];

  return (
    <div className="min-h-screen flex" style={{ background: '#0d1117' }}>
      {/* ── Top Navbar ── */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4" style={{ background: '#0d1117' }}>
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#1e2433' }}>
            <BookOpen className="h-5 w-5 text-indigo-400" />
          </div>
          <div>
            <div className="text-white font-bold text-base leading-tight">Submission Hub</div>
            <div className="text-xs leading-tight" style={{ color: '#6b7280' }}>College Assignment Portal</div>
          </div>
        </Link>
        {/* Nav Buttons */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="px-5 py-2 rounded-full text-sm font-semibold text-white transition-all duration-200"
            style={{
              background: 'linear-gradient(135deg, #6366f1, #7c3aed)',
              boxShadow: '0 0 0 3px rgba(99,102,241,0.35)',
            }}
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200"
            style={{
              background: 'transparent',
              border: '2px solid #374151',
              color: '#d1d5db',
            }}
          >
            Sign Up
          </Link>
        </div>
      </div>

      {/* ── Left Panel ── */}
      <div className="hidden lg:flex flex-col justify-center px-16 pt-24 pb-12 w-1/2" style={{ background: '#0d1117' }}>
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-10 w-fit"
          style={{ background: '#1e2433', color: '#a5b4fc', border: '1px solid #2d3748' }}
        >
          <CheckCircle className="h-4 w-4 text-indigo-400" />
          Academic workflow portal
        </div>

        {/* Headline */}
        <h1 className="text-5xl font-extrabold leading-tight mb-6" style={{ color: '#f9fafb' }}>
          Log in to your<br />
          <span style={{ color: '#f9fafb' }}>academic workspace</span>
        </h1>
        <p className="text-lg mb-10 leading-relaxed" style={{ color: '#9ca3af', maxWidth: '420px' }}>
          Access dashboards, assignments, submissions, and notifications
          with a focused student or teacher experience.
        </p>

        {/* Feature List */}
        <div className="space-y-4">
          {features.map((f, i) => (
            <div
              key={i}
              className="flex items-center gap-4 px-5 py-4 rounded-2xl"
              style={{ background: '#161b27', border: '1px solid #1f2937' }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: '#1e2d4a' }}
              >
                <CheckCircle className="h-4 w-4 text-indigo-400" />
              </div>
              <span className="text-sm" style={{ color: '#9ca3af' }}>{f}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right Panel — Card ── */}
      <div className="flex flex-col justify-center items-center w-full lg:w-1/2 pt-24 pb-12 px-6">
        <div
          className="w-full max-w-md rounded-3xl p-8"
          style={{ background: '#f3f4f6' }}
        >
          {/* Icon */}
          <div className="flex justify-center mb-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ background: '#e0e7ff' }}
            >
              <BookOpen className="h-7 w-7 text-indigo-600" />
            </div>
          </div>

          <h2 className="text-2xl font-extrabold text-center text-gray-900 mb-1">Welcome back</h2>
          <p className="text-center text-sm text-gray-500 mb-6">Choose your role and continue to Submission Hub.</p>

          {/* Role Toggle */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              type="button"
              onClick={() => setIsTeacher(false)}
              className="flex flex-col items-center justify-center py-4 rounded-2xl transition-all duration-200"
              style={{
                background: !isTeacher ? '#ffffff' : 'transparent',
                border: !isTeacher ? '2px solid #e5e7eb' : '2px solid transparent',
                boxShadow: !isTeacher ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
                color: !isTeacher ? '#1f2937' : '#9ca3af',
              }}
            >
              <GraduationCap className={`h-6 w-6 mb-1 ${!isTeacher ? 'text-indigo-600' : 'text-gray-400'}`} />
              <span className="text-sm font-semibold">Student</span>
            </button>
            <button
              type="button"
              onClick={() => setIsTeacher(true)}
              className="flex flex-col items-center justify-center py-4 rounded-2xl transition-all duration-200"
              style={{
                background: isTeacher ? '#ffffff' : 'transparent',
                border: isTeacher ? '2px solid #e5e7eb' : '2px solid transparent',
                boxShadow: isTeacher ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
                color: isTeacher ? '#1f2937' : '#9ca3af',
              }}
            >
              <School className={`h-6 w-6 mb-1 ${isTeacher ? 'text-indigo-600' : 'text-gray-400'}`} />
              <span className="text-sm font-semibold">Teacher</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder={isTeacher ? 'teacher@college.edu' : 'student@college.edu'}
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none transition-all"
                  style={{
                    background: '#ffffff',
                    border: '1.5px solid #e5e7eb',
                    color: '#1f2937',
                  }}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter any password for demo access"
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none transition-all"
                  style={{
                    background: '#ffffff',
                    border: '1.5px solid #e5e7eb',
                    color: '#1f2937',
                  }}
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-500 text-xs">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl font-bold text-white text-sm transition-all duration-200 mt-2"
              style={{
                background: 'linear-gradient(135deg, #6366f1, #7c3aed)',
                boxShadow: '0 4px 20px rgba(99,102,241,0.35)',
              }}
            >
              Login
            </button>
          </form>

          {/* Links */}
          <p className="text-center text-sm text-gray-500 mt-4">
            Don't have an account?{' '}
            <Link href="/signup" className="text-indigo-600 font-semibold hover:text-indigo-800 transition-colors">
              Sign Up
            </Link>
          </p>
          <p className="text-center mt-2">
            <Link href="/" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
              Back to Home
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
