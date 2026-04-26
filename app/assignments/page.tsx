'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp, Assignment, MOCK_SUBJECTS } from '@/context/AppContext';
import {
  BookOpen, Plus, Calendar, School, GraduationCap, Upload, Eye,
  Clock, CheckCircle, AlertCircle, Award, ChevronRight, X
} from 'lucide-react';
import Link from 'next/link';

export default function AssignmentsPage() {
  const { user, assignments, submissions, submitAssignment } = useApp();
  const router = useRouter();
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [fileName, setFileName] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Redirect if not logged in
  useEffect(() => {
    if (!user) router.push('/login');
  }, [user, router]);

  if (!user) return null;

  const isTeacher = user.role === 'teacher';

  const displayedAssignments = isTeacher 
    ? assignments.filter(a => a.createdBy === user.id)
    : assignments.filter(a => a.department === user.department && a.semester === user.semester);

  const studentSubmissions = submissions.filter(s => s.studentId === user.id);
  const submittedIds = studentSubmissions.map(s => s.assignmentId);

  const getStatus = (assignment: Assignment) => {
    if (submittedIds.includes(assignment.id)) return 'submitted';
    if (new Date() > new Date(assignment.dueDate)) return 'late';
    return 'active';
  };

  const handleSubmit = () => {
    if (selectedAssignment && fileName) {
      submitAssignment({
        assignmentId: selectedAssignment.id,
        studentId: user.id,
        studentName: user.name,
        file: fileName,
      });
      setSubmitSuccess(true);
      setTimeout(() => {
        setSelectedAssignment(null);
        setFileName('');
        setSubmitSuccess(false);
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
                <Link href="/dashboard" className="p-3 bg-white rounded-2xl border shadow-sm text-slate-400 hover:text-indigo-600 transition-colors"><BookOpen /></Link>
                <div>
                   <h1 className="text-3xl font-black text-gray-900">{isTeacher ? 'Lectures & Tasks' : 'My Coursework'}</h1>
                   <p className="text-sm text-slate-500 font-medium">{displayedAssignments.length} Active Modules • Sem {user.semester || 'N/A'}</p>
                </div>
            </div>
            {isTeacher && (
                <Link href="/create-assignment" className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-indigo-100 hover:brightness-110">
                    <Plus size={20} /> Create Assignment
                </Link>
            )}
        </div>

        <div className="grid grid-cols-1 gap-4">
          {displayedAssignments.map(assignment => {
            const status = getStatus(assignment);
            const submission = studentSubmissions.find(s => s.assignmentId === assignment.id);
            const isLate = status === 'late';
            
            return (
              <div key={assignment.id} className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 hover:shadow-md transition-all group">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-3">
                         <span className={`text-[10px] uppercase tracking-widest font-black px-2.5 py-1 rounded-full ${
                            status === 'submitted' ? 'bg-green-100 text-green-700' :
                            isLate ? 'bg-red-100 text-red-600' :
                            'bg-indigo-100 text-indigo-700'
                          }`}>
                            {status === 'submitted' ? 'Grading phase' : isLate ? 'Overdue' : 'Active task'}
                         </span>
                         <span className="text-xs text-slate-400 font-bold">•</span>
                         <span className="text-xs text-slate-400 font-bold">{assignment.subject}</span>
                    </div>

                    <div>
                        <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{assignment.title}</h3>
                        <p className="text-slate-500 text-sm mt-2 leading-relaxed max-w-2xl">{assignment.description}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-6 text-xs font-bold text-slate-400">
                      <span className="flex items-center gap-1.5"><Calendar size={14} className="text-indigo-400" /> Due: {assignment.dueDate}</span>
                      <span className="flex items-center gap-1.5"><School size={14} className="text-slate-300" /> Dept: {assignment.department}</span>
                      {submission && submission.isGraded && (
                        <span className="flex items-center gap-1.5 text-green-600 bg-green-50 px-3 py-1 rounded-lg">
                          <Award size={14} /> Score: {submission.grade}/100
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 flex-shrink-0 md:items-end">
                    {!isTeacher && status !== 'submitted' && (
                      <button
                        onClick={() => setSelectedAssignment(assignment)}
                        className={`flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm transition-all shadow-lg ${
                            isLate ? 'bg-red-500 text-white shadow-red-100' : 'bg-indigo-600 text-white shadow-indigo-100'
                        } hover:brightness-110 active:scale-95`}
                      >
                        <Upload size={16} />
                        {isLate ? 'Late Submit' : 'Submit Now'}
                      </button>
                    )}
                    
                    {status === 'submitted' && (
                        <div className="flex flex-col items-end gap-2">
                             <div className="bg-green-50 text-green-700 px-4 py-2 rounded-2xl font-bold text-xs flex items-center gap-2">
                                <CheckCircle size={14} /> Submission Logged
                             </div>
                             {submission?.isLate && <span className="text-[10px] font-black text-red-500 uppercase tracking-tighter">Verified Late Submission</span>}
                        </div>
                    )}

                    {isTeacher && (
                        <button className="p-3 bg-slate-50 rounded-2xl text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all border border-slate-100">
                            <Eye size={20} />
                        </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          
          {displayedAssignments.length === 0 && (
            <div className="py-32 text-center bg-white rounded-3xl border-2 border-dashed border-slate-100">
                <BookOpen className="mx-auto h-16 w-16 text-slate-100 mb-4" />
                <h3 className="text-xl font-bold text-slate-300">No Assignments Found</h3>
                <p className="text-slate-400 text-sm mt-1">Check back later or contact your department admin.</p>
            </div>
          )}
        </div>
      </div>

      {/* Submit Modal */}
      {selectedAssignment && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden animate-fade-in-up">
            <div className="p-6 border-b flex justify-between items-center bg-slate-50/50">
              <h3 className="text-xl font-bold text-slate-900">Task Submission</h3>
              <button 
                onClick={() => { setSelectedAssignment(null); setFileName(''); }} 
                className="p-2 hover:bg-slate-200 rounded-xl transition-colors"
                disabled={submitSuccess}
              >
                <X size={18} />
              </button>
            </div>
            
            <div className="p-8">
              {submitSuccess ? (
                <div className="py-10 text-center">
                  <div className="h-16 w-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                    <CheckCircle size={32} />
                  </div>
                  <h4 className="text-2xl font-black text-slate-900 mb-2">Well Done!</h4>
                  <p className="text-slate-500 font-medium">Your work has been synchronized with the portal.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                    <p className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-1">Targeting</p>
                    <p className="font-bold text-slate-800 text-lg">{selectedAssignment.title}</p>
                    <p className="text-xs text-indigo-900/50 font-bold mt-1">Semester {selectedAssignment.semester} • {selectedAssignment.subject}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wide">Attach Deliverable</label>
                    <div className="relative">
                        <Upload className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            value={fileName}
                            onChange={e => setFileName(e.target.value)}
                            placeholder="e.g. lab_report_v1.pdf"
                            className="w-full pl-12 pr-4 py-4 border-2 border-slate-100 rounded-2xl focus:border-indigo-600 outline-none transition-all font-medium text-slate-700"
                        />
                    </div>
                    <p className="text-[10px] text-slate-400 mt-3 px-1">Ensure the file name follows your department naming convention.</p>
                  </div>

                  <button
                    onClick={handleSubmit}
                    disabled={!fileName}
                    className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm shadow-xl shadow-indigo-100 hover:brightness-110 active:scale-95 transition-all disabled:opacity-50 disabled:grayscale"
                  >
                    Confirm & Upload
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
