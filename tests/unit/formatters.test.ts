// ─────────────────────────────────────────────────────────────────────────────
// StadiumAI 2026 — Unit Tests (Vitest)
// ─────────────────────────────────────────────────────────────────────────────

import { describe, it, expect } from 'vitest';
import {
  formatNumber, formatPercent, formatTime, timeAgo,
  clamp, occupancyColor, sanitizeInput, getInitials, transportEmoji, generateId
} from '@/utils/formatters';

describe('formatNumber', () => {
  it('formats numbers below 1000 as-is', () => {
    expect(formatNumber(999)).toBe('999');
  });
  it('formats thousands with K suffix', () => {
    expect(formatNumber(82500)).toBe('82.5K');
  });
  it('formats millions with M suffix', () => {
    expect(formatNumber(1_200_000)).toBe('1.2M');
  });
});

describe('formatPercent', () => {
  it('calculates percentage correctly', () => {
    expect(formatPercent(75, 100)).toBe('75.0%');
    expect(formatPercent(82500, 100000)).toBe('82.5%');
  });
});

describe('timeAgo', () => {
  it('returns "just now" for very recent timestamps', () => {
    expect(timeAgo(new Date())).toBe('just now');
  });
  it('returns minutes ago', () => {
    const d = new Date(Date.now() - 5 * 60 * 1000);
    expect(timeAgo(d)).toBe('5 mins ago');
  });
  it('returns hours ago', () => {
    const d = new Date(Date.now() - 2 * 60 * 60 * 1000);
    expect(timeAgo(d)).toBe('2 hrs ago');
  });
});

describe('clamp', () => {
  it('returns value when within range', () => {
    expect(clamp(50, 0, 100)).toBe(50);
  });
  it('returns min when value is below range', () => {
    expect(clamp(-5, 0, 100)).toBe(0);
  });
  it('returns max when value is above range', () => {
    expect(clamp(150, 0, 100)).toBe(100);
  });
});

describe('occupancyColor', () => {
  it('returns green for low occupancy', () => {
    expect(occupancyColor(40)).toBe('text-emerald-400');
  });
  it('returns amber for medium occupancy', () => {
    expect(occupancyColor(65)).toBe('text-amber-400');
  });
  it('returns orange for high occupancy', () => {
    expect(occupancyColor(80)).toBe('text-orange-400');
  });
  it('returns red for critical occupancy', () => {
    expect(occupancyColor(95)).toBe('text-red-400');
  });
});

describe('sanitizeInput', () => {
  it('strips HTML tags', () => {
    expect(sanitizeInput('<script>alert("xss")</script>Hello')).toBe('Hello');
  });
  it('trims whitespace', () => {
    expect(sanitizeInput('  hello world  ')).toBe('hello world');
  });
  it('truncates at 1000 chars', () => {
    const longStr = 'a'.repeat(1500);
    expect(sanitizeInput(longStr).length).toBe(1000);
  });
});

describe('getInitials', () => {
  it('returns initials from full name', () => {
    expect(getInitials('Alex Johnson')).toBe('AJ');
  });
  it('handles single name', () => {
    expect(getInitials('Alex')).toBe('A');
  });
  it('returns at most 2 characters', () => {
    expect(getInitials('Alex Bernard Johnson').length).toBeLessThanOrEqual(2);
  });
});

describe('transportEmoji', () => {
  it('maps transport types to emoji', () => {
    expect(transportEmoji('metro')).toBe('🚇');
    expect(transportEmoji('bus')).toBe('🚌');
    expect(transportEmoji('bike')).toBe('🚲');
  });
  it('returns bus emoji as fallback', () => {
    expect(transportEmoji('unknown')).toBe('🚌');
  });
});

describe('generateId', () => {
  it('returns a non-empty string', () => {
    expect(generateId().length).toBeGreaterThan(0);
  });
  it('returns unique IDs', () => {
    expect(generateId()).not.toBe(generateId());
  });
});
