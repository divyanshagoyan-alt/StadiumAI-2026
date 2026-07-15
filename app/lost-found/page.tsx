'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Package, Smartphone, Shirt, FileText, Baby, Gem, Plus, X } from 'lucide-react';
import { SAMPLE_LOST_ITEMS } from '@/constants';
import { timeAgo } from '@/utils/formatters';
import type { LostItem } from '@/types';
import AIAssistant from '@/components/ai/AIAssistant';

const categoryIcons: Record<string, React.ElementType> = {
  electronics: Smartphone,
  clothing: Shirt,
  documents: FileText,
  accessories: Gem,
  children: Baby,
  other: Package,
};

const STATUS_COLORS = {
  lost: 'bg-red-500/20 text-red-400 border-red-500/30',
  found: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  matched: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  claimed: 'bg-muted text-muted-foreground border-white/10',
};

export default function LostFoundPage() {
  const [items] = useState<LostItem[]>(SAMPLE_LOST_ITEMS);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'lost' | 'found' | 'matched'>('all');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ description: '', category: 'other', color: '', contact: '' });
  const [submitted, setSubmitted] = useState(false);

  const filtered = items.filter(item => {
    const matchSearch = item.description.toLowerCase().includes(search.toLowerCase()) ||
      item.category.includes(search.toLowerCase());
    const matchFilter = filter === 'all' || item.status === filter;
    return matchSearch && matchFilter;
  });

  const handleSubmit = () => {
    if (!form.description || !form.contact) return;
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setShowForm(false); setForm({ description: '', category: 'other', color: '', contact: '' }); }, 3000);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="relative max-w-6xl mx-auto px-4 py-8" id="main-content">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black">Lost & <span className="gradient-text">Found</span></h1>
            <p className="text-muted-foreground mt-1">AI-powered item matching · MetLife Stadium</p>
          </div>
          <button onClick={() => setShowForm(true)}
            aria-label="Report a lost item"
            className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-all btn-glow focus-ring">
            <Plus className="w-4 h-4" aria-hidden="true" />
            Report Lost Item
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Lost', value: items.filter(i => i.status === 'lost').length, color: 'text-red-400' },
            { label: 'Found', value: items.filter(i => i.status === 'found').length, color: 'text-emerald-400' },
            { label: 'Matched', value: items.filter(i => i.status === 'matched').length, color: 'text-blue-400' },
            { label: 'Claimed', value: items.filter(i => i.status === 'claimed').length, color: 'text-muted-foreground' },
          ].map(stat => (
            <div key={stat.label} className="glass-card p-4 text-center" role="article" aria-label={`${stat.label}: ${stat.value}`}>
              <p className={`text-2xl font-black tabular-nums ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
            <input type="search"
              value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search items, categories, descriptions…"
              aria-label="Search lost and found items"
              className="w-full pl-10 pr-4 py-2.5 bg-accent border border-white/10 rounded-xl text-sm focus:outline-none focus:border-primary/50 transition-colors"
            />
          </div>
          <div className="flex gap-1" role="group" aria-label="Filter by status">
            {(['all', 'lost', 'found', 'matched'] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all focus-ring capitalize ${filter === f ? 'bg-primary/10 text-primary border border-primary/20' : 'text-muted-foreground hover:bg-accent'}`}>
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Items List */}
        <section aria-label="Lost and found items list" aria-live="polite">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <Package className="w-12 h-12 mx-auto mb-4 opacity-30" aria-hidden="true" />
              <p>No items found for your search.</p>
            </div>
          ) : (
            <div className="space-y-3" role="list">
              {filtered.map((item, i) => {
                const Icon = categoryIcons[item.category] ?? Package;
                return (
                  <motion.div key={item.id} role="listitem"
                    initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                    className={`glass-card p-5 flex items-start gap-4 ${item.category === 'children' ? 'border-red-500/40 bg-red-500/5' : ''}`}
                    aria-label={`${item.category}: ${item.description}, status: ${item.status}`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${STATUS_COLORS[item.status].split(' ').slice(0, 1).join(' ')} bg-opacity-20`}>
                      <Icon className="w-5 h-5 text-current" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-medium text-sm leading-snug">{item.description}</p>
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full border capitalize shrink-0 ${STATUS_COLORS[item.status]}`}>
                          {item.status}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="text-xs text-muted-foreground capitalize">{item.category}</span>
                        {item.color && <span className="text-xs text-muted-foreground">· {item.color}</span>}
                        {item.foundAt && <span className="text-xs text-emerald-400">📍 {item.foundAt}</span>}
                        <span className="text-xs text-muted-foreground">{timeAgo(item.createdAt)}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">Contact: {item.contactInfo}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Report Form Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog" aria-modal="true" aria-label="Report lost item form">
            <motion.div initial={{ scale: 0.9, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 16 }}
              className="glass-card w-full max-w-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold">Report Lost Item</h2>
                <button onClick={() => setShowForm(false)} aria-label="Close form" className="p-1.5 rounded-lg hover:bg-accent focus-ring">
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label htmlFor="item-desc" className="text-xs text-muted-foreground block mb-1">Item Description *</label>
                  <textarea id="item-desc" value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                    placeholder="Describe your lost item in detail…" rows={3}
                    className="w-full bg-accent border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-primary/50 resize-none" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="item-category" className="text-xs text-muted-foreground block mb-1">Category</label>
                    <select id="item-category" value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
                      className="w-full bg-accent border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none">
                      {['electronics', 'clothing', 'documents', 'accessories', 'children', 'other'].map(c => (
                        <option key={c} value={c} className="bg-background capitalize">{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="item-color" className="text-xs text-muted-foreground block mb-1">Color</label>
                    <input id="item-color" value={form.color} onChange={e => setForm(p => ({ ...p, color: e.target.value }))}
                      placeholder="e.g. black, blue"
                      className="w-full bg-accent border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none" />
                  </div>
                </div>
                <div>
                  <label htmlFor="item-contact" className="text-xs text-muted-foreground block mb-1">Contact Info *</label>
                  <input id="item-contact" value={form.contact} onChange={e => setForm(p => ({ ...p, contact: e.target.value }))}
                    placeholder="Email or phone number"
                    className="w-full bg-accent border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-primary/50" />
                </div>
                <button onClick={handleSubmit} disabled={!form.description || !form.contact}
                  aria-label="Submit lost item report"
                  className={`w-full py-3 rounded-xl font-semibold text-sm transition-all focus-ring ${submitted ? 'bg-emerald-600 text-white' : 'bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-40'}`}>
                  {submitted ? '✅ Report Submitted — AI matching in progress' : 'Submit Report'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AIAssistant defaultOpen={false} role="fan" />
    </div>
  );
}
