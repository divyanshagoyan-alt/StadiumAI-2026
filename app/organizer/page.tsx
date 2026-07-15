'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3, Users, Bell, Leaf, Clock, Car, Activity,
  TrendingUp, TrendingDown, Minus, Zap, RefreshCw, ChevronDown, Bot
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, RadialBarChart, RadialBar, Cell
} from 'recharts';
import {
  SAMPLE_CROWD_DATA, SAMPLE_ALERTS, SAMPLE_AI_RECOMMENDATIONS,
  SAMPLE_ORGANIZER_STATS, SAMPLE_SUSTAINABILITY_TREND, SAMPLE_QUEUES,
  DENSITY_COLORS, SEVERITY_COLORS
} from '@/constants';
import { formatNumber, timeAgo } from '@/utils/formatters';
import AIAssistant from '@/components/ai/AIAssistant';

const stats = SAMPLE_ORGANIZER_STATS;

const attendancePct = Math.round((stats.totalAttendance / stats.stadiumCapacity) * 100);

const queueTrend = [
  { time: '15:00', avg: 8 }, { time: '16:00', avg: 12 }, { time: '17:00', avg: 22 },
  { time: '18:00', avg: 31 }, { time: '18:30', avg: 28 }, { time: '19:00', avg: 14 },
  { time: '19:30', avg: 18 }, { time: '20:00', avg: 14 },
];

const crowdTrend = [
  { time: '15:00', occupancy: 42 }, { time: '16:00', occupancy: 58 },
  { time: '17:00', occupancy: 74 }, { time: '18:00', occupancy: 88 },
  { time: '19:00', occupancy: 95 }, { time: '20:00', occupancy: 93 },
];

