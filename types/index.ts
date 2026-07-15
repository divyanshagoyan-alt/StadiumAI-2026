// ─────────────────────────────────────────────────────────────────────────────
// StadiumAI 2026 — Shared TypeScript Types
// ─────────────────────────────────────────────────────────────────────────────

// ── User & Auth ──────────────────────────────────────────────────────────────

export type UserRole = 'fan' | 'organizer' | 'security' | 'volunteer' | 'vendor' | 'admin';

export interface AppUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  role: UserRole;
  preferredLanguage: string;
  accessibilityNeeds?: AccessibilityProfile;
  createdAt: Date;
}

export interface AccessibilityProfile {
  wheelchairRequired: boolean;
  hearingImpaired: boolean;
  visuallyImpaired: boolean;
  highContrastRequired: boolean;
  largeFontRequired: boolean;
  voiceNavigationEnabled: boolean;
}

// ── Match & Stadium ───────────────────────────────────────────────────────────

export interface Match {
  id: string;
  homeTeam: Team;
  awayTeam: Team;
  stadium: Stadium;
  kickoffTime: Date;
  status: 'upcoming' | 'live' | 'completed' | 'postponed';
  score?: { home: number; away: number };
  group?: string;
  round: string;
  attendance?: number;
}

export interface Team {
  id: string;
  name: string;
  code: string; // e.g. "USA", "BRA"
  flag: string; // emoji flag
  color: string; // primary color hex
  group: string;
}

export interface Stadium {
  id: string;
  name: string;
  city: string;
  country: string;
  capacity: number;
  lat: number;
  lng: number;
  zones: StadiumZone[];
  facilities: Facility[];
}

export interface StadiumZone {
  id: string;
  name: string;
  type: 'entrance' | 'seating' | 'concourse' | 'parking' | 'medical' | 'food' | 'merchandise' | 'restroom';
  level: number;
  capacity: number;
  currentOccupancy: number;
  accessibilityFriendly: boolean;
  lat?: number;
  lng?: number;
}

export interface Facility {
  id: string;
  name: string;
  type: 'restroom' | 'food' | 'medical' | 'atm' | 'merchandise' | 'info' | 'prayer' | 'nursing' | 'lost_found';
  zone: string;
  level: number;
  accessibilityFriendly: boolean;
  waitTime?: number; // minutes
  isOpen: boolean;
}

// ── Fan ───────────────────────────────────────────────────────────────────────

export interface FanTicket {
  id: string;
  userId: string;
  matchId: string;
  section: string;
  row: string;
  seat: string;
  gate: string;
  qrCode: string;
  price: number;
  currency: string;
  purchasedAt: Date;
  isValid: boolean;
}

export interface ParkingSpot {
  id: string;
  zone: string;
  level: number;
  spotNumber: string;
  isOccupied: boolean;
  isAccessible: boolean;
  reservedFor?: string; // userId
  lat: number;
  lng: number;
}

// ── Crowd & Analytics ─────────────────────────────────────────────────────────

export interface CrowdData {
  zoneId: string;
  zoneName: string;
  currentCount: number;
  capacity: number;
  densityLevel: 'low' | 'medium' | 'high' | 'critical';
  densityPercent: number;
  trend: 'increasing' | 'stable' | 'decreasing';
  predictedPeak: Date;
  predictedCount: number;
}

export interface HeatmapCell {
  x: number;
  y: number;
  value: number; // 0-100
  zone: string;
}

export interface QueueData {
  gateId: string;
  gateName: string;
  currentLength: number;
  estimatedWaitMinutes: number;
  throughputPerMinute: number;
  isOpen: boolean;
  lane: number;
}

export interface TrafficData {
  timestamp: Date;
  inboundVehicles: number;
  outboundVehicles: number;
  parkingOccupancy: number; // percent
  publicTransportUsage: number;
  predictedArrivalPeak: Date;
}

// ── Alerts & Emergency ────────────────────────────────────────────────────────

export type AlertSeverity = 'info' | 'warning' | 'danger' | 'critical';
export type AlertCategory = 'crowd' | 'security' | 'medical' | 'weather' | 'operational' | 'fire' | 'evacuation';

