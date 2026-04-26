'use client';

import React, { useState, createContext, useContext, ReactNode } from 'react';

// ============ TYPES ============
export type UserRole = 'student' | 'teacher' | null;

export type AssignmentStatus =
  | 'pending'
  | 'under_review'
  | 'checked'
  | 'revision_required'
  | 'rejected'
  | 'resubmitted';

export interface Subject {
  id: string;
  code: string;
  name: string;
  description: string;
  professor: string;
  professorAvatar: string;
  studentCount: number;
  color: string;
  semester: number;
  assignments: string[]; // assignment IDs
}

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  rollNo: string;
  batch: string;
  year: string;
  department: string;
  semester: number;
  avatar: string;
  cgpa: number;
  totalSubmissions: number;
  onTimeSubmissions: number;
}

export interface UserData {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department?: string;
  semester?: number;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  subject: string;
  department: string;
  semester: number;
  dueDate: string;
  createdBy: string;
  createdAt: string;
}

export interface Submission {
  id: string;
  assignmentId: string;
  studentId: string;
  studentName: string;
  file: string;
  submittedAt: string;
  isLate: boolean;
  grade?: number;
  feedback?: string;
  isGraded: boolean;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'assignment_created' | 'submission_received' | 'grade_assigned';
  message: string;
  isRead: boolean;
  createdAt: string;
}

// ============ MOCK DATA ============
export const MOCK_DEPARTMENTS = ['Computer Science', 'Electrical Engineering', 'Mechanical Engineering', 'Civil Engineering'];
export const MOCK_SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];
export const MOCK_SUBJECTS: Record<string, string[]> = {
  'Computer Science': ['Data Structures', 'Algorithms', 'Database Systems', 'Operating Systems', 'Computer Networks'],
  'Electrical Engineering': ['Circuit Theory', 'Digital Electronics', 'Signals & Systems', 'Control Systems'],
  'Mechanical Engineering': ['Thermodynamics', 'Fluid Mechanics', 'Mechanics of Materials', 'Machine Design'],
  'Civil Engineering': ['Structural Analysis', 'Geotechnical Engineering', 'Transportation Engineering', 'Environmental Engineering'],
};

const INITIAL_ASSIGNMENTS: Assignment[] = [
  {
    id: '1',
    title: 'Data Structures Lab 1',
    description: 'Implement linked list operations including insertion, deletion, and traversal.',
    subject: 'Data Structures',
    department: 'Computer Science',
    semester: 3,
    dueDate: '2026-06-20',
    createdBy: 'teacher1',
    createdAt: '2026-06-10',
  },
  {
    id: '2',
    title: 'Algorithm Analysis Assignment',
    description: 'Analyze time and space complexity of various sorting algorithms.',
    subject: 'Algorithms',
    department: 'Computer Science',
    semester: 3,
    dueDate: '2026-06-25',
    createdBy: 'teacher1',
    createdAt: '2026-06-12',
  },
  {
    id: '3',
    title: 'Database Design Project',
    description: 'Design and implement a relational database for a library management system.',
    subject: 'Database Systems',
    department: 'Computer Science',
    semester: 4,
    dueDate: '2026-06-30',
    createdBy: 'teacher1',
    createdAt: '2026-06-15',
  },
];

const INITIAL_SUBMISSIONS: Submission[] = [
  {
    id: '1',
    assignmentId: '1',
    studentId: 'student1',
    studentName: 'John Doe',
    file: 'lab1_submission.pdf',
    submittedAt: '2026-06-18',
    isLate: false,
    grade: 85,
    feedback: 'Good work! All test cases passed.',
    isGraded: true,
  },
  {
    id: '2',
    assignmentId: '2',
    studentId: 'student1',
    studentName: 'John Doe',
    file: 'algorithm_analysis.pdf',
    submittedAt: '2026-06-26',
    isLate: true,
    isGraded: false,
  },
  {
    id: '3',
    assignmentId: '1',
    studentId: 'student2',
    studentName: 'Jane Smith',
    file: 'lab1_jane.pdf',
    submittedAt: '2026-06-19',
    isLate: false,
    isGraded: false,
  },
];

