'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  BookOpen, FileText, Shield, Mail, Phone,
  MapPin, ChevronDown, GraduationCap, Award, Users, Clock,
  CheckCircle, ArrowRight, Star, Zap, Globe, Menu, X
} from 'lucide-react';

// ─── NAV LINK with animated underline ───────────────────────────────────────
function NavLink({ label, href }: { label: string; href: string }) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const el = document.getElementById(href.replace('#', ''));
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <a
      href={href}
      onClick={handleClick}
      className="relative group text-gray-200 hover:text-white text-sm font-medium transition-colors duration-300 py-1"
    >
      {label}
      <span
        className="absolute bottom-0 left-0 w-0 h-[2px] bg-white rounded-full transition-all duration-300 group-hover:w-full"
      />
    </a>
  );
}

// ─── COUNTER ANIMATION ───────────────────────────────────────────────────────
function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const step = target / 60;
          const timer = setInterval(() => {
            start += step;
            if (start >= target) { setCount(target); clearInterval(timer); }
            else setCount(Math.floor(start));
          }, 20);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

// ─── FLOATING PARTICLE ───────────────────────────────────────────────────────
function Particle({ style }: { style: React.CSSProperties }) {
  return (
    <div
      className="absolute rounded-full opacity-20 animate-pulse"
      style={style}
    />
  );
}

