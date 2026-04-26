'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp, Assignment, Subject, AssignmentStatus, Notification, StudentProfile } from '@/context/AppContext';
import {
  BookOpen, Bell, Search, Home, FileText, Clock, CheckCircle,
  AlertCircle, Upload, Download, Eye, RefreshCw, X, ChevronRight,
  User, LogOut, Menu, RotateCcw,
  GraduationCap, BookMarked, Award, TrendingUp, Star,
  MessageSquare, Calendar, Hash, Users,
  XCircle, ArrowUpRight, Layers,
  Shield, Send, Activity
} from 'lucide-react';

// ─── HELPERS ─────────────────────────────────────────────────────────────────

const statusConfig: Record<AssignmentStatus | string, { label: string; color: string; bg: string; icon: React.ElementType }> = {
  pending:          { label: 'Pending',          color: '#6b7280', bg: '#f3f4f6', icon: Clock },
  under_review:     { label: 'Under Review',     color: '#d97706', bg: '#fffbeb', icon: Eye },
  checked:          { label: 'Checked',          color: '#059669', bg: '#ecfdf5', icon: CheckCircle },
  revision_required:{ label: 'Revision Required',color: '#dc2626', bg: '#fef2f2', icon: RefreshCw },
  rejected:         { label: 'Rejected',         color: '#7c3aed', bg: '#faf5ff', icon: XCircle },
  resubmitted:      { label: 'Resubmitted',      color: '#2563eb', bg: '#eff6ff', icon: Send },
};

const notifConfig: Record<string, { color: string; bg: string; icon: React.ElementType }> = {
  submitted:      { color: '#2563eb', bg: '#eff6ff', icon: Send },
  reviewed:       { color: '#d97706', bg: '#fffbeb', icon: Eye },
  revision:       { color: '#dc2626', bg: '#fef2f2', icon: RefreshCw },
  checked:        { color: '#059669', bg: '#ecfdf5', icon: CheckCircle },
  new_assignment: { color: '#6366f1', bg: '#eef2ff', icon: BookOpen },
  rejected:       { color: '#7c3aed', bg: '#faf5ff', icon: XCircle },
};

function fileIcon(type: string): string {
  if (type === 'pdf') return '📄';
  if (type === 'zip') return '🗜️';
  if (type === 'doc' || type === 'docx') return '📝';
  return '📎';
}

function daysUntil(dateStr: string): number {
  const diff = new Date(dateStr).getTime() - new Date().getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

// ─── STATUS BADGE ─────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: AssignmentStatus | string }) {
  const cfg = statusConfig[status] || statusConfig.pending;
  const Icon = cfg.icon;
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
      style={{ color: cfg.color, background: cfg.bg }}
    >
      <Icon size={11} />
      {cfg.label}
    </span>
  );
}

// ─── FILE UPLOAD ZONE ────────────────────────────────────────────────────────

interface FileUploadProps {
  onFile: (file: File) => void;
  selectedFile: File | null;
  onRemove: () => void;
}

