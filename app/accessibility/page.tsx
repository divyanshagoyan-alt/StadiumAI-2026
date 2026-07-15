'use client';

import { motion } from 'framer-motion';
import {
  Accessibility, Volume2, Keyboard, Eye, HandMetal,
  Navigation, MapPin, Phone, ChevronRight, Mic, Type
} from 'lucide-react';
import AIAssistant from '@/components/ai/AIAssistant';
import Link from 'next/link';

const accessFeatures = [
  {
    icon: Navigation,
    title: 'Wheelchair-Accessible Routes',
    desc: 'Step-free paths from all entrances to accessible seating areas, restrooms, and facilities.',
    color: 'from-blue-500 to-cyan-500',
    details: ['Level 1 accessible entrance at all 4 gates', 'Elevator at columns 18, 24, 36, 44', 'Accessible seating: Sections 110-115, 210-215'],
  },
  {
    icon: Volume2,
    title: 'Audio Assistance',
    desc: 'Audio descriptions, announcements, and hearing loop systems throughout the stadium.',
    color: 'from-violet-500 to-purple-600',
    details: ['Hearing loop in all premium areas', 'Audio description commentary on request', 'Visual alert systems at all entry points'],
  },
  {
    icon: Eye,
    title: 'Visual Accessibility',
    desc: 'High contrast mode, large text, screen reader-compatible app, and Braille signage.',
    color: 'from-amber-500 to-orange-500',
    details: ['Toggle high contrast in settings', 'Braille signs at all major waypoints', 'Guide dog relief areas at gates A and D'],
  },
  {
    icon: HandMetal,
    title: 'Sign Language Support',
    desc: 'Certified sign language interpreters and video relay services available on request.',
    color: 'from-rose-500 to-pink-600',
    details: ['BSL / ASL interpreters on-call', 'Video relay: text STADIUM to 12345', 'Dedicated interpreter booth at Section 118'],
  },
  {
    icon: Mic,
    title: 'Voice Navigation',
    desc: 'Voice-activated AI assistant for hands-free stadium navigation and information.',
    color: 'from-emerald-500 to-green-600',
    details: ['Say "Navigate to my seat" to get started', 'Works with iOS VoiceOver & Android TalkBack', 'StadiumAI responds in 10+ languages'],
  },
  {
    icon: Type,
    title: 'Large Font & High Contrast',
    desc: 'Adjust text size and colour contrast throughout the StadiumAI app for improved readability.',
    color: 'from-cyan-500 to-sky-600',
    details: ['3 font size options (default, large, XL)', 'WCAG AA contrast minimum met', 'Forced colors / Windows High Contrast supported'],
  },
];

const accessFacilities = [
  { label: 'Accessible Parking', value: '240 spaces', zone: 'Lots A & B, Level 0', emoji: '🅿️' },
  { label: 'Accessible Restrooms', value: '28 units', zone: 'All levels, every section', emoji: '🚻' },
  { label: 'Accessible Seating', value: '850 seats', zone: 'Sections 110-115, 210-215, 310', emoji: '💺' },
  { label: 'Elevators', value: '12 lifts', zone: 'Columns 18, 24, 36, 44', emoji: '🛗' },
  { label: 'Nursing Rooms', value: '4 rooms', zone: 'Near gates A, B, C, D', emoji: '🤱' },
  { label: 'Medical Assistance', value: '3 centres', zone: 'Level 1 sections 108, 210, 320', emoji: '🏥' },
];

export default function AccessibilityPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 right-0 w-80 h-80 bg-pink-600/8 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-8" id="main-content">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-4">
            <Accessibility className="w-4 h-4" aria-hidden="true" />
            WCAG AA Compliant
          </div>
          <h1 className="text-3xl font-black mb-3">
            Accessibility <span className="gradient-text">Hub</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            FIFA World Cup 2026 is committed to full accessibility. Every fan deserves the same incredible match-day experience.
          </p>
        </motion.div>

        {/* Emergency Accessibility Contact */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="glass-card p-5 mb-8 flex items-center justify-between gap-4" role="region" aria-label="Accessibility support contact">
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-blue-400" aria-hidden="true" />
            <div>
              <p className="font-semibold text-sm">Accessibility Support Line</p>
              <p className="text-xs text-muted-foreground">Available from gate open to 2 hours after match end</p>
            </div>
          </div>
          <a href="tel:18005TADIAN" aria-label="Call accessibility support: 1-800-STADIUM"
            className="px-4 py-2 text-sm font-semibold bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors focus-ring">
            1-800-STADIUM
          </a>
        </motion.div>

        {/* Accessibility Features */}
        <section aria-label="Accessibility features" className="mb-10">
          <h2 className="text-xl font-bold mb-6">Accessibility Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {accessFeatures.map((feat, i) => (
              <motion.div key={feat.title}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="glass-card p-6 hover:border-white/20 transition-all duration-200"
                role="article" aria-label={feat.title}>
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${feat.color} flex items-center justify-center mb-4`}>
                  <feat.icon className="w-5 h-5 text-white" aria-hidden="true" />
                </div>
                <h3 className="font-semibold mb-2">{feat.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{feat.desc}</p>
                <ul className="space-y-1" role="list">
                  {feat.details.map(d => (
                    <li key={d} className="text-xs text-muted-foreground flex items-start gap-1.5">
                      <ChevronRight className="w-3 h-3 shrink-0 mt-0.5 text-primary" aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Accessible Facilities */}
        <section aria-label="Accessible facilities at the stadium">
          <h2 className="text-xl font-bold mb-6">Accessible Facilities</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {accessFacilities.map((fac, i) => (
              <motion.div key={fac.label}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="glass-card p-4 text-center hover:border-white/20 transition-all"
                role="article" aria-label={`${fac.label}: ${fac.value} — ${fac.zone}`}>
                <p className="text-3xl mb-2" aria-hidden="true">{fac.emoji}</p>
                <p className="font-bold text-lg tabular-nums">{fac.value}</p>
                <p className="text-xs font-medium mt-0.5">{fac.label}</p>
                <p className="text-xs text-muted-foreground mt-1">{fac.zone}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Keyboard Nav hint */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="mt-10 glass-card p-5 flex items-center gap-4" role="note">
          <Keyboard className="w-6 h-6 text-muted-foreground shrink-0" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium">Keyboard Navigation</p>
            <p className="text-xs text-muted-foreground">Tab through all interactive elements. Press Enter or Space to activate. Escape closes modals. All focus states are clearly visible.</p>
          </div>
        </motion.div>
      </div>

      <AIAssistant defaultOpen={false} role="fan" />
    </div>
  );
}
