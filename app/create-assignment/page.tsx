'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp, MOCK_SUBJECTS, MOCK_SEMESTERS } from '@/context/AppContext';
import { BookOpen, Plus, Calendar, School, GraduationCap } from 'lucide-react';
import Link from 'next/link';

export default function CreateAssignmentPage() {
  const { user, createAssignment } = useApp();
  const router = useRouter();
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [subject, setSubject] = useState(MOCK_SUBJECTS[user?.department || 'Computer Science']?.[0] || '');
  const [semester, setSemester] = useState(1);
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    createAssignment({
      title,
      description,
      subject,
      department: user.department || 'Computer Science',
      semester,
      dueDate,
      createdBy: user.id,
    });
    router.push('/dashboard');
  };

  if (!user || user.role !== 'teacher') {
    return <div className="p-10 text-center">Unauthorized. Only teachers can create assignments.</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-3 mb-2">
            <Link href="/dashboard" className="text-slate-400 hover:text-indigo-600 transition-colors"><BookOpen /></Link>
            <h1 className="text-2xl font-bold text-gray-900">Create New Assignment</h1>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Assignment Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="e.g., Data Structures Lab 1"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Detailed Description</label>
              <textarea
                required
                value={description}
                onChange={e => setDescription(e.target.value)}
                rows={4}
                placeholder="Describe the assignment requirements, deliverables, and any special instructions..."
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Subject</label>
                <div className="relative">
                  <select
                    value={subject}
                    onChange={e => setSubject(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all appearance-none bg-white font-medium"
                  >
                    {MOCK_SUBJECTS[user.department || 'Computer Science'].map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Target Semester</label>
                <select
                  value={semester}
                  onChange={e => setSemester(Number(e.target.value))}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all bg-white font-medium"
                >
                  {MOCK_SEMESTERS.map(s => (
                    <option key={s} value={s}>Semester {s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Submission Deadline</label>
              <div className="relative">
                 <input
                    type="date"
                    required
                    value={dueDate}
                    onChange={e => setDueDate(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all bg-white"
                  />
              </div>
            </div>

            <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
               <div className="flex items-center gap-2 text-indigo-700 mb-1">
                  <School size={16} />
                  <span className="text-xs font-bold uppercase tracking-wider">Department Context</span>
               </div>
               <p className="text-sm text-indigo-900/70">
                 This assignment will be visible to students enrolled in the <strong>{user.department}</strong> department for the selected semester.
               </p>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => router.back()}
                className="flex-1 px-4 py-3 border border-gray-200 rounded-xl text-gray-700 font-bold hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 hover:brightness-110 active:scale-95 transition-all"
              >
                Publish Assignment
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
