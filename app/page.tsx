'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Zap, Shield, Users, Leaf, MapPin, Bell, ChevronRight,
  Trophy, Globe, Accessibility, Star, ArrowRight, Activity,
  Cpu, Radio, BarChart3, MessageSquareText
} from 'lucide-react';
import { SAMPLE_MATCHES, SAMPLE_ORGANIZER_STATS } from '@/constants';
import { formatNumber } from '@/utils/formatters';

import type { Variants } from 'framer-motion';

/* ── Animation variants ───────────────────────────────────────────────────── */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

/* ── Feature cards data ───────────────────────────────────────────────────── */
const features = [
  { icon: MessageSquareText, title: 'AI Assistant', desc: 'Gemini-powered chat for navigation, food, transport & emergencies — in 10+ languages.', color: 'from-blue-500 to-cyan-500', href: '/fan' },
  { icon: Activity, title: 'Crowd Analytics', desc: 'Real-time crowd density heatmaps, queue predictions, and AI-driven crowd management.', color: 'from-violet-500 to-purple-600', href: '/organizer' },
  { icon: Shield, title: 'Security Command', desc: 'Live threat detection, incident management, emergency broadcasts, and risk assessment.', color: 'from-red-500 to-rose-600', href: '/security' },
  { icon: Leaf, title: 'Sustainability', desc: 'Track water, energy, waste, and carbon footprint with AI optimization recommendations.', color: 'from-emerald-500 to-green-600', href: '/sustainability' },
  { icon: Users, title: 'Volunteer Hub', desc: 'Task assignment, check-in, incident reporting, and AI-suggested priority management.', color: 'from-amber-500 to-orange-500', href: '/volunteer' },
  { icon: Accessibility, title: 'Accessibility', desc: 'Voice navigation, wheelchair routes, screen reader support, and inclusive stadium design.', color: 'from-pink-500 to-rose-500', href: '/accessibility' },
];