function FileUploadZone({ onFile, selectedFile, onRemove }: FileUploadProps) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) onFile(file);
  }, [onFile]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onFile(file);
  };

  const validTypes = ['application/pdf', 'application/zip', 'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'image/png', 'image/jpeg'];

  const isValid = selectedFile ? validTypes.includes(selectedFile.type) : true;

  if (selectedFile) {
    return (
      <div className={`rounded-xl border-2 p-4 flex items-center justify-between ${isValid ? 'border-green-300 bg-green-50' : 'border-red-300 bg-red-50'}`}>
        <div className="flex items-center gap-3">
          <span className="text-2xl">{fileIcon(selectedFile.name.split('.').pop() || '')}</span>
          <div>
            <p className="text-sm font-semibold text-gray-800">{selectedFile.name}</p>
            <p className="text-xs text-gray-500">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
            {!isValid && <p className="text-xs text-red-500 mt-0.5">Invalid file type</p>}
          </div>
        </div>
        <button onClick={onRemove} className="p-1.5 rounded-lg hover:bg-red-100 text-red-500 transition-colors">
          <X size={16} />
        </button>
      </div>
    );
  }

  return (
    <div
      className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 ${
        dragging ? 'border-indigo-400 bg-indigo-50 scale-[1.01]' : 'border-gray-300 hover:border-indigo-400 hover:bg-indigo-50'
      }`}
      onDragOver={e => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
    >
      <input ref={inputRef} type="file" accept=".pdf,.doc,.docx,.zip,.png,.jpg,.jpeg" className="hidden" onChange={handleChange} />
      <Upload className="h-8 w-8 text-indigo-400 mx-auto mb-3" />
      <p className="text-sm font-semibold text-gray-700 mb-1">Drag & drop your file here</p>
      <p className="text-xs text-gray-500 mb-3">or click to browse</p>
      <p className="text-xs text-gray-400">Supports PDF, DOC, DOCX, ZIP, PNG, JPG</p>
    </div>
  );
}

// Mock Data for the custom view
const STUDENT_PROFILE_MOCK: StudentProfile = {
  id: 'stu_001',
  name: 'John Doe',
  email: 'john.doe@college.edu',
  rollNo: 'CS2024031',
  batch: '2024-2028',
  year: '2nd Year',
  department: 'Computer Science & Engineering',
  semester: 3,
  avatar: 'JD',
  cgpa: 8.7,
  totalSubmissions: 24,
  onTimeSubmissions: 21,
};

// ... Rest of the StudentDashboard logic from the user provided file, adapted for Next.js

export default function StudentDashboard() {
    const { logout, user, assignments: allAssignments, notifications, markNotificationRead } = useApp();
    const router = useRouter();
    
    // Redirect if not logged in
    useEffect(() => {
        if (!user) router.push('/login');
    }, [user, router]);

    if (!user) return null;

    // View state
    const [activeView, setActiveView] = useState('dashboard');
    const [showNotifPanel, setShowNotifPanel] = useState(false);
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const [globalSearch, setGlobalSearch] = useState('');
    const [selectedAssignment, setSelectedAssignment] = useState<any>(null);
    const [showSubmitModal, setShowSubmitModal] = useState(false);
    const [uploadFile, setUploadFile] = useState<File | null>(null);
    const [submitSuccess, setSubmitSuccess] = useState(false);

    // Mock subjects mapping based on department
    const subjects = [
        { id: '1', code: 'CS101', name: 'Data Structures', color: '#6366f1', professor: 'Dr. Michael', assignments: ['1', '2'] },
        { id: '2', code: 'CS102', name: 'Algorithms', color: '#10b981', professor: 'Prof. Sarah', assignments: ['3'] }
    ];

    const unreadCount = notifications.filter(n => n.userId === user.id && !n.isRead).length;

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    return (
        <div className="min-h-screen flex" style={{ background: '#f1f5f9' }}>
            {/* Sidebar (Adapt from provided code) */}
            <aside className={`fixed top-0 left-0 h-full z-40 w-64 flex flex-col transition-all duration-300 ${showMobileMenu ? 'translate-x-0' : '-translate-x-64 lg:translate-x-0'}`} style={{ background: '#0f172a' }}>
                <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-800">
                    <div className="bg-indigo-600 p-2 rounded-lg"><BookOpen className="h-5 w-5 text-white" /></div>
                    <span className="text-white font-bold text-lg">Hub</span>
                </div>
                <nav className="flex-1 px-3 py-4 space-y-1">
                    {[
                        { id: 'dashboard', label: 'Dashboard', icon: Home },
                        { id: 'subjects', label: 'Subjects', icon: BookMarked },
                        { id: 'assignments', label: 'Assignments', icon: FileText },
                    ].map(item => (
                        <button key={item.id} onClick={() => { setActiveView(item.id); setShowMobileMenu(false); }} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${activeView === item.id ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>
                            <item.icon size={18} /> {item.label}
                        </button>
                    ))}
                </nav>
                <div className="p-4 border-t border-slate-800">
                    <button onClick={handleLogout} className="flex items-center gap-3 text-slate-400 hover:text-red-400 w-full px-3 py-2 transition-colors">
                        <LogOut size={18} /> Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col lg:ml-64">
                <header className="sticky top-0 z-20 bg-white border-b px-6 py-3.5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <button className="lg:hidden p-2" onClick={() => setShowMobileMenu(true)}><Menu size={20} /></button>
                        <h2 className="font-bold text-gray-900 capitalize">{activeView}</h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <button onClick={() => setShowNotifPanel(!showNotifPanel)} className="p-2 hover:bg-slate-100 rounded-full relative">
                                <Bell size={20} />
                                {unreadCount > 0 && <span className="absolute top-0 right-0 h-4 w-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center">{unreadCount}</span>}
                            </button>
                            {showNotifPanel && (
                                <div className="absolute right-0 mt-2 w-80 bg-white shadow-xl border rounded-2xl z-50 p-4">
                                    <h3 className="font-bold border-b pb-2 mb-2">Notifications</h3>
                                    <div className="space-y-3">
                                        {notifications.filter(n => n.userId === user.id).slice(0, 5).map(n => (
                                            <div key={n.id} className="text-xs p-2 bg-slate-50 rounded-lg">
                                                <p className="font-medium">{n.message}</p>
                                                <p className="text-slate-400 mt-1">{n.createdAt}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold text-xs">{user.name.charAt(0)}</div>
                            <span className="text-sm font-medium hidden sm:block">{user.name}</span>
                        </div>
                    </div>
                </header>

                <main className="p-6">
                    {activeView === 'dashboard' && (
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="bg-white p-5 rounded-2xl border shadow-sm">
                                    <p className="text-slate-500 text-sm">Assignments</p>
                                    <p className="text-2xl font-bold">{allAssignments.length}</p>
                                </div>
                                <div className="bg-white p-5 rounded-2xl border shadow-sm">
                                    <p className="text-slate-500 text-sm">Submissions</p>
                                    <p className="text-2xl font-bold">3</p>
                                </div>
                                <div className="bg-white p-5 rounded-2xl border shadow-sm">
                                    <p className="text-slate-500 text-sm">GPA</p>
                                    <p className="text-2xl font-bold text-indigo-600">8.7</p>
                                </div>
                            </div>
                            {/* Recent Assignments */}
                            <div className="bg-white p-6 rounded-2xl border shadow-sm">
                                <h3 className="font-bold mb-4">Upcoming Deadlines</h3>
                                <div className="space-y-3">
                                    {allAssignments.map(a => (
                                        <div key={a.id} className="flex items-center justify-between p-3 border rounded-xl">
                                            <div>
                                                <p className="font-bold text-sm">{a.title}</p>
                                                <p className="text-xs text-slate-500">{a.subject} • Due {a.dueDate}</p>
                                            </div>
                                            <button className="text-xs bg-indigo-50 text-indigo-600 font-bold px-3 py-1.5 rounded-lg">View</button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                    {activeView === 'subjects' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                             {subjects.map(subject => (
                                <div key={subject.id} className="bg-white p-5 rounded-2xl border shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                                    <div className="h-2 w-full mb-4 rounded-full" style={{ background: subject.color }}></div>
                                    <h4 className="font-bold text-lg">{subject.name}</h4>
                                    <p className="text-slate-500 text-sm mb-4">{subject.professor}</p>
                                    <div className="flex justify-between items-center text-xs">
                                        <span>{subject.assignments.length} Assignments</span>
                                        <ChevronRight size={16} />
                                    </div>
                                </div>
                             ))}
                        </div>
                    )}
                    {activeView === 'assignments' && (
                        <div className="space-y-4">
                            {allAssignments.map(a => (
                                <div key={a.id} className="bg-white p-5 rounded-2xl border shadow-sm flex items-center justify-between">
                                    <div>
                                        <h4 className="font-bold">{a.title}</h4>
                                        <p className="text-slate-500 text-sm">{a.description}</p>
                                        <div className="flex gap-4 mt-2 text-xs text-slate-400">
                                            <span className="flex items-center gap-1"><Calendar size={12}/> {a.dueDate}</span>
                                            <span className="flex items-center gap-1"><BookOpen size={12}/> {a.subject}</span>
                                        </div>
                                    </div>
                                    <button onClick={() => { setSelectedAssignment(a); setShowSubmitModal(true); }} className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-bold">Submit</button>
                                </div>
                            ))}
                        </div>
                    )}
                </main>
            </div>

            {/* Submit Modal */}
            {showSubmitModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-md p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-lg">Submit Assignment</h3>
                            <button onClick={() => setShowSubmitModal(false)}><X /></button>
                        </div>
                        <p className="text-sm font-medium mb-1">{selectedAssignment?.title}</p>
                        <p className="text-xs text-slate-500 mb-4">Due on {selectedAssignment?.dueDate}</p>
                        
                        {!submitSuccess ? (
                            <>
                                <FileUploadZone onFile={setUploadFile} selectedFile={uploadFile} onRemove={() => setUploadFile(null)} />
                                <button
                                    onClick={() => { setSubmitSuccess(true); setTimeout(() => { setShowSubmitModal(false); setSubmitSuccess(false); }, 2000); }}
                                    className="w-full mt-4 bg-indigo-600 text-white py-3 rounded-xl font-bold disabled:opacity-50"
                                    disabled={!uploadFile}
                                >
                                    Confirm Submission
                                </button>
                            </>
                        ) : (
                            <div className="py-8 text-center">
                                <div className="h-12 w-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4"><CheckCircle /></div>
                                <p className="font-bold">Successfully Submitted!</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

// Internal custom types needed for this file
type SubjectMock = { id: string; code: string; name: string; color: string; professor: string; assignments: string[]; };