const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    userId: 'student1',
    type: 'assignment_created',
    message: 'New assignment: Data Structures Lab 1 has been posted',
    isRead: true,
    createdAt: '2026-06-10',
  },
  {
    id: '2',
    userId: 'student1',
    type: 'grade_assigned',
    message: 'Your submission for Data Structures Lab 1 has been graded: 85/100',
    isRead: false,
    createdAt: '2026-06-19',
  },
  {
    id: '3',
    userId: 'teacher1',
    type: 'submission_received',
    message: 'New submission from John Doe for Data Structures Lab 1',
    isRead: false,
    createdAt: '2026-06-18',
  },
  {
    id: '4',
    userId: 'teacher1',
    type: 'submission_received',
    message: 'New submission from Jane Smith for Data Structures Lab 1',
    isRead: true,
    createdAt: '2026-06-19',
  },
];

// ============ CONTEXT ============
interface AppContextType {
  user: UserData | null;
  assignments: Assignment[];
  submissions: Submission[];
  notifications: Notification[];
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, password: string, role: UserRole, department: string, semester: number) => boolean;
  logout: () => void;
  createAssignment: (assignment: Omit<Assignment, 'id' | 'createdAt'>) => void;
  submitAssignment: (submission: Omit<Submission, 'id' | 'submittedAt' | 'isLate' | 'isGraded'>) => void;
  gradeSubmission: (submissionId: string, grade: number, feedback: string) => void;
  markNotificationRead: (id: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

// ============ PROVIDER ============
export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserData | null>(null);
  const [assignments, setAssignments] = useState<Assignment[]>(INITIAL_ASSIGNMENTS);
  const [submissions, setSubmissions] = useState<Submission[]>(INITIAL_SUBMISSIONS);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);

  const login = (email: string, password: string): boolean => {
    if (email && password) {
      if (email.includes('teacher')) {
        setUser({
          id: 'teacher1',
          name: 'Prof. Michael Brown',
          email,
          role: 'teacher',
          department: 'Computer Science',
        });
      } else {
        setUser({
          id: 'student1',
          name: 'John Doe',
          email,
          role: 'student',
          department: 'Computer Science',
          semester: 3,
        });
      }
      return true;
    }
    return false;
  };

  const signup = (name: string, email: string, password: string, role: UserRole, department: string, semester: number): boolean => {
    if (name && email && password && role) {
      const id = role === 'teacher' ? 'teacher_new' : 'student_new';
      setUser({ id, name, email, role, department, semester });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  const createAssignment = (assignment: Omit<Assignment, 'id' | 'createdAt'>) => {
    const newAssignment: Assignment = {
      ...assignment,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0],
    };
    setAssignments(prev => [...prev, newAssignment]);
    
    const newNotification: Notification = {
      id: (Date.now() + 1).toString(),
      userId: 'student1',
      type: 'assignment_created',
      message: `New assignment: ${newAssignment.title} has been posted`,
      isRead: false,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setNotifications(prev => [...prev, newNotification]);
  };

  const submitAssignment = (submission: Omit<Submission, 'id' | 'submittedAt' | 'isLate' | 'isGraded'>) => {
    const assignment = assignments.find(a => a.id === submission.assignmentId);
    const isLate = assignment ? new Date() > new Date(assignment.dueDate) : false;
    
    const newSubmission: Submission = {
      ...submission,
      id: Date.now().toString(),
      submittedAt: new Date().toISOString().split('T')[0],
      isLate,
      isGraded: false,
    };
    setSubmissions(prev => [...prev, newSubmission]);
    
    const newNotification: Notification = {
      id: (Date.now() + 1).toString(),
      userId: 'teacher1',
      type: 'submission_received',
      message: `New submission from ${submission.studentName} for ${assignment?.title}`,
      isRead: false,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setNotifications(prev => [...prev, newNotification]);
  };

  const gradeSubmission = (submissionId: string, grade: number, feedback: string) => {
    setSubmissions(prev => prev.map(s =>
      s.id === submissionId ? { ...s, grade, feedback, isGraded: true } : s
    ));
    
    const submission = submissions.find(s => s.id === submissionId);
    const assignment = assignments.find(a => a.id === submission?.assignmentId);
    
    const newNotification: Notification = {
      id: Date.now().toString(),
      userId: submission?.studentId || '',
      type: 'grade_assigned',
      message: `Your submission for ${assignment?.title} has been graded: ${grade}/100`,
      isRead: false,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setNotifications(prev => [...prev, newNotification]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  return (
    <AppContext.Provider value={{
      user, assignments, submissions, notifications,
      login, signup, logout, createAssignment, submitAssignment, gradeSubmission, markNotificationRead
    }}>
      {children}
    </AppContext.Provider>
  );
}