// ─── FEATURE CARD ────────────────────────────────────────────────────────────
function FeatureCard({
  icon: Icon,
  title,
  description,
  color,
  delay,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
  delay: string;
}) {
  return (
    <div
      className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 animate-fade-in-up cursor-default"
      style={{ animationDelay: delay }}
    >
      <div
        className={`inline-flex items-center justify-center w-14 h-14 rounded-xl mb-5 transition-transform duration-300 group-hover:scale-110 ${color}`}
      >
        <Icon className="w-7 h-7 text-white" />
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

// ─── STEP CARD ────────────────────────────────────────────────────────────────
function StepCard({ number, title, description, delay }: {
  number: string; title: string; description: string; delay: string;
}) {
  return (
    <div
      className="flex flex-col items-center text-center animate-fade-in-up"
      style={{ animationDelay: delay }}
    >
      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-xl font-bold flex items-center justify-center mb-4 shadow-lg">
        {number}
      </div>
      <h4 className="font-bold text-gray-900 mb-2">{title}</h4>
      <p className="text-gray-500 text-sm">{description}</p>
    </div>
  );
}

// ─── CONTACT INPUT ─────────────────────────────────────────────────────────
function ContactInput({ label, type = 'text', placeholder, textarea = false }: {
  label: string; type?: string; placeholder: string; textarea?: boolean;
}) {
  const base =
    'w-full px-4 py-3 border-2 border-gray-200 rounded-xl outline-none transition-all duration-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 bg-white text-gray-800 placeholder-gray-400 text-sm';
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>
      {textarea ? (
        <textarea rows={4} placeholder={placeholder} className={base} />
      ) : (
        <input type={type} placeholder={placeholder} className={base} />
      )}
    </div>
  );
}

// ─── MAIN HOME PAGE ─────────────────────────────────────────────────────────
export default function HomePage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    // trigger hero animation
    const t = setTimeout(() => setHeroVisible(true), 100);
    return () => { window.removeEventListener('scroll', onScroll); clearTimeout(t); };
  }, []);

  const particles = [
    { width: 60, height: 60, top: '10%', left: '5%', background: '#a78bfa', animationDuration: '3s' },
    { width: 40, height: 40, top: '20%', right: '8%', background: '#818cf8', animationDuration: '4s' },
    { width: 80, height: 80, bottom: '15%', left: '10%', background: '#6366f1', animationDuration: '5s' },
    { width: 30, height: 30, top: '50%', right: '5%', background: '#c4b5fd', animationDuration: '2.5s' },
    { width: 50, height: 50, bottom: '30%', right: '15%', background: '#7c3aed', animationDuration: '3.5s' },
    { width: 25, height: 25, top: '70%', left: '25%', background: '#a78bfa', animationDuration: '2s' },
  ];

  return (
    <div className="min-h-screen bg-white font-sans overflow-x-hidden">

      {/* ── NAVBAR ─────────────────────────────────────────────────────── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0f1b2d]/95 backdrop-blur-md shadow-xl shadow-black/20'
            : 'bg-[#0f1b2d]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-1.5 rounded-lg">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-bold text-lg tracking-tight">
                College Submission Hub
              </span>
            </div>

            {/* Desktop nav links */}
            <div className="hidden md:flex items-center space-x-10">
              <NavLink label="Home" href="#home" />
              <NavLink label="About" href="#about" />
              <NavLink label="Contact" href="#contact" />
            </div>

            {/* CTA buttons */}
            <div className="hidden md:flex items-center space-x-3">
              {/* LOGIN button */}
              <Link
                href="/login"
                className="relative px-5 py-2 rounded-full text-sm font-semibold text-white transition-all duration-300
                  bg-gradient-to-r from-indigo-600 to-purple-600
                  shadow-[0_0_0_3px_rgba(99,102,241,0.35)]
                  hover:shadow-[0_0_0_5px_rgba(99,102,241,0.5),0_4px_20px_rgba(99,102,241,0.5)]
                  hover:scale-105 hover:brightness-110 active:scale-95"
              >
                Login
              </Link>
              {/* SIGN UP button */}
              <Link
                href="/signup"
                className="relative px-5 py-2 rounded-full text-sm font-semibold text-white transition-all duration-300
                  bg-gradient-to-r from-purple-600 to-indigo-600
                  border-2 border-purple-400/60
                  shadow-[0_0_0_3px_rgba(139,92,246,0.35)]
                  hover:shadow-[0_0_0_5px_rgba(139,92,246,0.5),0_4px_20px_rgba(139,92,246,0.5)]
                  hover:scale-105 hover:brightness-110 active:scale-95"
              >
                Sign Up
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-400 ${
            mobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-6 pb-5 pt-2 space-y-4 border-t border-white/10">
            {['Home', 'About', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileOpen(false)}
                className="block text-gray-300 hover:text-white font-medium transition-colors"
              >
                {item}
              </a>
            ))}
            <div className="flex space-x-3 pt-2">
              <Link
                href="/login"
                className="flex-1 text-center py-2 rounded-full text-sm font-semibold text-white
                  bg-gradient-to-r from-indigo-600 to-purple-600
                  shadow-[0_0_0_3px_rgba(99,102,241,0.35)]
                  hover:shadow-[0_0_0_5px_rgba(99,102,241,0.5)]"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="flex-1 text-center py-2 rounded-full text-sm font-semibold text-white
                  bg-gradient-to-r from-purple-600 to-indigo-600
                  border-2 border-purple-400/60
                  shadow-[0_0_0_3px_rgba(139,92,246,0.35)]
                  hover:shadow-[0_0_0_5px_rgba(139,92,246,0.5)]"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* ── HERO SECTION ───────────────────────────────────────────────── */}
      <section
        id="home"
        className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 pt-16 overflow-hidden"
      >
        {/* Animated background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-200 rounded-full opacity-30 animate-blob" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-200 rounded-full opacity-30 animate-blob animation-delay-2000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-blue-200 rounded-full opacity-20 animate-blob animation-delay-4000" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center py-20">

            {/* Left text */}
            <div
              className={`transition-all duration-1000 ${
                heroVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'
              }`}
            >
              <div className="inline-flex items-center space-x-2 bg-indigo-100 text-indigo-700 rounded-full px-4 py-1.5 text-sm font-semibold mb-6">
                <Zap className="w-4 h-4" />
                <span>Academic Management System</span>
              </div>

              <h1 className="text-5xl lg:text-6xl font-black text-gray-900 leading-tight mb-6">
                Welcome to{' '}
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  College
                </span>
                <br />
                <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  Submission Hub
                </span>
              </h1>

              <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-lg">
                Submit your assignments and projects digitally in a structured and
                secure academic system. Empowering students and teachers alike.
              </p>

              <div className="flex flex-wrap gap-4">
                {/* Hero Login button */}
                <Link
                  href="/login"
                  className="group inline-flex items-center space-x-2 px-7 py-3.5 rounded-full text-base font-bold text-white
                    bg-gradient-to-r from-indigo-600 to-purple-600
                    shadow-[0_0_0_4px_rgba(99,102,241,0.3)]
                    hover:shadow-[0_0_0_6px_rgba(99,102,241,0.5),0_8px_30px_rgba(99,102,241,0.5)]
                    hover:scale-105 transition-all duration-300 active:scale-95"
                >
                  <span>Login</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                {/* Hero Sign Up button */}
                <Link
                  href="/signup"
                  className="group inline-flex items-center space-x-2 px-7 py-3.5 rounded-full text-base font-bold text-white
                    bg-gradient-to-r from-purple-600 to-indigo-600
                    border-2 border-purple-400/50
                    shadow-[0_0_0_4px_rgba(139,92,246,0.3)]
                    hover:shadow-[0_0_0_6px_rgba(139,92,246,0.5),0_8px_30px_rgba(139,92,246,0.5)]
                    hover:scale-105 transition-all duration-300 active:scale-95"
                >
                  <span>Sign Up</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Trust badges */}
              <div className="flex items-center space-x-6 mt-10">
                {[
                  { icon: CheckCircle, text: 'Free to use' },
                  { icon: Shield, text: 'Secure platform' },
                  { icon: Clock, text: 'Always available' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center space-x-1.5 text-gray-500 text-sm">
                    <Icon className="w-4 h-4 text-indigo-500" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right illustration */}
            <div
              className={`relative flex justify-center items-center transition-all duration-1000 delay-300 ${
                heroVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-16'
              }`}
            >
              {/* Floating ring */}
              <div className="absolute w-80 h-80 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 animate-spin-slow" />
              <div className="absolute w-64 h-64 rounded-full border-2 border-dashed border-indigo-300 animate-spin-reverse" />

              <div className="relative z-10">
                <Image
                  src="/images/hero-student.png"
                  alt="Student studying"
                  width={400}
                  height={400}
                  className="w-full h-auto max-w-[400px] object-contain drop-shadow-2xl animate-float"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating cards */}
              <div className="absolute top-4 right-0 bg-white rounded-xl shadow-lg p-3 flex items-center space-x-2 animate-float-delay border border-gray-100">
                <div className="bg-green-100 p-1.5 rounded-lg">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-800">Assignment Submitted!</p>
                  <p className="text-xs text-gray-500">Data Structures Lab</p>
                </div>
              </div>

              <div className="absolute bottom-8 left-0 bg-white rounded-xl shadow-lg p-3 flex items-center space-x-2 animate-float border border-gray-100">
                <div className="bg-yellow-100 p-1.5 rounded-lg">
                  <Award className="w-4 h-4 text-yellow-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-800">Grade: 92/100</p>
                  <p className="text-xs text-gray-500">Excellent work!</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
          <span className="text-gray-400 text-xs mb-1">Scroll</span>
          <ChevronDown className="w-5 h-5 text-gray-400" />
        </div>
      </section>

      {/* ── STATS STRIP ────────────────────────────────────────────────── */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 py-12">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {[
            { value: 5000, suffix: '+', label: 'Students' },
            { value: 200, suffix: '+', label: 'Teachers' },
            { value: 12000, suffix: '+', label: 'Submissions' },
            { value: 98, suffix: '%', label: 'Satisfaction' },
          ].map(({ value, suffix, label }) => (
            <div key={label}>
              <div className="text-4xl font-black mb-1">
                <AnimatedCounter target={value} suffix={suffix} />
              </div>
              <p className="text-indigo-200 text-sm font-medium">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES (About anchor) ─────────────────────────────────────── */}
      <section id="about" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-indigo-100 text-indigo-700 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
              <Globe className="w-4 h-4" />
              <span>Why Choose Us</span>
            </div>
            <h2 className="text-4xl font-black text-gray-900 mb-4">
              Everything you need in{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                one place
              </span>
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              A complete academic ecosystem designed for modern colleges — fast,
              secure, and built for everyone.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={GraduationCap}
              title="For Students"
              description="Submit coursework easily and track your submission status. Get notified when grades are posted and never miss a deadline."
              color="bg-gradient-to-br from-indigo-500 to-purple-600"
              delay="0ms"
            />
            <FeatureCard
              icon={Users}
              title="For Teachers"
              description="Manage multiple batches and evaluate submissions efficiently. Create assignments, set deadlines, and provide feedback with ease."
              color="bg-gradient-to-br from-purple-500 to-pink-500"
              delay="100ms"
            />
            <FeatureCard
              icon={Shield}
              title="Secure & Reliable"
              description="Built with structured workflows and secure authentication. Your data is safe with role-based access and email verification."
              color="bg-gradient-to-br from-teal-500 to-cyan-500"
              delay="200ms"
            />
            <FeatureCard
              icon={Clock}
              title="Real-Time Notifications"
              description="Instant alerts for assignment creation, submissions, and grades. Stay updated across every step of the academic workflow."
              color="bg-gradient-to-br from-orange-500 to-red-500"
              delay="300ms"
            />
            <FeatureCard
              icon={FileText}
              title="Smart Grading"
              description="Assign marks, add detailed feedback, and track average performance. The system handles graded vs ungraded automatically."
              color="bg-gradient-to-br from-green-500 to-emerald-500"
              delay="400ms"
            />
            <FeatureCard
              icon={Award}
              title="Performance Analytics"
              description="Beautiful dashboards with charts for both students and teachers. Track completion rates, averages, and pending tasks at a glance."
              color="bg-gradient-to-br from-blue-500 to-indigo-500"
              delay="500ms"
            />
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ────────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">
              How It{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Works
              </span>
            </h2>
            <p className="text-gray-500">Three simple steps to get started</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-7 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-indigo-300 to-purple-300" />
            <StepCard number="1" title="Sign Up" description="Create your account as a student or teacher and verify your email." delay="0ms" />
            <StepCard number="2" title="Get Started" description="Students view assignments; teachers create and manage coursework." delay="150ms" />
            <StepCard number="3" title="Track Progress" description="Submit, grade, and get notified — all in one unified dashboard." delay="300ms" />
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ────────────────────────────────────────────────── */}
      <section className="py-24 bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">
              Loved by{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                educators & students
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Priya Sharma',
                role: 'Student, CS Dept.',
                quote: 'Submission Hub made my academic life so much easier. No more email attachments!',
                avatar: 'PS',
                color: 'from-indigo-400 to-purple-500',
              },
              {
                name: 'Prof. Ramesh Kumar',
                role: 'Teacher, EE Dept.',
                quote: 'I can now manage all submissions and grades from a single, clean dashboard.',
                avatar: 'RK',
                color: 'from-purple-400 to-pink-500',
              },
              {
                name: 'Ayesha Malik',
                role: 'Student, Civil Eng.',
                quote: 'The notification system is brilliant. I always know when a new assignment is posted.',
                avatar: 'AM',
                color: 'from-teal-400 to-cyan-500',
              },
            ].map(({ name, role, quote, avatar, color }) => (
              <div
                key={name}
                className="bg-white rounded-2xl p-7 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
              >
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">"{quote}"</p>
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${color} flex items-center justify-center text-white text-sm font-bold`}
                  >
                    {avatar}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{name}</p>
                    <p className="text-gray-500 text-xs">{role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600 relative overflow-hidden">
        {particles.map((p, i) => (
          <Particle
            key={i}
            style={{
              width: p.width,
              height: p.height,
              top: p.top,
              left: (p as any).left,
              right: (p as any).right,
              bottom: (p as any).bottom,
              background: p.background,
              animationDuration: p.animationDuration,
            }}
          />
        ))}
        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl font-black text-white mb-4">
            Ready to transform your college experience?
          </h2>
          <p className="text-indigo-200 mb-8 text-lg">
            Join thousands of students and teachers already using Submission Hub.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="/signup"
              className="inline-flex items-center space-x-2 px-8 py-3.5 rounded-full text-base font-bold text-indigo-700 bg-white
                shadow-[0_0_0_4px_rgba(255,255,255,0.3)]
                hover:shadow-[0_0_0_6px_rgba(255,255,255,0.5),0_8px_30px_rgba(0,0,0,0.2)]
                hover:scale-105 transition-all duration-300"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center px-8 py-3.5 rounded-full text-base font-bold text-white
                border-2 border-white/50
                hover:bg-white/10 hover:border-white
                hover:scale-105 transition-all duration-300"
            >
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* ── CONTACT SECTION ─────────────────────────────────────────────── */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-indigo-100 text-indigo-700 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
              <Mail className="w-4 h-4" />
              <span>Get In Touch</span>
            </div>
            <h2 className="text-4xl font-black text-gray-900 mb-4">
              Contact{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Us
              </span>
            </h2>
            <p className="text-gray-500 max-w-md mx-auto">
              Have questions or need help? We're always here to assist you.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Let's talk!</h3>
                <p className="text-gray-500 leading-relaxed">
                  Whether you're a student needing help or an institution wanting to
                  onboard — reach out and we'll get back to you within 24 hours.
                </p>
              </div>

              {[
                { icon: Mail, label: 'Email', value: 'support@submissionhub.edu' },
                { icon: Phone, label: 'Phone', value: '+1 (800) 123-4567' },
                { icon: MapPin, label: 'Location', value: 'New Delhi, India' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">{label}</p>
                    <p className="text-gray-800 font-semibold">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <ContactInput label="First Name" placeholder="John" />
                  <ContactInput label="Last Name" placeholder="Doe" />
                </div>
                <ContactInput label="Email" type="email" placeholder="john@college.edu" />
                <ContactInput label="Subject" placeholder="I need help with..." />
                <ContactInput label="Message" placeholder="Write your message here..." textarea />
                <button
                  className="w-full py-3.5 rounded-xl text-white font-bold text-sm
                    bg-gradient-to-r from-indigo-600 to-purple-600
                    shadow-[0_0_0_3px_rgba(99,102,241,0.25)]
                    hover:shadow-[0_0_0_5px_rgba(99,102,241,0.4),0_6px_24px_rgba(99,102,241,0.4)]
                    hover:scale-[1.02] transition-all duration-300 active:scale-100"
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────────── */}
      <footer className="bg-[#0f1b2d] text-gray-400 py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-1.5 rounded-lg">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <span className="text-white font-bold">College Submission Hub</span>
            </div>
            <p className="text-sm text-center">
              © 2026 College Submission Hub. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              {['Privacy', 'Terms', 'Support'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="hover:text-white transition-colors duration-200"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