/* ── Live match card ──────────────────────────────────────────────────────── */
const liveMatch = SAMPLE_MATCHES[0];
const stats = SAMPLE_ORGANIZER_STATS;

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* ── Background glow ── */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-cyan-600/8 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* ── Navigation ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-xl" role="navigation" aria-label="Main navigation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 focus-ring rounded-lg">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" aria-hidden="true" />
            </div>
            <span className="font-bold text-lg tracking-tight">
              Stadium<span className="gradient-text">AI</span> <span className="text-muted-foreground font-normal">2026</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {[
              { href: '/fan', label: 'Fan Portal' },
              { href: '/organizer', label: 'Organizer' },
              { href: '/security', label: 'Security' },
              { href: '/volunteer', label: 'Volunteer' },
              { href: '/sustainability', label: 'Sustainability' },
            ].map(link => (
              <Link key={link.href} href={link.href}
                className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground rounded-lg hover:bg-accent transition-all duration-200 focus-ring">
                {link.label}
              </Link>
            ))}
          </div>

          <Link href="/fan"
            className="px-4 py-2 text-sm font-semibold bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-all duration-200 btn-glow focus-ring">
            Enter Stadium
          </Link>
        </div>
      </nav>

      <main id="main-content" className="relative">
        {/* ── Hero ── */}
        <section className="pt-32 pb-24 px-4 text-center" aria-labelledby="hero-heading">
          <motion.div initial="hidden" animate="visible" className="max-w-5xl mx-auto">
            {/* Live badge */}
            <motion.div custom={0} variants={fadeUp}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-medium mb-8">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" aria-hidden="true" />
              <Radio className="w-3.5 h-3.5" aria-hidden="true" />
              LIVE · {liveMatch.homeTeam.flag} {liveMatch.homeTeam.code} {liveMatch.score?.home} – {liveMatch.score?.away} {liveMatch.awayTeam.code} {liveMatch.awayTeam.flag} · MetLife Stadium
            </motion.div>

            <motion.h1 id="hero-heading" custom={1} variants={fadeUp}
              className="text-5xl sm:text-6xl lg:text-8xl font-black tracking-tight leading-none mb-6">
              Making Every<br />
              <span className="gradient-text">Match Smarter.</span>
            </motion.h1>

            <motion.p custom={2} variants={fadeUp}
              className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              The official AI-powered operations platform for FIFA World Cup 2026 — serving fans, organizers, security, volunteers, and vendors with intelligent real-time assistance.
            </motion.p>

            <motion.div custom={3} variants={fadeUp} className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/fan"
                className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-2xl hover:opacity-90 transition-all duration-200 btn-glow shadow-xl focus-ring">
                <Trophy className="w-5 h-5" aria-hidden="true" />
                Fan Portal
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link href="/organizer"
                className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold bg-accent text-accent-foreground border border-white/10 rounded-2xl hover:bg-accent/80 transition-all duration-200 focus-ring">
                <BarChart3 className="w-5 h-5" aria-hidden="true" />
                Organizer Dashboard
              </Link>
            </motion.div>
          </motion.div>
        </section>

        {/* ── Live Stats Bar ── */}
        <section className="py-8 px-4 border-y border-white/5 bg-white/2 backdrop-blur-sm" aria-label="Live stadium statistics">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[
              { label: 'Attendance', value: formatNumber(stats.totalAttendance), sub: `of ${formatNumber(stats.stadiumCapacity)}`, icon: Users },
              { label: 'Active Alerts', value: String(stats.activeAlerts), sub: `${stats.resolvedAlerts} resolved`, icon: Bell },
              { label: 'Volunteers', value: `${stats.activeVolunteers}`, sub: `of ${stats.totalVolunteers} active`, icon: Star },
              { label: 'Avg Queue Wait', value: `${stats.avgQueueWaitMinutes}m`, sub: 'All gates', icon: Activity },
              { label: 'Public Transit', value: `${stats.publicTransportPercent}%`, sub: 'of arrivals', icon: Globe },
              { label: 'Sustainability', value: `${stats.sustainabilityScore}/100`, sub: 'AI score', icon: Leaf },
            ].map((stat, i) => (
              <motion.div key={stat.label}
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.07 }}
                className="text-center">
                <stat.icon className="w-5 h-5 mx-auto mb-2 text-muted-foreground" aria-hidden="true" />
                <p className="text-2xl font-bold tabular-nums">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
                <p className="text-xs text-muted-foreground/60">{stat.sub}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Feature Cards ── */}
        <section className="py-24 px-4" aria-labelledby="features-heading">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 id="features-heading" className="text-3xl sm:text-4xl font-bold mb-4">
                One Platform. <span className="gradient-text">Every Role.</span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                AI-powered tools tailored for every person involved in making World Cup 2026 extraordinary.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feat, i) => (
                <motion.div key={feat.title}
                  initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
                  <Link href={feat.href}
                    className="group glass-card p-6 block hover:border-white/20 transition-all duration-300 hover:scale-[1.02] focus-ring"
                    aria-label={`${feat.title}: ${feat.desc}`}>
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <feat.icon className="w-6 h-6 text-white" aria-hidden="true" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">{feat.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feat.desc}</p>
                    <div className="flex items-center gap-1 mt-4 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      Open Dashboard <ChevronRight className="w-3 h-3" aria-hidden="true" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── AI Highlight ── */}
        <section className="py-24 px-4" aria-labelledby="ai-highlight-heading">
          <div className="max-w-7xl mx-auto">
            <div className="glass-card animated-border overflow-hidden p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-6">
                  <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                  Powered by Google Gemini 2.0
                </div>
                <h2 id="ai-highlight-heading" className="text-3xl font-bold mb-4">
                  Your Intelligent Stadium <span className="gradient-text">Co-Pilot</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  StadiumAI uses Gemini's function calling to deliver structured, context-aware responses — not just chatbot replies. Ask for directions, food, emergencies, transport, or accessibility help in 10+ languages.
                </p>
                <ul className="space-y-2 text-sm" role="list">
                  {[
                    '🗺️ Step-by-step seat directions',
                    '🍔 Dietary-aware food recommendations',
                    '🚌 Real-time transport guidance',
                    '🚨 Emergency SOS with auto-dispatch',
                    '♿ Accessible route alternatives',
                    '🌍 Multilingual in 10+ languages',
                  ].map(item => (
                    <li key={item} className="flex items-center gap-2 text-muted-foreground">
                      <span aria-hidden="true">{item.slice(0, 2)}</span>
                      {item.slice(2)}
                    </li>
                  ))}
                </ul>
                <Link href="/fan"
                  className="inline-flex items-center gap-2 mt-8 px-6 py-3 font-semibold bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-all btn-glow focus-ring">
                  Try AI Assistant
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              {/* Mock chat UI */}
              <div className="glass-card p-4 space-y-3 rounded-xl" role="presentation" aria-label="AI chat preview">
                {[
                  { role: 'user', text: 'How do I get to Section 214?' },
                  { role: 'ai', text: '🗺️ From Gate A (North), take the main concourse and escalator E2 to Level 3. Follow signs for Sections 210-220. ♿ Elevator available at Column 18. ~4 min walk.' },
                  { role: 'user', text: 'Any vegetarian food nearby?' },
                  { role: 'ai', text: '🥗 Green Bowl (Level 1, Gate B side) has excellent vegetarian options — 7-min wait, rated ⭐4.7. Also try the Açaí Bowl at Samba Bites on Level 2!' },
                ].map((msg, i) => (
                  <motion.div key={i}
                    initial={{ opacity: 0, x: msg.role === 'user' ? 12 : -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 + i * 0.2 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-assistant'}>
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
                <div className="flex gap-1 pl-2">
                  <span className="typing-dot" aria-hidden="true" />
                  <span className="typing-dot" aria-hidden="true" />
                  <span className="typing-dot" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-24 px-4 text-center" aria-labelledby="cta-heading">
          <div className="max-w-3xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <MapPin className="w-12 h-12 mx-auto mb-6 text-primary" aria-hidden="true" />
              <h2 id="cta-heading" className="text-4xl font-black mb-4">
                Your Stadium. <span className="gradient-text-gold">Smarter.</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-10">
                Join 78,000+ fans, 250 volunteers, and 50 organizers making World Cup 2026 the most technologically advanced sporting event in history.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/fan" className="px-8 py-4 font-bold bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-2xl hover:opacity-90 transition-all btn-glow shadow-xl focus-ring">
                  Fan Dashboard
                </Link>
                <Link href="/organizer" className="px-8 py-4 font-bold bg-accent border border-white/10 rounded-2xl hover:bg-accent/80 transition-all focus-ring">
                  Staff Login
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-white/5 py-12 px-4" role="contentinfo">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
              <Zap className="w-3 h-3 text-white" aria-hidden="true" />
            </div>
            <span className="font-semibold text-sm">StadiumAI 2026</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Built for <strong>Hack2Skill PromptWars Virtual 2026</strong> · Powered by Google Gemini & Firebase
          </p>
          <p className="text-xs text-muted-foreground">© 2026 StadiumAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
