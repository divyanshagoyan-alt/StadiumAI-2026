'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, CheckCircle2, Clock, AlertTriangle, MapPin, QrCode, Bot, ChevronRight } from 'lucide-react';
import { SAMPLE_VOLUNTEERS } from '@/constants';
import { formatTime, timeAgo } from '@/utils/formatters';
import AIAssistant from '@/components/ai/AIAssistant';

export default function VolunteerPage() {
  const volunteer = SAMPLE_VOLUNTEERS[0];
  const [tasks, setTasks] = useState(volunteer.tasks);
  const [incidentText, setIncidentText] = useState('');
  const [incidentSent, setIncidentSent] = useState(false);

  const completeTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: 'completed' as const } : t));
  };

  const sendIncident = () => {
    if (!incidentText.trim()) return;
    setIncidentSent(true);
    setTimeout(() => { setIncidentSent(false); setIncidentText(''); }, 3000);
  };

  const completedCount = tasks.filter(t => t.status === 'completed').length;

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-0 w-80 h-80 bg-amber-600/8 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 py-8" id="main-content">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black">Volunteer <span className="gradient-text">Hub</span></h1>
            <p className="text-muted-foreground mt-1">Shift: {formatTime(volunteer.shift.start)} – {formatTime(volunteer.shift.end)} · Zone: {volunteer.zone}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" aria-hidden="true" />
            <span className="text-sm text-emerald-400 font-medium">Checked In</span>
            <span className="text-xs text-muted-foreground">since {volunteer.checkInTime ? formatTime(volunteer.checkInTime) : 'N/A'}</span>
          </div>
        </div>

        {/* Volunteer card */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 mb-6 flex items-center gap-5" role="region" aria-label="Volunteer profile">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-2xl font-black text-white shrink-0" aria-hidden="true">
            {volunteer.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="flex-1">
            <p className="font-bold text-lg">{volunteer.name}</p>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {volunteer.language.map(l => (
                <span key={l} className="text-xs px-2 py-0.5 rounded-full bg-accent border border-white/10">{l.toUpperCase()}</span>
              ))}
            </div>
          </div>
          <div className="text-center">
            <p className="text-2xl font-black tabular-nums text-emerald-400">{completedCount}/{tasks.length}</p>
            <p className="text-xs text-muted-foreground mt-0.5">Tasks Done</p>
          </div>
        </motion.div>

        {/* Progress */}
        <div className="glass-card p-4 mb-6" role="region" aria-label="Task progress">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-muted-foreground">Task Progress</span>
            <span className="font-bold">{Math.round((completedCount / tasks.length) * 100)}%</span>
          </div>
          <div className="w-full bg-accent rounded-full h-2"
            role="progressbar" aria-valuenow={Math.round((completedCount / tasks.length) * 100)}
            aria-valuemin={0} aria-valuemax={100} aria-label="Task completion percentage">
            <motion.div className="h-2 bg-gradient-to-r from-emerald-500 to-green-400 rounded-full"
              initial={{ width: 0 }} animate={{ width: `${(completedCount / tasks.length) * 100}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Tasks */}
          <section className="glass-card p-6" aria-label="Assigned volunteer tasks">
            <h2 className="font-semibold mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" aria-hidden="true" />
              My Tasks
            </h2>
            <div className="space-y-3" role="list">
              {tasks.map(task => (
                <motion.div key={task.id} role="listitem"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className={`rounded-xl p-4 border transition-all ${task.status === 'completed' ? 'border-emerald-500/20 bg-emerald-500/5 opacity-70' : task.priority === 'high' ? 'border-red-500/20 bg-red-500/5' : 'border-white/5 bg-accent/30'}`}
                  aria-label={`Task: ${task.title}, status: ${task.status}, priority: ${task.priority}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${task.priority === 'high' ? 'bg-red-500/20 text-red-400' : task.priority === 'medium' ? 'bg-amber-500/20 text-amber-400' : 'bg-blue-500/20 text-blue-400'}`}>
                          {task.priority}
                        </span>
                        {task.aiSuggested && <span className="text-xs text-violet-400 flex items-center gap-0.5"><Bot className="w-3 h-3" aria-hidden="true" />AI suggested</span>}
                      </div>
                      <p className="text-sm font-medium">{task.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{task.description}</p>
                      <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1"><MapPin className="w-3 h-3" aria-hidden="true" />{task.zone}</p>
                    </div>
                    {task.status !== 'completed' && (
                      <button onClick={() => completeTask(task.id)}
                        aria-label={`Mark "${task.title}" as completed`}
                        className="px-3 py-1.5 text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-lg hover:bg-emerald-500/20 transition-all focus-ring shrink-0">
                        ✓ Done
                      </button>
                    )}
                    {task.status === 'completed' && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" aria-label="Completed" />
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          <div className="space-y-6">
            {/* QR Verification */}
            <section className="glass-card p-6" aria-label="QR code verification">
              <h2 className="font-semibold mb-4 flex items-center gap-2">
                <QrCode className="w-4 h-4 text-primary" aria-hidden="true" />
                QR Verification
              </h2>
              <div className="bg-accent/40 rounded-xl p-4 text-center">
                <div className="w-24 h-24 bg-white rounded-xl mx-auto flex items-center justify-center mb-3" aria-label="Volunteer QR code">
                  <QrCode className="w-16 h-16 text-gray-900" aria-hidden="true" />
                </div>
                <p className="text-sm font-medium">Volunteer ID: {volunteer.id.toUpperCase()}</p>
                <p className="text-xs text-muted-foreground mt-1">Show to security or supervisor to verify</p>
              </div>
            </section>

            {/* Incident Report */}
            <section className="glass-card p-6" aria-label="Incident reporting">
              <h2 className="font-semibold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" aria-hidden="true" />
                Report Incident
              </h2>
              <div className="space-y-3">
                <label htmlFor="incident-description" className="text-xs text-muted-foreground">Describe what you observed</label>
                <textarea
                  id="incident-description"
                  value={incidentText}
                  onChange={e => setIncidentText(e.target.value.slice(0, 500))}
                  placeholder="Describe the incident, location, and urgency…"
                  rows={4}
                  className="w-full bg-accent border border-white/10 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-amber-500/50 resize-none transition-colors"
                  aria-describedby="incident-help"
                />
                <p id="incident-help" className="text-xs text-muted-foreground">This will be sent to the security team immediately.</p>
                <button onClick={sendIncident} disabled={!incidentText.trim()}
                  aria-label="Submit incident report"
                  className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all focus-ring ${incidentSent ? 'bg-emerald-600 text-white' : 'bg-amber-600 hover:bg-amber-700 text-white disabled:opacity-40'}`}>
                  {incidentSent ? '✅ Report Sent!' : '🚨 Submit Incident Report'}
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>

      <AIAssistant defaultOpen={false} role="volunteer" />
    </div>
  );
}
