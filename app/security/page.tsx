'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Shield, AlertTriangle, Radio, Eye, Siren, Clock,
  TrendingUp, MapPin, ChevronRight, Activity, Users
} from 'lucide-react';
import { SAMPLE_ALERTS, SAMPLE_CROWD_DATA, DENSITY_COLORS, SEVERITY_COLORS } from '@/constants';
import { timeAgo, formatNumber } from '@/utils/formatters';
import AIAssistant from '@/components/ai/AIAssistant';

const incidentTimeline = [
  { id: 'it1', time: '19:42', type: 'medical', desc: 'Medical team dispatched to Section 114', status: 'active', color: 'text-orange-400 bg-orange-500/20' },
  { id: 'it2', time: '19:34', type: 'crowd', desc: 'East Gate density exceeded 90% threshold — redirect initiated', status: 'resolved', color: 'text-amber-400 bg-amber-500/20' },
  { id: 'it3', time: '19:21', type: 'operational', desc: 'Parking Lot B redirection activated via digital signage', status: 'resolved', color: 'text-blue-400 bg-blue-500/20' },
  { id: 'it4', time: '18:55', type: 'weather', desc: 'Thunderstorm advisory — roof closure procedure started', status: 'resolved', color: 'text-violet-400 bg-violet-500/20' },
  { id: 'it5', time: '18:30', type: 'security', desc: 'Unauthorized access attempt at Press Gate — neutralized', status: 'resolved', color: 'text-red-400 bg-red-500/20' },
];

const riskZones = [
  { zone: 'East Entrance', risk: 'critical', score: 87, reason: 'Overcapacity at 93%' },
  { zone: 'Parking Lot B', risk: 'high', score: 72, reason: '96% occupancy, bottleneck risk' },
  { zone: 'Food Court L1', risk: 'medium', score: 48, reason: 'High density, minor flow issues' },
  { zone: 'North Entrance', risk: 'low', score: 24, reason: 'Operating normally' },
  { zone: 'Lower Bowl', risk: 'low', score: 18, reason: 'Normal game-time occupancy' },
];

