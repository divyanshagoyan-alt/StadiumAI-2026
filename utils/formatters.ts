// ─────────────────────────────────────────────────────────────────────────────
// StadiumAI 2026 — Utility Functions
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Formats a number as a compact string (e.g., 82500 → "82.5K")
 */
export function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toLocaleString();
}

/**
 * Returns a percentage string with one decimal
 */
export function formatPercent(value: number, total: number): string {
  return `${((value / total) * 100).toFixed(1)}%`;
}

/**
 * Formats a Date as a human-friendly time string: "7:30 PM"
 */
export function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

/**
 * Formats a Date as "Jul 15, 2026"
 */
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

/**
 * Returns elapsed time as a human-readable string ("3 mins ago", "just now")
 */
export function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min${minutes !== 1 ? 's' : ''} ago`;
  const hours = Math.floor(minutes / 60);
  return `${hours} hr${hours !== 1 ? 's' : ''} ago`;
}

/**
 * Clamps a number between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Returns a CSS color class based on occupancy percentage
 */
export function occupancyColor(percent: number): string {
  if (percent >= 90) return 'text-red-400';
  if (percent >= 75) return 'text-orange-400';
  if (percent >= 50) return 'text-amber-400';
  return 'text-emerald-400';
}

/**
 * Returns a hex color for heatmap rendering based on a 0-100 value
 */
export function heatmapColor(value: number): string {
  if (value >= 90) return '#ef4444';
  if (value >= 75) return '#f97316';
  if (value >= 50) return '#f59e0b';
  if (value >= 25) return '#84cc16';
  return '#22c55e';
}

/**
 * Sanitizes user input: strips HTML tags and trims whitespace
 */
export function sanitizeInput(input: string): string {
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<[^>]*>/g, '')
    .trim()
    .slice(0, 1000);
}

/**
 * Generates a random ID (fallback when uuid isn't imported)
 */
export function generateId(): string {
  return Math.random().toString(36).slice(2, 11);
}

/**
 * Debounce utility for search inputs
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/**
 * Returns initials from a display name
 */
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

/**
 * Maps a transport type to an emoji
 */
export function transportEmoji(type: string): string {
  const map: Record<string, string> = {
    metro: '🚇',
    bus: '🚌',
    shuttle: '🚐',
    taxi: '🚕',
    bike: '🚲',
    walk: '🚶',
  };
  return map[type] ?? '🚌';
}

/**
 * Returns the appropriate ARIA live region politeness for an alert severity
 */
export function alertAriaLive(severity: string): 'assertive' | 'polite' {
  return severity === 'critical' || severity === 'danger' ? 'assertive' : 'polite';
}
