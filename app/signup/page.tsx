'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp, MOCK_DEPARTMENTS, MOCK_SEMESTERS, UserRole } from '@/context/AppContext';
import {
  BookOpen, CheckCircle, AlertCircle, Mail, Lock, User,
  GraduationCap, School
} from 'lucide-react';

export default function SignupPage() {
  const { signup } = useApp();
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('student');
  const [department, setDepartment] = useState(MOCK_DEPARTMENTS[0]);
  const [semester, setSemester] = useState(3);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (signup(name, email, password, role, department, semester)) {
      router.push('/dashboard');
    } else {
      setError('Please fill all required fields');
    }
  };

  const features = [
    'Role-based access for student and teacher journeys',
    'Submission tracking with duplicate prevention and late detection',
    'Grading, feedback, and notification visibility from one portal',
  ];

  const inputStyle = {
    background: '#ffffff',
    border: '1.5px solid #e5e7eb',
    color: '#1f2937',
  };

  return (
    <div className="min-h-screen flex" style={{ background: '#0d1117' }}>
      {/* ── Top Navbar ── */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4" style={{ background: '#0d1117' }}>
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#1e2433' }}>
            <BookOpen className="h-5 w-5 text-indigo-400" />
          </div>
          <div>
            <div className="text-white font-bold text-base leading-tight">Submission Hub</div>
            <div className="text-xs leading-tight" style={{ color: '#6b7280' }}>College Assignment Portal</div>
          </div>
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200"
            style={{
              background: 'transparent',
              border: '2px solid #374151',
              color: '#d1d5db',
            }}
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="px-5 py-2 rounded-full text-sm font-semibold text-white transition-all duration-200"
            style={{
              background: 'linear-gradient(135deg, #6366f1, #7c3aed)',
              boxShadow: '0 0 0 3px rgba(99,102,241,0.35)',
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
          Create your<br />
          Submission Hub<br />
          <span style={{ color: '#f9fafb' }}>account</span>
        </h1>
        <p className="text-lg mb-10 leading-relaxed" style={{ color: '#9ca3af', maxWidth: '420px' }}>
          Start with a student or teacher profile and move into assignment
          delivery, submissions, grading, and notifications.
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
      <div className="flex flex-col justify-center items-center w-full lg:w-1/2 pt-24 pb-12 px-6 overflow-y-auto">
        <div
          className="w-full max-w-md rounded-3xl p-8 mt-12 mb-12"
          style={{ background: '#f3f4f6' }}
        >
          {/* Icon */}
          <div className="flex justify-center mb-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ background: '#e0e7ff' }}
            >
              <User className="h-7 w-7 text-indigo-600" />
            </div>
          </div>

          <h2 className="text-2xl font-extrabold text-center text-gray-900 mb-1">Sign up</h2>
          <p className="text-center text-sm text-gray-500 mb-5">Create a role-based academic account in seconds.</p>

          {/* Role Toggle */}
          <div className="grid grid-cols-2 gap-3 mb-5">
            <button
              type="button"
              onClick={() => setRole('student')}
              className="flex flex-col items-center justify-center py-4 rounded-2xl transition-all duration-200"
              style={{
                background: role === 'student' ? '#ffffff' : 'transparent',
                border: role === 'student' ? '2px solid #e5e7eb' : '2px solid transparent',
                boxShadow: role === 'student' ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
                color: role === 'student' ? '#1f2937' : '#9ca3af',
              }}
            >
              <GraduationCap className={`h-6 w-6 mb-1 ${role === 'student' ? 'text-indigo-600' : 'text-gray-400'}`} />
              <span className="text-sm font-semibold">Student</span>
            </button>
            <button
              type="button"
              onClick={() => setRole('teacher')}
              className="flex flex-col items-center justify-center py-4 rounded-2xl transition-all duration-200"
              style={{
                background: role === 'teacher' ? '#ffffff' : 'transparent',
                border: role === 'teacher' ? '2px solid #e5e7eb' : '2px solid transparent',
                boxShadow: role === 'teacher' ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
                color: role === 'teacher' ? '#1f2937' : '#9ca3af',
              }}
            >
              <School className={`h-6 w-6 mb-1 ${role === 'teacher' ? 'text-indigo-600' : 'text-gray-400'}`} />
              <span className="text-sm font-semibold">Teacher</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                style={inputStyle}
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@college.edu"
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                style={inputStyle}
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Create a password"
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                style={inputStyle}
              />
            </div>

            {/* Department */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Department</label>
              <select
                value={department}
                onChange={e => setDepartment(e.target.value)}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all appearance-none cursor-pointer"
                style={{ ...inputStyle, backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%236b7280\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'/%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '16px', paddingRight: '40px' }}
              >
                {MOCK_DEPARTMENTS.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            {/* Semester — students only */}
            {role === 'student' && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Semester</label>
                <select
                  value={semester}
                  onChange={e => setSemester(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all appearance-none cursor-pointer"
                  style={{ ...inputStyle, backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%236b7280\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'/%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '16px', paddingRight: '40px' }}
                >
                  {MOCK_SEMESTERS.map(s => (
                    <option key={s} value={s}>Semester {s}</option>
                  ))}
                </select>
              </div>
            )}

            {error && (
              <div className="flex items-center gap-2 text-red-500 text-xs">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Create Account Button */}
            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl font-bold text-white text-sm transition-all duration-200 mt-1"
              style={{
                background: 'linear-gradient(135deg, #6366f1, #7c3aed)',
                boxShadow: '0 4px 20px rgba(99,102,241,0.35)',
              }}
            >
              Create Account
            </button>
          </form>

          {/* Links */}
          <p className="text-center text-sm text-gray-500 mt-4">
            Already have an account?{' '}
            <Link href="/login" className="text-indigo-600 font-semibold hover:text-indigo-800 transition-colors">
              Login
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
