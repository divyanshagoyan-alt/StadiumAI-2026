'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Leaf, Zap, Droplets, Trash2, Wind, Bike, Sun, Bot, TrendingDown } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, RadialBarChart, RadialBar, Legend
} from 'recharts';
import { SAMPLE_SUSTAINABILITY, SAMPLE_SUSTAINABILITY_TREND } from '@/constants';
import { formatNumber } from '@/utils/formatters';
import AIAssistant from '@/components/ai/AIAssistant';

// Import the getter from the right module
import { getSustainabilityRecommendations as getAIRecs } from '@/lib/gemini';

const s = SAMPLE_SUSTAINABILITY;

const radialData = [
  { name: 'Water Saved', value: Math.round((1 - s.waterUsageLiters / s.waterTarget) * 100), fill: '#06b6d4' },
  { name: 'Energy Saved', value: Math.round((1 - s.electricityKwh / s.electricityTarget) * 100), fill: '#10b981' },
  { name: 'Recycling Rate', value: Math.round((s.recycledKg / s.wasteKg) * 100), fill: '#f59e0b' },
  { name: 'Public Transit', value: s.publicTransportPercent, fill: '#8b5cf6' },
];

export default function SustainabilityPage() {
  const [aiTips, setAiTips] = useState<string[]>([]);
  const [loadingTips, setLoadingTips] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoadingTips(true);
      try {
        const tips = await getAIRecs();
        setAiTips(tips);
      } finally {
        setLoadingTips(false);
      }
    };
    load();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-emerald-600/8 -translate-x-1/2 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-8" id="main-content">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black">Sustainability <span className="gradient-text">Monitor</span></h1>
            <p className="text-muted-foreground mt-1">Real-time environmental impact tracking · FIFA World Cup 2026</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-black text-emerald-400 tabular-nums">87</p>
            <p className="text-xs text-muted-foreground">Sustainability Score</p>
          </div>
        </div>

        {/* KPI cards */}
        <section aria-label="Sustainability key metrics" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          {[
            { label: 'Water Used', value: `${formatNumber(s.waterUsageLiters)}L`, target: `Target: ${formatNumber(s.waterTarget)}L`, icon: Droplets, color: 'text-cyan-400', pct: Math.round(s.waterUsageLiters / s.waterTarget * 100) },
            { label: 'Electricity', value: `${formatNumber(s.electricityKwh)}kWh`, target: `Target: ${formatNumber(s.electricityTarget)}kWh`, icon: Zap, color: 'text-yellow-400', pct: Math.round(s.electricityKwh / s.electricityTarget * 100) },
            { label: 'Waste', value: `${formatNumber(s.wasteKg)}kg`, target: `${Math.round(s.recycledKg / s.wasteKg * 100)}% recycled`, icon: Trash2, color: 'text-amber-400', pct: Math.round(s.recycledKg / s.wasteKg * 100) },
            { label: 'Carbon Footprint', value: `${formatNumber(s.carbonFootprintKg)}kg`, target: 'CO₂ equivalent', icon: Wind, color: 'text-orange-400', pct: 0 },
            { label: 'Public Transit', value: `${s.publicTransportPercent}%`, target: 'of fan arrivals', icon: Leaf, color: 'text-emerald-400', pct: s.publicTransportPercent },
            { label: 'Solar Generated', value: `${formatNumber(s.solarGenerationKwh)}kWh`, target: 'Stadium solar panels', icon: Sun, color: 'text-yellow-300', pct: Math.round(s.solarGenerationKwh / s.electricityKwh * 100) },
          ].map((kpi, i) => (
            <motion.div key={kpi.label}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="stat-card" role="article" aria-label={`${kpi.label}: ${kpi.value}`}>
              <kpi.icon className={`w-5 h-5 mb-3 ${kpi.color}`} aria-hidden="true" />
              <p className="text-xl font-black tabular-nums">{kpi.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{kpi.label}</p>
              <p className="text-xs text-muted-foreground/60 mt-0.5">{kpi.target}</p>
              {kpi.pct > 0 && (
                <div className="mt-2 w-full bg-accent rounded-full h-1"
                  role="progressbar" aria-valuenow={kpi.pct} aria-valuemin={0} aria-valuemax={100}>
                  <div className={`h-1 rounded-full ${kpi.pct > 90 ? 'bg-red-500' : kpi.pct > 70 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                    style={{ width: `${Math.min(kpi.pct, 100)}%` }} />
                </div>
              )}
            </motion.div>
          ))}
        </section>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <section className="glass-card p-6 lg:col-span-2" aria-label="Resource usage trend chart">
            <h2 className="font-semibold mb-4 flex items-center gap-2">
              <TrendingDown className="w-4 h-4 text-emerald-400" aria-hidden="true" />
              Resource Usage Today (per hour)
            </h2>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={SAMPLE_SUSTAINABILITY_TREND}>
                <defs>
                  <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="elecGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="wasteGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="hour" tick={{ fill: '#6b7280', fontSize: 11 }} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} />
                <Tooltip contentStyle={{ background: '#1a1f2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#f3f4f6' }} />
                <Area type="monotone" dataKey="water" name="Water (L)" stroke="#06b6d4" fill="url(#waterGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="electricity" name="Electricity (kWh)" stroke="#f59e0b" fill="url(#elecGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="waste" name="Waste (kg)" stroke="#ef4444" fill="url(#wasteGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </section>

          <section className="glass-card p-6" aria-label="Sustainability scores radial chart">
            <h2 className="font-semibold mb-4">Goal Achievement</h2>
            <ResponsiveContainer width="100%" height={220}>
              <RadialBarChart cx="50%" cy="50%" innerRadius="30%" outerRadius="90%" data={radialData}>
                <RadialBar background dataKey="value" cornerRadius={4} label={{ fill: '#6b7280', fontSize: 10 }} />
                <Tooltip contentStyle={{ background: '#1a1f2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#f3f4f6' }} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '11px', color: '#6b7280' }} />
              </RadialBarChart>
            </ResponsiveContainer>
          </section>
        </div>

        {/* AI Sustainability Tips */}
        <section className="glass-card p-6" aria-label="AI sustainability recommendations">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Bot className="w-4 h-4 text-primary" aria-hidden="true" />
            AI Sustainability Recommendations
            {loadingTips && <span className="text-xs text-muted-foreground animate-pulse ml-2">Generating…</span>}
          </h2>
          {loadingTips ? (
            <div className="space-y-2" aria-busy="true" aria-label="Loading recommendations">
              {[1, 2, 3].map(i => <div key={i} className="skeleton h-12 rounded-xl" />)}
            </div>
          ) : (
            <div className="space-y-3" role="list">
              {aiTips.map((tip, i) => (
                <motion.div key={i} role="listitem"
                  initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                  className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl px-4 py-3 text-sm">
                  {tip}
                </motion.div>
              ))}
            </div>
          )}
        </section>
      </div>

      <AIAssistant defaultOpen={false} role="organizer" />
    </div>
  );
}