export default function SecurityPage() {
  const [broadcastText, setBroadcastText] = useState('');
  const [broadcastSent, setBroadcastSent] = useState(false);

  const handleBroadcast = () => {
    if (!broadcastText.trim()) return;
    setBroadcastSent(true);
    setTimeout(() => { setBroadcastSent(false); setBroadcastText(''); }, 3000);
  };

  const activeAlerts = SAMPLE_ALERTS.filter(a => a.isActive);

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/6 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-8" id="main-content">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Shield className="w-5 h-5 text-red-400" aria-hidden="true" />
              <span className="text-sm font-medium text-red-400 uppercase tracking-widest">Security Command</span>
            </div>
            <h1 className="text-3xl font-black">Security <span className="gradient-text">Dashboard</span></h1>
          </div>
          <div className="flex items-center gap-2">
            <span className="badge-critical alert-pulse">{activeAlerts.length} Critical</span>
          </div>
        </div>

        {/* Active Alerts Banner */}
        {activeAlerts.filter(a => a.severity === 'critical').map(alert => (
          <motion.div key={alert.id}
            initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
            className="bg-red-500/10 border border-red-500/40 rounded-2xl p-4 mb-6 flex items-start gap-3 alert-pulse"
            role="alert" aria-live="assertive" aria-atomic="true">
            <Siren className="w-5 h-5 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold text-red-400">{alert.title}</p>
              <p className="text-sm text-muted-foreground">{alert.message}</p>
              <p className="text-xs text-muted-foreground/60 mt-1">{timeAgo(alert.createdAt)}</p>
            </div>
          </motion.div>
        ))}

        {/* Stats */}
        <section aria-label="Security metrics" className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Active Alerts', value: String(activeAlerts.length), icon: AlertTriangle, color: 'text-red-400' },
            { label: 'Zones Monitored', value: '10', icon: Eye, color: 'text-blue-400' },
            { label: 'Security Personnel', value: '64', icon: Users, color: 'text-violet-400' },
            { label: 'Avg Response Time', value: '3.2m', icon: Clock, color: 'text-emerald-400' },
          ].map((s, i) => (
            <motion.div key={s.label}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="stat-card" role="article" aria-label={`${s.label}: ${s.value}`}>
              <s.icon className={`w-5 h-5 mb-3 ${s.color}`} aria-hidden="true" />
              <p className="text-2xl font-black tabular-nums">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </motion.div>
          ))}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* AI Risk Assessment */}
          <section className="glass-card p-6" aria-label="AI risk assessment by zone">
            <h2 className="font-semibold mb-4 flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary" aria-hidden="true" />
              AI Risk Assessment
            </h2>
            <div className="space-y-3" role="list">
              {riskZones.map((zone, i) => {
                const colors = DENSITY_COLORS[zone.risk as keyof typeof DENSITY_COLORS];
                return (
                  <motion.div key={zone.zone} role="listitem"
                    initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.08 }}
                    className={`rounded-xl p-3 border ${colors.border} ${colors.bg}`}
                    aria-label={`${zone.zone}: ${zone.risk} risk — ${zone.reason}`}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <MapPin className={`w-3.5 h-3.5 ${colors.text}`} aria-hidden="true" />
                        <p className="text-sm font-medium">{zone.zone}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-bold ${colors.text}`}>Risk: {zone.score}/100</span>
                        <span className={`text-xs font-bold uppercase ${colors.text}`}>{zone.risk}</span>
                      </div>
                    </div>
                    <div className="w-full bg-black/20 rounded-full h-1.5 mb-1"
                      role="progressbar" aria-valuenow={zone.score} aria-valuemin={0} aria-valuemax={100}>
                      <div className="h-1.5 rounded-full" style={{ width: `${zone.score}%`, backgroundColor: colors.hex }} />
                    </div>
                    <p className="text-xs text-muted-foreground">{zone.reason}</p>
                  </motion.div>
                );
              })}
            </div>
          </section>

          {/* Emergency Broadcast */}
          <section className="glass-card p-6" aria-label="Emergency broadcast system">
            <h2 className="font-semibold mb-4 flex items-center gap-2">
              <Radio className="w-4 h-4 text-red-400" aria-hidden="true" />
              Emergency Broadcast
            </h2>
            <div className="space-y-3">
              {/* Quick broadcast presets */}
              <div className="grid grid-cols-1 gap-2" role="group" aria-label="Quick broadcast presets">
                {[
                  { label: '⚠️ Crowd Redirection', msg: 'East Gate is temporarily at capacity. Please proceed to North or West gates. Staff are ready to assist.' },
                  { label: '🚨 Medical Emergency', msg: 'Medical team responding to Section 114. Please remain in your seats and clear the aisles.' },
                  { label: '🌧️ Weather Advisory', msg: 'Thunderstorm advisory in effect. Roof closure in progress. Please stay in your seats.' },
                ].map(preset => (
                  <button key={preset.label}
                    onClick={() => setBroadcastText(preset.msg)}
                    aria-label={`Use preset: ${preset.label}`}
                    className="text-left px-3 py-2 rounded-xl bg-accent/40 border border-white/5 hover:border-white/20 text-sm transition-all focus-ring">
                    {preset.label}
                  </button>
                ))}
              </div>

              <label htmlFor="broadcast-message" className="text-xs text-muted-foreground">Custom Message</label>
              <textarea
                id="broadcast-message"
                value={broadcastText}
                onChange={e => setBroadcastText(e.target.value.slice(0, 500))}
                placeholder="Type emergency broadcast message…"
                aria-describedby="broadcast-char-count"
                className="w-full bg-accent border border-white/10 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-red-500/50 resize-none h-24 transition-colors"
              />
              <p id="broadcast-char-count" className="text-xs text-muted-foreground text-right">{broadcastText.length}/500</p>

              <button onClick={handleBroadcast} disabled={!broadcastText.trim()}
                aria-label="Send emergency broadcast to all zones"
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-all focus-ring ${broadcastSent ? 'bg-emerald-600 text-white' : 'bg-red-600 hover:bg-red-700 text-white disabled:opacity-40 disabled:cursor-not-allowed'}`}>
                {broadcastSent ? '✅ Broadcast Sent to All Zones' : '📢 BROADCAST TO ALL ZONES'}
              </button>
            </div>
          </section>
        </div>

        {/* Incident Timeline */}
        <section className="glass-card p-6" aria-label="Incident timeline">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary" aria-hidden="true" />
            Incident Timeline
          </h2>
          <div className="relative" role="list">
            <div className="absolute left-5 top-0 bottom-0 w-px bg-white/10" aria-hidden="true" />
            <div className="space-y-4">
              {incidentTimeline.map((item, i) => (
                <motion.div key={item.id} role="listitem"
                  initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.08 }}
                  className="flex items-start gap-4 relative">
                  <div className={`w-10 h-10 rounded-full ${item.color} flex items-center justify-center shrink-0 z-10 border border-current/20`} aria-hidden="true">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div className="flex-1 bg-accent/30 rounded-xl p-3">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium">{item.desc}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full ml-2 shrink-0 ${item.status === 'active' ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                        {item.status}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{item.time} EST</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <AIAssistant defaultOpen={false} role="security" />
    </div>
  );
}
