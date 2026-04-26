'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp, MOCK_SUBJECTS, MOCK_SEMESTERS } from '@/context/AppContext';
import {
  BookOpen, Plus, FileText, Clock, TrendingUp, BarChart as BarChartIcon,
  ChevronRight, Eye, CheckSquare, Bell, User, LogOut, Menu, Calendar, School, GraduationCap
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function TeacherDashboard() {
  const { user, assignments, submissions, notifications, logout } = useApp();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const teacherAssignments = assignments.filter(a => a.createdBy === user?.id);
  const allSubmissions = submissions.filter(s => 
    teacherAssignments.some(a => a.id === s.assignmentId)
  );
  const pendingGrading = allSubmissions.filter(s => !s.isGraded);
  const gradedSubmissions = allSubmissions.filter(s => s.isGraded);
  
  const avgMarks = gradedSubmissions.length > 0
    ? Math.round(gradedSubmissions.reduce((sum, s) => sum + (s.grade || 0), 0) / gradedSubmissions.length)
    : 0;

  const subjectPerformance = MOCK_SUBJECTS[user?.department || 'Computer Science'].map(subject => ({
    name: subject.substring(0, 12),
    submissions: allSubmissions.filter(s => 
      teacherAssignments.find(a => a.id === s.assignmentId)?.subject === subject
    ).length,
    avg: gradedSubmissions.filter(s => 
      teacherAssignments.find(a => a.id === s.assignmentId)?.subject === subject
    ).length > 0 
      ? Math.round(gradedSubmissions.filter(s => 
          teacherAssignments.find(a => a.id === s.assignmentId)?.subject === subject
        ).reduce((sum, s) => sum + (s.grade || 0), 0) / 
        gradedSubmissions.filter(s => 
          teacherAssignments.find(a => a.id === s.assignmentId)?.subject === subject
        ).length)
      : 0,
  }));

  const recentNotifications = notifications
    .filter(n => n.userId === user?.id)
    .slice(0, 5);

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: School },
    { href: '/assignments', label: 'Assignments', icon: BookOpen },
    { href: '/submissions', label: 'Submissions', icon: CheckSquare },
    { href: '/create-assignment', label: 'Create', icon: Plus },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-[#0f172a] transform ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 ease-in-out`}>
        <div className="flex items-center gap-3 px-6 py-6 border-b border-slate-800">
           <div className="bg-indigo-600 p-2 rounded-lg"><BookOpen className="h-5 w-5 text-white" /></div>
           <span className="text-white font-bold text-lg tracking-tight">Hub Portal</span>
        </div>
        <nav className="p-4 space-y-1">
          {navItems.map(item => (
            <Link key={item.href} href={item.href} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-all">
              <item.icon size={18} /> {item.label}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-0 w-full p-4 border-t border-slate-800">
           <button onClick={() => { logout(); router.push('/login'); }} className="flex items-center gap-3 text-slate-400 hover:text-red-400 w-full px-3 py-2 transition-colors">
              <LogOut size={18} /> Logout
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 bg-white border-b px-6 py-3.5 flex items-center justify-between">
            <button className="lg:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}><Menu size={20} /></button>
            <div className="flex flex-col">
                <h2 className="font-bold text-gray-900">Prof. {user?.name}</h2>
                <p className="text-xs text-slate-500">{user?.department} Department</p>
            </div>
            <div className="flex items-center gap-4">
                <Link href="/create-assignment" className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2">
                    <Plus size={16} /> <span className="hidden sm:inline">New Assignment</span>
                </Link>
            </div>
        </header>

        <main className="p-6 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Total Assignments', value: teacherAssignments.length, icon: BookOpen, color: 'blue' },
              { label: 'Total Submissions', value: allSubmissions.length, icon: FileText, color: 'green' },
              { label: 'Pending Grading', value: pendingGrading.length, icon: Clock, color: 'amber' },
              { label: 'Average Marks', value: avgMarks, icon: TrendingUp, color: 'purple' },
            ].map((stat, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-500 text-sm font-medium">{stat.label}</span>
                  <div className={`p-2 rounded-lg bg-${stat.color}-50 text-${stat.color}-600`}>
                    <stat.icon size={20} />
                  </div>
                </div>
                <p className="text-3xl font-black text-slate-900">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Performance Chart */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                <BarChartIcon size={18} className="text-indigo-600" />
                Performance by Subject
              </h3>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={subjectPerformance}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" fontSize={11} tickLine={false} axisLine={false} />
                    <YAxis fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip cursor={{ fill: '#f8fafc' }} />
                    <Bar dataKey="avg" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Notifications */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Bell size={18} className="text-indigo-600" />
                Recent Notifications
              </h3>
              <div className="space-y-4">
                {recentNotifications.length === 0 ? (
                  <p className="text-gray-500 text-sm py-8 text-center uppercase tracking-widest">No alerts</p>
                ) : (
                  recentNotifications.map(notification => (
                    <div key={notification.id} className={`p-4 rounded-xl flex gap-3 ${!notification.isRead ? 'bg-indigo-50 border-l-4 border-indigo-500' : 'bg-slate-50'}`}>
                      <div className="bg-white p-2 rounded-lg h-fit shadow-sm"><Bell size={14} className="text-indigo-600" /></div>
                      <div>
                        <p className="text-sm font-medium text-slate-800">{notification.message}</p>
                        <p className="text-xs text-slate-400 mt-1">{notification.createdAt}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Pending Submissions Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
             <div className="p-5 border-b flex items-center justify-between">
                <h3 className="font-bold text-gray-900">Pending Submissions</h3>
                <Link href="/submissions" className="text-xs font-bold text-indigo-600 hover:underline">View All Submissions</Link>
             </div>
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                    <tr>
                      <th className="px-6 py-4">Student</th>
                      <th className="px-6 py-4">Assignment</th>
                      <th className="px-6 py-4">Submitted</th>
                      <th className="px-6 py-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {pendingGrading.slice(0, 5).map(submission => {
                      const assignment = assignments.find(a => a.id === submission.assignmentId);
                      return (
                        <tr key={submission.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                                <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center font-bold text-indigo-600 text-xs">{submission.studentName.charAt(0)}</div>
                                <span className="text-sm font-semibold text-slate-700">{submission.studentName}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="min-w-[150px]">
                                <p className="text-sm font-medium text-slate-900">{assignment?.title}</p>
                                <p className="text-xs text-slate-400">{assignment?.subject}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-xs font-medium text-slate-500">{submission.submittedAt}</span>
                            {submission.isLate && <span className="ml-2 bg-red-100 text-red-600 px-2 py-0.5 rounded text-[10px] font-bold">LATE</span>}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <Link href="/submissions" className="text-xs bg-indigo-600 text-white font-bold px-4 py-2 rounded-lg inline-block">Grade</Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                {pendingGrading.length === 0 && <p className="py-12 text-center text-slate-400 text-sm italic">No pending grading tasks</p>}
             </div>
          </div>
        </main>
      </div>
    </div>
  );
}