export default function OrganizerPage() {
  const [showRec, setShowRec] = useState(true);
  const activeAlerts = SAMPLE_ALERTS.filter(a => a.isActive);

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 right-0 w-96 h-96 bg-violet-600/8 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/8 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-8" id="main-content">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black">Organizer <span className="gradient-text">Dashboard</span></h1>
            <p className="text-muted-foreground mt-1">FIFA World Cup 2026 · MetLife Stadium · Live Operations</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" aria-hidden="true" />
              {activeAlerts.length} Active Alert{activeAlerts.length !== 1 ? 's' : ''}
            </div>
            <button aria-label="Refresh dashboard data"
              className="p-2 rounded-xl glass-card hover:bg-accent transition-colors focus-ring">
              <RefreshCw className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <section aria-label="Key performance indicators">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            {[
              { label: 'Attendance', value: formatNumber(stats.totalAttendance), sub: `${attendancePct}% capacity`, icon: Users, color: 'text-blue-400', trend: 'up' },
              { label: 'Active Alerts', value: String(stats.activeAlerts), sub: `${stats.resolvedAlerts} resolved`, icon: Bell, color: 'text-red-400', trend: 'down' },
              { label: 'Avg Queue Wait', value: `${stats.avgQueueWaitMinutes}m`, sub: 'All gates', icon: Clock, color: 'text-amber-400', trend: 'stable' },
              { label: 'Parking Occ.', value: `${stats.parkingOccupancyPercent}%`, sub: 'All lots', icon: Car, color: 'text-violet-400', trend: 'up' },
              { label: 'Public Transit', value: `${stats.publicTransportPercent}%`, sub: 'Arrivals', icon: Activity, color: 'text-cyan-400', trend: 'up' },
              { label: 'Sustainability', value: `${stats.sustainabilityScore}`, sub: 'AI score /100', icon: Leaf, color: 'text-emerald-400', trend: 'up' },
            ].map((kpi, i) => (
              <motion.div key={kpi.label}
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                className="stat-card" role="article" aria-label={`${kpi.label}: ${kpi.value}`}>
                <div className="flex items-center justify-between mb-3">
                  <kpi.icon className={`w-5 h-5 ${kpi.color}`} aria-hidden="true" />
                  {kpi.trend === 'up' && <TrendingUp className="w-3.5 h-3.5 text-emerald-400" aria-label="Trending up" />}
                  {kpi.trend === 'down' && <TrendingDown className="w-3.5 h-3.5 text-red-400" aria-label="Trending down" />}
                  {kpi.trend === 'stable' && <Minus className="w-3.5 h-3.5 text-muted-foreground" aria-label="Stable" />}
                </div>
                <p className="text-2xl font-black tabular-nums">{kpi.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{kpi.label}</p>
                <p className="text-xs text-muted-foreground/60 mt-0.5">{kpi.sub}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Crowd Trend Chart */}
          <section className="glass-card p-6" aria-label="Stadium occupancy trend chart">
            <h2 className="font-semibold mb-4 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-primary" aria-hidden="true" />
              Stadium Occupancy Today
            </h2>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={crowdTrend}>
                <defs>
                  <linearGradient id="crowdGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="time" tick={{ fill: '#6b7280', fontSize: 11 }} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} unit="%" />
                <Tooltip contentStyle={{ background: '#1a1f2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#f3f4f6' }} />
                <Area type="monotone" dataKey="occupancy" stroke="#6366f1" fill="url(#crowdGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </section>

          {/* Queue Wait Times */}
          <section className="glass-card p-6" aria-label="Gate queue wait times chart">
            <h2 className="font-semibold mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" aria-hidden="true" />
              Average Queue Wait (min)
            </h2>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={queueTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="time" tick={{ fill: '#6b7280', fontSize: 11 }} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} unit="m" />
                <Tooltip contentStyle={{ background: '#1a1f2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#f3f4f6' }} />
                <Bar dataKey="avg" radius={[4, 4, 0, 0]}>
                  {queueTrend.map((entry) => (
                    <Cell key={entry.time} fill={entry.avg > 25 ? '#ef4444' : entry.avg > 15 ? '#f59e0b' : '#10b981'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </section>
        </div>

        {/* Zone Crowd Status */}
        <section className="glass-card p-6 mb-6" aria-label="Zone-by-zone crowd density">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary" aria-hidden="true" />
            Zone Crowd Density
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {SAMPLE_CROWD_DATA.map(zone => {
              const colors = DENSITY_COLORS[zone.densityLevel];
              return (
                <div key={zone.zoneId} className={`rounded-xl p-4 border ${colors.border} ${colors.bg}`}
                  role="article" aria-label={`${zone.zoneName}: ${zone.densityPercent}% occupied, ${zone.densityLevel} density`}>
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-sm">{zone.zoneName}</p>
                    <div className="flex items-center gap-2">
                      {zone.trend === 'increasing' && <TrendingUp className="w-3.5 h-3.5 text-red-400" aria-label="Density increasing" />}
                      {zone.trend === 'decreasing' && <TrendingDown className="w-3.5 h-3.5 text-emerald-400" aria-label="Density decreasing" />}
                      {zone.trend === 'stable' && <Minus className="w-3.5 h-3.5 text-muted-foreground" aria-label="Density stable" />}
                      <span className={`text-xs font-bold ${colors.text}`}>{zone.densityPercent}%</span>
                    </div>
                  </div>
                  <div className="w-full bg-black/20 rounded-full h-2 mb-2"
                    role="progressbar" aria-valuenow={zone.densityPercent} aria-valuemin={0} aria-valuemax={100}>
                    <div className="h-2 rounded-full transition-all duration-700"
                      style={{ width: `${zone.densityPercent}%`, backgroundColor: colors.hex }} />
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{formatNumber(zone.currentCount)} / {formatNumber(zone.capacity)}</span>
                    <span className={`capitalize font-medium ${colors.text}`}>{zone.densityLevel}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Alerts + AI Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Active Alerts */}
          <section className="glass-card p-6" aria-label="Active alerts">
            <h2 className="font-semibold mb-4 flex items-center gap-2">
              <Bell className="w-4 h-4 text-red-400" aria-hidden="true" />
              Active Alerts
              <span className="badge-critical ml-auto">{activeAlerts.length}</span>
            </h2>
            <div className="space-y-3" role="list">
              {SAMPLE_ALERTS.map(alert => {
                const colors = SEVERITY_COLORS[alert.severity];
                return (
                  <div key={alert.id}
                    role="listitem"
                    aria-label={`${alert.severity} alert: ${alert.title}`}
                    className={`rounded-xl p-3 border ${colors.border} ${colors.bg} ${alert.severity === 'critical' ? 'alert-pulse' : ''}`}>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <p className={`text-sm font-semibold ${colors.text}`}>{alert.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{alert.message}</p>
                        <p className="text-xs text-muted-foreground/60 mt-1">{timeAgo(alert.createdAt)}</p>
                      </div>
                      <span className={`text-xs font-bold uppercase ${colors.text} shrink-0`}>{alert.severity}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* AI Recommendations */}
          <section className="glass-card p-6" aria-label="AI-generated recommendations">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold flex items-center gap-2">
                <Bot className="w-4 h-4 text-primary" aria-hidden="true" />
                AI Recommendations
              </h2>
              <button onClick={() => setShowRec(p => !p)} aria-label={showRec ? 'Collapse recommendations' : 'Expand recommendations'}
                className="p-1 rounded-lg hover:bg-accent focus-ring">
                <ChevronDown className={`w-4 h-4 transition-transform ${showRec ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
            </div>
            {showRec && (
              <div className="space-y-3" role="list">
                {SAMPLE_AI_RECOMMENDATIONS.map(rec => (
                  <div key={rec.id} role="listitem" aria-label={`${rec.priority} priority: ${rec.title}`}
                    className="bg-accent/40 rounded-xl p-3 border border-white/5">
                    <div className="flex items-start gap-2">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full shrink-0 ${
                        rec.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                        rec.priority === 'medium' ? 'bg-amber-500/20 text-amber-400' :
                        'bg-blue-500/20 text-blue-400'
                      }`}>{rec.priority}</span>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{rec.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{rec.description}</p>
                        <p className="text-xs text-emerald-400 mt-1">📈 {rec.estimatedImpact}</p>
                      </div>
                      {rec.actionRequired && (
                        <button className="shrink-0 text-xs font-medium text-primary hover:underline focus-ring rounded" aria-label={`Take action for: ${rec.title}`}>
                          Act
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Gate Queue Detail */}
        <section className="glass-card p-6" aria-label="Gate-by-gate queue information">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-primary" aria-hidden="true" />
            Gate Queue Status
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm" aria-label="Gate queue data table">
              <thead>
                <tr className="text-xs text-muted-foreground border-b border-white/5">
                  <th className="text-left pb-2 font-medium" scope="col">Gate</th>
                  <th className="text-right pb-2 font-medium" scope="col">In Queue</th>
                  <th className="text-right pb-2 font-medium" scope="col">Wait</th>
                  <th className="text-right pb-2 font-medium" scope="col">Throughput</th>
                  <th className="text-right pb-2 font-medium" scope="col">Lanes</th>
                  <th className="text-right pb-2 font-medium" scope="col">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {SAMPLE_QUEUES.map(q => (
                  <tr key={q.gateId} className="hover:bg-accent/30 transition-colors">
                    <td className="py-2.5 font-medium">{q.gateName}</td>
                    <td className="py-2.5 text-right tabular-nums">{q.currentLength}</td>
                    <td className={`py-2.5 text-right font-bold tabular-nums ${q.estimatedWaitMinutes > 20 ? 'text-red-400' : q.estimatedWaitMinutes > 10 ? 'text-amber-400' : 'text-emerald-400'}`}>
                      {q.estimatedWaitMinutes}m
                    </td>
                    <td className="py-2.5 text-right text-muted-foreground tabular-nums">{q.throughputPerMinute}/min</td>
                    <td className="py-2.5 text-right text-muted-foreground tabular-nums">{q.lane}</td>
                    <td className="py-2.5 text-right">
                      <span className={q.isOpen ? 'badge-success' : 'badge-critical'}>{q.isOpen ? 'Open' : 'Closed'}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <AIAssistant defaultOpen={false} role="organizer" />
    </div>
  );
}
