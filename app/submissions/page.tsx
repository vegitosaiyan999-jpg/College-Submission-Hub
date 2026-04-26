'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp, Submission } from '@/context/AppContext';
import { CheckSquare, X, BookOpen, User, Calendar, FileText, Award, MessageSquare, Download } from 'lucide-react';
import Link from 'next/link';

export default function SubmissionsPage() {
  const { user, submissions, assignments, gradeSubmission } = useApp();
  const router = useRouter();
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [grade, setGrade] = useState('');
  const [feedback, setFeedback] = useState('');

  // Redirect if not logged in or not a teacher
  useEffect(() => {
    if (!user) router.push('/login');
    else if (user.role !== 'teacher') router.push('/dashboard');
  }, [user, router]);

  if (!user || user.role !== 'teacher') return null;

  const teacherAssignments = assignments.filter(a => a.createdBy === user.id);
  const allSubmissions = submissions.filter(s => 
    teacherAssignments.some(a => a.id === s.assignmentId)
  );

  const handleGrade = () => {
    if (selectedSubmission && grade) {
      gradeSubmission(selectedSubmission.id, Number(grade), feedback);
      setSelectedSubmission(null);
      setGrade('');
      setFeedback('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                <Link href="/dashboard" className="p-2 bg-white rounded-lg border shadow-sm text-slate-400 hover:text-indigo-600 transition-colors"><BookOpen /></Link>
                <h1 className="text-2xl font-bold text-gray-900">Student Submissions</h1>
            </div>
            <div className="text-right">
                <p className="text-sm font-medium text-slate-500">{allSubmissions.length} Submissions Total</p>
                <p className="text-xs text-indigo-600 font-bold">{allSubmissions.filter(s => !s.isGraded).length} Pending Grading</p>
            </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase">
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Assignment</th>
                <th className="px-6 py-4">Submitted</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Grade</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {allSubmissions.map(submission => {
                const assignment = assignments.find(a => a.id === submission.assignmentId);
                return (
                  <tr key={submission.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">{submission.studentName.charAt(0)}</div>
                            <div>
                                <p className="text-sm font-bold text-slate-900">{submission.studentName}</p>
                                <p className="text-xs text-slate-400">ID: STU-{submission.studentId.slice(-4)}</p>
                            </div>
                        </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="min-w-[150px]">
                        <p className="text-sm font-semibold text-slate-900">{assignment?.title}</p>
                        <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1"><FileText size={10} /> {submission.file}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-xs font-medium text-slate-600">{submission.submittedAt}</div>
                      {submission.isLate && <span className="mt-1 inline-block bg-red-100 text-red-600 px-2 py-0.5 rounded text-[10px] font-bold">LATE</span>}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest ${
                        submission.isGraded
                          ? 'bg-green-100 text-green-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}>
                        {submission.isGraded ? 'Graded' : 'Pending'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      {submission.isGraded ? (
                        <div className="flex flex-col items-center">
                            <span className="text-lg font-black text-slate-900">{submission.grade}</span>
                            <span className="text-[10px] text-slate-400">/ 100</span>
                        </div>
                      ) : (
                        <span className="text-slate-300 font-bold">--</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {!submission.isGraded ? (
                        <button
                          onClick={() => setSelectedSubmission(submission)}
                          className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md shadow-indigo-100 hover:brightness-110"
                        >
                          Grade Now
                        </button>
                      ) : (
                        <button 
                            className="text-indigo-600 hover:text-indigo-800 text-xs font-bold"
                            onClick={() => setSelectedSubmission(submission)}
                        >
                            Edit
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {allSubmissions.length === 0 && (
             <div className="py-20 text-center">
                <FileText className="mx-auto h-12 w-12 text-slate-200 mb-4" />
                <p className="text-slate-400 font-medium italic">No submissions collected yet</p>
             </div>
          )}
        </div>
      </div>

      {/* Grade Modal */}
      {selectedSubmission && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-fade-in-up">
            <div className="p-6 border-b flex justify-between items-center bg-indigo-50/50">
              <h3 className="text-xl font-bold text-slate-900">Evaluation Hub</h3>
              <button onClick={() => setSelectedSubmission(null)} className="p-2 hover:bg-slate-200 rounded-xl transition-colors"><X size={18} /></button>
            </div>
            
            <div className="p-8 space-y-6">
                <div>
                   <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-2">Student Submission</p>
                   <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <p className="font-bold text-slate-900">{selectedSubmission.studentName}</p>
                      <p className="text-sm text-slate-500 mt-1">{assignments.find(a => a.id === selectedSubmission.assignmentId)?.title}</p>
                      <div className="mt-3 flex items-center gap-2 text-xs text-indigo-600 font-bold bg-white w-fit px-3 py-1.5 rounded-lg border">
                         <Download size={14} /> Download {selectedSubmission.file}
                      </div>
                   </div>
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Marks Awarded (0-100)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    required
                    value={grade}
                    onChange={e => setGrade(e.target.value)}
                    placeholder="e.g. 85"
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all font-bold text-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Feedback & Comments</label>
                  <textarea
                    value={feedback}
                    onChange={e => setFeedback(e.target.value)}
                    rows={4}
                    placeholder="Excellent technical implementation, but documentation could be improved..."
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all resize-none text-sm"
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    onClick={() => setSelectedSubmission(null)}
                    className="flex-1 px-4 py-3 border border-slate-200 rounded-xl text-slate-700 font-bold hover:bg-slate-50 transition-colors"
                  >
                    Discard
                  </button>
                  <button
                    onClick={handleGrade}
                    className="flex-1 px-4 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 hover:brightness-110 active:scale-95 transition-all"
                  >
                    Publish Grade
                  </button>
                </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
