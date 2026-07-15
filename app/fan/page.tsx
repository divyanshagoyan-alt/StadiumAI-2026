'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Ticket, MapPin, Utensils, Car, Accessibility, Phone,
  Bell, Star, Clock, Navigation, Wifi, ChevronRight,
  QrCode, MessageSquareText, Zap, Activity
} from 'lucide-react';
import AIAssistant from '@/components/ai/AIAssistant';
import { SAMPLE_MATCHES, SAMPLE_TRANSPORT, SAMPLE_FOOD_VENDORS, SAMPLE_QUEUES } from '@/constants';
import { formatTime, formatDate, occupancyColor } from '@/utils/formatters';

const liveMatch = SAMPLE_MATCHES[0];

// Mock fan ticket
const myTicket = {
  matchName: `${liveMatch.homeTeam.name} vs ${liveMatch.awayTeam.name}`,
  section: '214', row: 'G', seat: '22', gate: 'A',
  qrData: 'TICKET-2026-M1-S214-G22',
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07 } }),
};

export default function FanDashboardPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'navigate' | 'food' | 'transport'>('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Star },
    { id: 'navigate', label: 'Navigate', icon: Navigation },
    { id: 'food', label: 'Food & Drink', icon: Utensils },
    { id: 'transport', label: 'Transport', icon: Car },
  ] as const;

  return (
    <div className="min-h-screen bg-background">
      {/* Background glows */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/8 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-600/8 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 py-8" id="main-content">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Zap className="w-5 h-5 text-primary" aria-hidden="true" />
              <span className="text-sm font-medium text-muted-foreground">StadiumAI 2026</span>
            </div>
            <h1 className="text-3xl font-black">Fan <span className="gradient-text">Dashboard</span></h1>
            <p className="text-muted-foreground mt-1">Welcome back, Alex 👋 — Enjoy the match!</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-medium">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" aria-hidden="true" />
              LIVE MATCH
            </div>
          </div>
        </motion.div>

        {/* Live Match Card */}
        <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible"
          className="glass-card p-6 mb-6 animated-border" role="region" aria-label="Live match score">
          <div className="flex items-center justify-between">
            <div className="text-center flex-1">
              <p className="text-4xl mb-1" aria-hidden="true">{liveMatch.homeTeam.flag}</p>
              <p className="font-bold text-lg">{liveMatch.homeTeam.code}</p>
              <p className="text-sm text-muted-foreground">{liveMatch.homeTeam.name}</p>
            </div>
            <div className="text-center px-6">
              <p className="text-5xl font-black tabular-nums gradient-text" aria-label={`Score: ${liveMatch.score?.home} to ${liveMatch.score?.away}`}>
                {liveMatch.score?.home} – {liveMatch.score?.away}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Quarter-Final • 67'</p>
              <div className="flex items-center gap-1.5 justify-center mt-2">
                <Activity className="w-3.5 h-3.5 text-red-400 animate-pulse" aria-hidden="true" />
                <span className="text-xs text-red-400 font-semibold">LIVE</span>
              </div>
            </div>
            <div className="text-center flex-1">
              <p className="text-4xl mb-1" aria-hidden="true">{liveMatch.awayTeam.flag}</p>
              <p className="font-bold text-lg">{liveMatch.awayTeam.code}</p>
              <p className="text-sm text-muted-foreground">{liveMatch.awayTeam.name}</p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" aria-hidden="true" /> MetLife Stadium, NJ</span>
            <span>{liveMatch.round}</span>
            <span>{formatDate(liveMatch.kickoffTime)} · {formatTime(liveMatch.kickoffTime)}</span>
          </div>
        </motion.div>

        {/* Digital Ticket */}
        <motion.div custom={1} variants={fadeUp} initial="hidden" animate="visible"
          className="glass-card p-6 mb-6" role="region" aria-label="Digital match ticket">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <QrCode className="w-5 h-5 text-primary" aria-hidden="true" />
              <h2 className="font-semibold">Digital Ticket</h2>
            </div>
            <span className="badge-success">Valid</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Section', value: myTicket.section },
              { label: 'Row', value: myTicket.row },
              { label: 'Seat', value: myTicket.seat },
              { label: 'Gate', value: myTicket.gate },
            ].map(item => (
              <div key={item.label} className="bg-accent/50 rounded-xl p-3 text-center">
                <p className="text-2xl font-black tabular-nums">{item.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{item.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">{myTicket.matchName}</p>
              <p className="text-xs text-muted-foreground">{liveMatch.stadium.name}</p>
            </div>
            <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center" aria-label="QR Code for ticket verification">
              <QrCode className="w-10 h-10 text-gray-900" aria-hidden="true" />
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 overflow-x-auto" role="tablist" aria-label="Dashboard sections">
          {tabs.map(tab => (
            <button key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 focus-ring ${activeTab === tab.id ? 'bg-primary/10 text-primary border border-primary/20' : 'text-muted-foreground hover:text-foreground hover:bg-accent'}`}>
              <tab.icon className="w-4 h-4" aria-hidden="true" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Panels */}
        <div role="tabpanel" id={`panel-${activeTab}`} aria-label={`${activeTab} panel`}>

          {/* Overview */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Quick links */}
              {[
                { icon: MapPin, label: 'My Seat', sub: `Section ${myTicket.section}, Row ${myTicket.row}`, color: 'from-blue-500 to-cyan-500', action: () => setActiveTab('navigate') },
                { icon: Utensils, label: 'Food & Drink', sub: 'Nearest vendors + wait times', color: 'from-amber-500 to-orange-500', action: () => setActiveTab('food') },
                { icon: Car, label: 'Parking', sub: 'Lot A — Space A-204', color: 'from-violet-500 to-purple-600', action: () => setActiveTab('transport') },
                { icon: Accessibility, label: 'Accessible Routes', sub: 'Elevator & wheelchair paths', color: 'from-pink-500 to-rose-500', action: () => {} },
                { icon: Phone, label: 'Emergency', sub: 'Stadium security · 911', color: 'from-red-500 to-red-600', action: () => {} },
                { icon: Bell, label: 'Notifications', sub: '3 new match updates', color: 'from-emerald-500 to-green-600', action: () => {} },
              ].map((item, i) => (
                <motion.button key={item.label}
                  custom={i} variants={fadeUp} initial="hidden" animate="visible"
                  onClick={item.action}
                  className="glass-card p-5 text-left hover:border-white/20 hover:scale-[1.02] transition-all duration-200 w-full focus-ring"
                  aria-label={`${item.label}: ${item.sub}`}>
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-3`}>
                    <item.icon className="w-5 h-5 text-white" aria-hidden="true" />
                  </div>
                  <p className="font-semibold text-sm">{item.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.sub}</p>
                  <ChevronRight className="w-4 h-4 text-muted-foreground mt-2" aria-hidden="true" />
                </motion.button>
              ))}

              {/* Queue status */}
              <motion.div custom={6} variants={fadeUp} initial="hidden" animate="visible"
                className="glass-card p-5 md:col-span-2 lg:col-span-3" role="region" aria-label="Gate queue status">
                <h2 className="font-semibold mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" aria-hidden="true" />
                  Gate Queue Status
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {SAMPLE_QUEUES.map(q => (
                    <div key={q.gateId} className="bg-accent/40 rounded-xl p-3">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-xs font-medium">{q.gateName}</p>
                        <span className={`text-xs font-bold tabular-nums ${q.estimatedWaitMinutes > 20 ? 'text-red-400' : q.estimatedWaitMinutes > 10 ? 'text-amber-400' : 'text-emerald-400'}`}>
                          ~{q.estimatedWaitMinutes}m
                        </span>
                      </div>
                      <div className="w-full bg-accent rounded-full h-1.5" role="progressbar"
                        aria-valuenow={Math.min(q.currentLength / 6, 100)}
                        aria-valuemin={0} aria-valuemax={100}
                        aria-label={`${q.gateName} queue: ${q.estimatedWaitMinutes} minute wait`}>
                        <div className={`h-1.5 rounded-full transition-all duration-700 ${q.estimatedWaitMinutes > 20 ? 'bg-red-500' : q.estimatedWaitMinutes > 10 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                          style={{ width: `${Math.min((q.currentLength / 600) * 100, 100)}%` }} />
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{q.currentLength} in queue</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          )}

          {/* Navigate */}
          {activeTab === 'navigate' && (
            <div className="space-y-4">
              <div className="glass-card p-6" role="region" aria-label="Stadium navigation">
                <h2 className="font-semibold mb-4 flex items-center gap-2">
                  <Navigation className="w-5 h-5 text-primary" aria-hidden="true" />
                  Getting to Your Seat
                </h2>
                <div className="bg-accent/40 rounded-xl p-4 mb-4">
                  <p className="text-sm font-medium mb-2">📍 Your Destination: Section 214, Row G, Seat 22</p>
                  <div className="space-y-3 mt-4">
                    {[
                      { step: '1', text: 'Enter through Gate A (North)', time: '0 min', icon: '🚶' },
                      { step: '2', text: 'Walk straight through the North Concourse', time: '2 min', icon: '↑' },
                      { step: '3', text: 'Take Escalator E2 to Level 3 (Upper Deck)', time: '1 min', icon: '⬆️' },
                      { step: '4', text: 'Follow signs for Sections 210–220 (East)', time: '1 min', icon: '➡️' },
                      { step: '5', text: 'Your seat is in Row G, near the aisle', time: 'Arrived!', icon: '🎯' },
                    ].map(step => (
                      <div key={step.step} className="flex items-start gap-3">
                        <div className="w-7 h-7 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold shrink-0" aria-hidden="true">
                          {step.step}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm">{step.icon} {step.text}</p>
                          <p className="text-xs text-muted-foreground">{step.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-accent/40 rounded-xl p-3">
                    <p className="text-xs text-muted-foreground mb-1">Accessible Route</p>
                    <p className="text-sm font-medium">♿ Elevator at Column 18</p>
                    <p className="text-xs text-muted-foreground">Level 1 → Level 3</p>
                  </div>
                  <div className="bg-accent/40 rounded-xl p-3">
                    <p className="text-xs text-muted-foreground mb-1">WiFi Zone</p>
                    <p className="text-sm font-medium"><Wifi className="w-3.5 h-3.5 inline mr-1" aria-hidden="true" />Section 200s</p>
                    <p className="text-xs text-muted-foreground">StadiumAI-Guest</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Food */}
          {activeTab === 'food' && (
            <div className="space-y-4">
              {SAMPLE_FOOD_VENDORS.map((vendor, i) => (
                <motion.div key={vendor.id}
                  custom={i} variants={fadeUp} initial="hidden" animate="visible"
                  className="glass-card p-5" role="region" aria-label={`${vendor.name} vendor`}>
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-semibold">{vendor.name}</p>
                      <p className="text-xs text-muted-foreground">Zone {vendor.zone} · Level {vendor.level}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-amber-400">⭐ {vendor.rating}</p>
                      <p className={`text-xs font-medium mt-0.5 ${vendor.currentWaitMinutes > 15 ? 'text-red-400' : vendor.currentWaitMinutes > 8 ? 'text-amber-400' : 'text-emerald-400'}`}>
                        ~{vendor.currentWaitMinutes}m wait
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {vendor.accessibilityFriendly && <span className="badge-info">♿ Accessible</span>}
                    <span className={`text-xs px-2 py-0.5 rounded-full ${vendor.type === 'healthy' ? 'bg-emerald-500/20 text-emerald-400' : vendor.type === 'local' ? 'bg-violet-500/20 text-violet-400' : 'bg-amber-500/20 text-amber-400'} border border-current/30`}>{vendor.type.replace('_', ' ')}</span>
                  </div>
                  <div className="space-y-2">
                    {vendor.items.map(item => (
                      <div key={item.id} className="flex items-center justify-between bg-accent/40 rounded-lg px-3 py-2">
                        <div>
                          <p className="text-sm font-medium">{item.name}</p>
                          <div className="flex gap-1.5 mt-0.5">
                            {item.isVegetarian && <span className="text-xs text-emerald-400">🥬 Veg</span>}
                            {item.isVegan && <span className="text-xs text-emerald-400">🌱 Vegan</span>}
                            {item.isHalal && <span className="text-xs text-blue-400">☪️ Halal</span>}
                            {item.isGlutenFree && <span className="text-xs text-amber-400">GF</span>}
                            {item.calories && <span className="text-xs text-muted-foreground">{item.calories} cal</span>}
                          </div>
                        </div>
                        <p className="font-bold text-sm">${item.price}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Transport */}
          {activeTab === 'transport' && (
            <div className="space-y-3">
              <div className="glass-card p-5 mb-4" role="region" aria-label="Parking information">
                <h2 className="font-semibold mb-3 flex items-center gap-2"><Car className="w-4 h-4 text-primary" aria-hidden="true" />Your Parking</h2>
                <div className="bg-accent/40 rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <p className="font-medium">Parking Lot A — Space A-204</p>
                    <p className="text-sm text-muted-foreground">Row 3, near the North exit</p>
                    <p className="text-xs text-emerald-400 mt-1">♿ Accessible spot reserved</p>
                  </div>
                  <MapPin className="w-8 h-8 text-primary" aria-hidden="true" />
                </div>
              </div>
              {SAMPLE_TRANSPORT.map((opt, i) => (
                <motion.div key={opt.id}
                  custom={i} variants={fadeUp} initial="hidden" animate="visible"
                  className="glass-card p-4 flex items-center justify-between" role="article" aria-label={`${opt.name} transport option`}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-lg" aria-hidden="true">
                      {opt.type === 'metro' ? '🚇' : opt.type === 'bus' ? '🚌' : opt.type === 'shuttle' ? '🚐' : opt.type === 'taxi' ? '🚕' : '🚲'}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{opt.name}</p>
                      <p className="text-xs text-muted-foreground">{opt.departsFrom} → {opt.arrivesAt}</p>
                      {opt.isAccessible && <span className="text-xs text-blue-400">♿ Accessible</span>}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-sm text-emerald-400">~{opt.estimatedArrivalMinutes}m</p>
                    {opt.cost && <p className="text-xs text-muted-foreground">${opt.cost}</p>}
                    <div className={`w-16 h-1 rounded-full mt-1.5 ${occupancyColor(Math.round(opt.currentOccupancy / opt.capacity * 100)).replace('text-', 'bg-').replace('-400', '-500')}`}
                      role="progressbar"
                      aria-valuenow={Math.round(opt.currentOccupancy / opt.capacity * 100)}
                      aria-valuemin={0} aria-valuemax={100}
                      aria-label={`Capacity: ${Math.round(opt.currentOccupancy / opt.capacity * 100)}%`} />
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Floating AI Assistant */}
      <AIAssistant defaultOpen={false} role="fan" />
    </div>
  );
}