export interface Alert {
  id: string;
  title: string;
  message: string;
  severity: AlertSeverity;
  category: AlertCategory;
  zone?: string;
  isActive: boolean;
  createdAt: Date;
  resolvedAt?: Date;
  assignedTo?: string[];
}

export interface IncidentReport {
  id: string;
  reportedBy: string;
  type: AlertCategory;
  description: string;
  zone: string;
  status: 'open' | 'investigating' | 'resolved';
  priority: 'low' | 'medium' | 'high' | 'critical';
  createdAt: Date;
  updatedAt: Date;
  attachments?: string[];
}

// ── Volunteer ─────────────────────────────────────────────────────────────────

export interface Volunteer {
  id: string;
  userId: string;
  name: string;
  zone: string;
  shift: { start: Date; end: Date };
  tasks: VolunteerTask[];
  status: 'active' | 'break' | 'offline';
  checkedIn: boolean;
  checkInTime?: Date;
  language: string[];
}

export interface VolunteerTask {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in_progress' | 'completed';
  zone: string;
  deadline?: Date;
  aiSuggested: boolean;
}

// ── Sustainability ────────────────────────────────────────────────────────────

export interface SustainabilityMetrics {
  waterUsageLiters: number;
  waterTarget: number;
  electricityKwh: number;
  electricityTarget: number;
  wasteKg: number;
  recycledKg: number;
  carbonFootprintKg: number;
  publicTransportPercent: number;
  bikeParkingUsed: number;
  solarGenerationKwh: number;
  timestamp: Date;
}

export interface SustainabilityTrend {
  hour: string;
  water: number;
  electricity: number;
  waste: number;
  recycling: number;
}

// ── Lost & Found ──────────────────────────────────────────────────────────────

export interface LostItem {
  id: string;
  description: string;
  category: 'electronics' | 'clothing' | 'documents' | 'accessories' | 'children' | 'other';
  color?: string;
  foundAt?: string;
  reportedBy: string;
  status: 'lost' | 'found' | 'matched' | 'claimed';
  createdAt: Date;
  imageUrl?: string;
  contactInfo: string;
}

// ── AI ────────────────────────────────────────────────────────────────────────

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  language?: string;
  functionCall?: FunctionCallResult;
  isLoading?: boolean;
}

export interface FunctionCallResult {
  name: string;
  args: Record<string, unknown>;
  result?: Record<string, unknown>;
}

export interface AIRecommendation {
  id: string;
  type: 'crowd' | 'transport' | 'sustainability' | 'security' | 'operational';
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  estimatedImpact: string;
  actionRequired: boolean;
  generatedAt: Date;
}

// ── Vendor ────────────────────────────────────────────────────────────────────

export interface FoodVendor {
  id: string;
  name: string;
  type: 'fast_food' | 'local' | 'beverage' | 'snack' | 'healthy' | 'vegetarian' | 'vegan';
  zone: string;
  level: number;
  items: MenuItem[];
  currentWaitMinutes: number;
  rating: number;
  isOpen: boolean;
  accessibilityFriendly: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  currency: string;
  calories?: number;
  isVegetarian: boolean;
  isVegan: boolean;
  isHalal: boolean;
  isGlutenFree: boolean;
  allergens?: string[];
}

// ── Transport ─────────────────────────────────────────────────────────────────

export interface TransportOption {
  id: string;
  type: 'metro' | 'bus' | 'shuttle' | 'taxi' | 'bike' | 'walk';
  name: string;
  estimatedArrivalMinutes: number;
  cost?: number;
  currency?: string;
  capacity: number;
  currentOccupancy: number;
  isAccessible: boolean;
  departsFrom: string;
  arrivesAt: string;
}

// ── Dashboard Stats ───────────────────────────────────────────────────────────

export interface OrganizerStats {
  totalAttendance: number;
  stadiumCapacity: number;
  activeAlerts: number;
  resolvedAlerts: number;
  activeVolunteers: number;
  totalVolunteers: number;
  avgQueueWaitMinutes: number;
  parkingOccupancyPercent: number;
  publicTransportPercent: number;
  sustainabilityScore: number;
}
