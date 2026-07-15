// ─────────────────────────────────────────────────────────────────────────────
// StadiumAI 2026 — App-wide Constants & Sample Data
// ─────────────────────────────────────────────────────────────────────────────

import type {
  Match, Team, Stadium, CrowdData, QueueData, Alert,
  SustainabilityMetrics, OrganizerStats, FoodVendor,
  TransportOption, Volunteer, LostItem, AIRecommendation,
  SustainabilityTrend, TrafficData, HeatmapCell
} from '@/types';

// ── App Metadata ──────────────────────────────────────────────────────────────
export const APP_NAME = 'StadiumAI 2026';
export const APP_TAGLINE = 'Making Every Match Smarter.';
export const APP_VERSION = '1.0.0';

// ── Supported Languages ───────────────────────────────────────────────────────
export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'pt', name: 'Português', flag: '🇧🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
];

// ── Navigation Routes ─────────────────────────────────────────────────────────
export const NAV_ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  FAN: '/fan',
  ORGANIZER: '/organizer',
  SECURITY: '/security',
  VOLUNTEER: '/volunteer',
  SUSTAINABILITY: '/sustainability',
  ACCESSIBILITY: '/accessibility',
  LOST_FOUND: '/lost-found',
};

// ── Sample Teams ──────────────────────────────────────────────────────────────
export const SAMPLE_TEAMS: Team[] = [
  { id: 't1', name: 'United States', code: 'USA', flag: '🇺🇸', color: '#002868', group: 'A' },
  { id: 't2', name: 'Brazil', code: 'BRA', flag: '🇧🇷', color: '#009C3B', group: 'A' },
  { id: 't3', name: 'Mexico', code: 'MEX', flag: '🇲🇽', color: '#006847', group: 'B' },
  { id: 't4', name: 'Argentina', code: 'ARG', flag: '🇦🇷', color: '#74ACDF', group: 'B' },
  { id: 't5', name: 'France', code: 'FRA', flag: '🇫🇷', color: '#002395', group: 'C' },
  { id: 't6', name: 'Germany', code: 'GER', flag: '🇩🇪', color: '#000000', group: 'C' },
  { id: 't7', name: 'Spain', code: 'ESP', flag: '🇪🇸', color: '#AA151B', group: 'D' },
  { id: 't8', name: 'England', code: 'ENG', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', color: '#CF081F', group: 'D' },
];

// ── Sample Stadium ─────────────────────────────────────────────────────────────
export const SAMPLE_STADIUM: Stadium = {
  id: 'MetLifeStadium',
  name: 'MetLife Stadium',
  city: 'East Rutherford, NJ',
  country: 'USA',
  capacity: 82500,
  lat: 40.8128,
  lng: -74.0742,
  zones: [
    { id: 'z1', name: 'North Entrance', type: 'entrance', level: 1, capacity: 5000, currentOccupancy: 3200, accessibilityFriendly: true },
    { id: 'z2', name: 'South Entrance', type: 'entrance', level: 1, capacity: 5000, currentOccupancy: 2100, accessibilityFriendly: true },
    { id: 'z3', name: 'East Entrance', type: 'entrance', level: 1, capacity: 3000, currentOccupancy: 2800, accessibilityFriendly: false },
    { id: 'z4', name: 'West Entrance', type: 'entrance', level: 1, capacity: 3000, currentOccupancy: 1500, accessibilityFriendly: true },
    { id: 'z5', name: 'Lower Bowl', type: 'seating', level: 1, capacity: 30000, currentOccupancy: 28500, accessibilityFriendly: true },
    { id: 'z6', name: 'Upper Deck', type: 'seating', level: 3, capacity: 20000, currentOccupancy: 17800, accessibilityFriendly: false },
    { id: 'z7', name: 'Parking Lot A', type: 'parking', level: 0, capacity: 8000, currentOccupancy: 6200, accessibilityFriendly: true },
    { id: 'z8', name: 'Parking Lot B', type: 'parking', level: 0, capacity: 6000, currentOccupancy: 5800, accessibilityFriendly: true },
    { id: 'z9', name: 'Food Court Level 1', type: 'food', level: 1, capacity: 2000, currentOccupancy: 1600, accessibilityFriendly: true },
    { id: 'z10', name: 'Medical Center', type: 'medical', level: 1, capacity: 100, currentOccupancy: 12, accessibilityFriendly: true },
  ],
  facilities: [
    { id: 'f1', name: 'Main Medical Center', type: 'medical', zone: 'z10', level: 1, accessibilityFriendly: true, isOpen: true, waitTime: 5 },
    { id: 'f2', name: 'Lost & Found Office', type: 'lost_found', zone: 'z1', level: 1, accessibilityFriendly: true, isOpen: true },
    { id: 'f3', name: 'ATM - North Gate', type: 'atm', zone: 'z1', level: 1, accessibilityFriendly: true, isOpen: true },
    { id: 'f4', name: 'Fan Information Center', type: 'info', zone: 'z1', level: 1, accessibilityFriendly: true, isOpen: true },
    { id: 'f5', name: 'Accessible Restroom A', type: 'restroom', zone: 'z5', level: 1, accessibilityFriendly: true, isOpen: true, waitTime: 3 },
    { id: 'f6', name: 'Prayer Room', type: 'prayer', zone: 'z5', level: 2, accessibilityFriendly: true, isOpen: true },
    { id: 'f7', name: 'Nursing Room', type: 'nursing', zone: 'z4', level: 1, accessibilityFriendly: true, isOpen: true },
  ],
};

// ── Sample Matches ─────────────────────────────────────────────────────────────
export const SAMPLE_MATCHES: Match[] = [
  {
    id: 'm1',
    homeTeam: SAMPLE_TEAMS[0], // USA
    awayTeam: SAMPLE_TEAMS[1], // Brazil
    stadium: SAMPLE_STADIUM,
    kickoffTime: new Date('2026-07-15T19:00:00'),
    status: 'live',
    score: { home: 1, away: 1 },
    round: 'Quarter-Final',
    attendance: 78432,
  },
  {
    id: 'm2',
    homeTeam: SAMPLE_TEAMS[4], // France
    awayTeam: SAMPLE_TEAMS[6], // Spain
    stadium: { ...SAMPLE_STADIUM, id: 'SoFiStadium', name: 'SoFi Stadium', city: 'Inglewood, CA' },
    kickoffTime: new Date('2026-07-18T19:00:00'),
    status: 'upcoming',
    round: 'Semi-Final',
  },
  {
    id: 'm3',
    homeTeam: SAMPLE_TEAMS[3], // Argentina
    awayTeam: SAMPLE_TEAMS[7], // England
    stadium: { ...SAMPLE_STADIUM, id: 'DallasCowboys', name: 'AT&T Stadium', city: 'Arlington, TX' },
    kickoffTime: new Date('2026-07-12T19:00:00'),
    status: 'completed',
    score: { home: 2, away: 1 },
    round: 'Quarter-Final',
    attendance: 80500,
  },
];

// ── Sample Crowd Data ─────────────────────────────────────────────────────────
export const SAMPLE_CROWD_DATA: CrowdData[] = [
  { zoneId: 'z1', zoneName: 'North Entrance', currentCount: 3200, capacity: 5000, densityLevel: 'medium', densityPercent: 64, trend: 'stable', predictedPeak: new Date(Date.now() + 30 * 60000), predictedCount: 4200 },
  { zoneId: 'z2', zoneName: 'South Entrance', currentCount: 2100, capacity: 5000, densityLevel: 'low', densityPercent: 42, trend: 'increasing', predictedPeak: new Date(Date.now() + 45 * 60000), predictedCount: 3800 },
  { zoneId: 'z3', zoneName: 'East Entrance', currentCount: 2800, capacity: 3000, densityLevel: 'critical', densityPercent: 93, trend: 'increasing', predictedPeak: new Date(Date.now() + 15 * 60000), predictedCount: 2950 },
  { zoneId: 'z4', zoneName: 'West Entrance', currentCount: 1500, capacity: 3000, densityLevel: 'low', densityPercent: 50, trend: 'stable', predictedPeak: new Date(Date.now() + 60 * 60000), predictedCount: 2200 },
  { zoneId: 'z5', zoneName: 'Lower Bowl', currentCount: 28500, capacity: 30000, densityLevel: 'high', densityPercent: 95, trend: 'stable', predictedPeak: new Date(Date.now() + 5 * 60000), predictedCount: 29800 },
  { zoneId: 'z6', zoneName: 'Upper Deck', currentCount: 17800, capacity: 20000, densityLevel: 'high', densityPercent: 89, trend: 'stable', predictedPeak: new Date(Date.now() + 10 * 60000), predictedCount: 19200 },
  { zoneId: 'z7', zoneName: 'Parking Lot A', currentCount: 6200, capacity: 8000, densityLevel: 'high', densityPercent: 78, trend: 'stable', predictedPeak: new Date(Date.now() + 120 * 60000), predictedCount: 7900 },
  { zoneId: 'z9', zoneName: 'Food Court L1', currentCount: 1600, capacity: 2000, densityLevel: 'high', densityPercent: 80, trend: 'decreasing', predictedPeak: new Date(Date.now() + 2 * 60000), predictedCount: 1650 },
];

// ── Sample Heatmap ────────────────────────────────────────────────────────────
export const SAMPLE_HEATMAP: HeatmapCell[] = Array.from({ length: 100 }, (_, i) => ({
  x: i % 10,
  y: Math.floor(i / 10),
  value: Math.floor(Math.random() * 100),
  zone: `zone-${Math.floor(Math.random() * 10)}`,
}));

// ── Sample Queue Data ─────────────────────────────────────────────────────────
export const SAMPLE_QUEUES: QueueData[] = [
  { gateId: 'g1', gateName: 'Gate A (North)', currentLength: 320, estimatedWaitMinutes: 18, throughputPerMinute: 18, isOpen: true, lane: 4 },
  { gateId: 'g2', gateName: 'Gate B (South)', currentLength: 180, estimatedWaitMinutes: 10, throughputPerMinute: 18, isOpen: true, lane: 3 },
  { gateId: 'g3', gateName: 'Gate C (East)', currentLength: 540, estimatedWaitMinutes: 32, throughputPerMinute: 17, isOpen: true, lane: 3 },
  { gateId: 'g4', gateName: 'Gate D (West)', currentLength: 90, estimatedWaitMinutes: 5, throughputPerMinute: 20, isOpen: true, lane: 4 },
  { gateId: 'g5', gateName: 'Gate E (VIP)', currentLength: 12, estimatedWaitMinutes: 1, throughputPerMinute: 25, isOpen: true, lane: 2 },
  { gateId: 'g6', gateName: 'Gate F (Accessible)', currentLength: 5, estimatedWaitMinutes: 1, throughputPerMinute: 15, isOpen: true, lane: 2 },
];

// ── Sample Alerts ─────────────────────────────────────────────────────────────
export const SAMPLE_ALERTS: Alert[] = [
  { id: 'a1', title: 'High Crowd Density — East Entrance', message: 'East Gate occupancy at 93%. Redirect fans to North or West gates immediately.', severity: 'critical', category: 'crowd', zone: 'z3', isActive: true, createdAt: new Date(Date.now() - 8 * 60000) },
  { id: 'a2', title: 'Medical Assistance Required', message: 'Section 114, Row G — guest reporting chest discomfort. Medical team dispatched.', severity: 'danger', category: 'medical', zone: 'z5', isActive: true, createdAt: new Date(Date.now() - 3 * 60000) },
  { id: 'a3', title: 'Parking Lot B Near Capacity', message: 'Parking Lot B at 96% occupancy. Redirect to Lot C via Route 17.', severity: 'warning', category: 'operational', zone: 'z8', isActive: true, createdAt: new Date(Date.now() - 15 * 60000) },
  { id: 'a4', title: 'Weather Update', message: 'Thunderstorm warning issued for 21:30 EST. Stadium roof closure in progress.', severity: 'warning', category: 'weather', isActive: true, createdAt: new Date(Date.now() - 25 * 60000) },
  { id: 'a5', title: 'Queue Normalized — Gate A', message: 'Gate A queue reduced to 18-minute wait after additional lanes opened.', severity: 'info', category: 'operational', zone: 'z1', isActive: false, createdAt: new Date(Date.now() - 40 * 60000), resolvedAt: new Date(Date.now() - 10 * 60000) },
];

// ── Sample AI Recommendations ─────────────────────────────────────────────────
export const SAMPLE_AI_RECOMMENDATIONS: AIRecommendation[] = [
  { id: 'r1', type: 'crowd', title: 'Open Gate F for general admission', description: 'East Gate is at 93% capacity. Opening Gate F can reduce queue time by an estimated 12 minutes for 600 fans currently in queue.', priority: 'high', estimatedImpact: '-12 min avg wait', actionRequired: true, generatedAt: new Date() },
  { id: 'r2', type: 'transport', title: 'Deploy 3 additional shuttle buses', description: 'Metro Line 1 is operating at 110% capacity. Shuttle deployment from parking to stadium is recommended within the next 20 minutes.', priority: 'high', estimatedImpact: '1,200 additional fans served', actionRequired: true, generatedAt: new Date() },
  { id: 'r3', type: 'sustainability', title: 'Reduce HVAC in upper deck', description: 'Upper deck occupancy allows for 15% HVAC reduction saving ~180 kWh without fan comfort impact.', priority: 'medium', estimatedImpact: '-180 kWh, -72 kg CO₂', actionRequired: false, generatedAt: new Date() },
  { id: 'r4', type: 'operational', title: 'Open additional food kiosks', description: 'Food Court Level 1 at 80% capacity. Opening 2 additional kiosks in Section C can reduce wait times significantly.', priority: 'medium', estimatedImpact: '-8 min food queue', actionRequired: false, generatedAt: new Date() },
  { id: 'r5', type: 'security', title: 'Increase patrols — Section 200s', description: 'AI crowd behavior analysis detected elevated noise patterns in sections 210-230. Recommend additional volunteer presence.', priority: 'low', estimatedImpact: 'Preventive measure', actionRequired: false, generatedAt: new Date() },
];

// ── Sample Sustainability Metrics ─────────────────────────────────────────────
export const SAMPLE_SUSTAINABILITY: SustainabilityMetrics = {
  waterUsageLiters: 128500,
  waterTarget: 150000,
  electricityKwh: 48200,
  electricityTarget: 55000,
  wasteKg: 8400,
  recycledKg: 6300,
  carbonFootprintKg: 24800,
  publicTransportPercent: 68,
  bikeParkingUsed: 342,
  solarGenerationKwh: 12400,
  timestamp: new Date(),
};

export const SAMPLE_SUSTAINABILITY_TREND: SustainabilityTrend[] = [
  { hour: '12:00', water: 8200, electricity: 3100, waste: 420, recycling: 310 },
  { hour: '13:00', water: 10400, electricity: 3800, waste: 680, recycling: 520 },
  { hour: '14:00', water: 14200, electricity: 4900, waste: 940, recycling: 720 },
  { hour: '15:00', water: 18600, electricity: 5800, waste: 1280, recycling: 980 },
  { hour: '16:00', water: 21400, electricity: 6200, waste: 1520, recycling: 1140 },
  { hour: '17:00', water: 19800, electricity: 5900, waste: 1380, recycling: 1050 },
  { hour: '18:00', water: 16200, electricity: 5100, waste: 1100, recycling: 840 },
  { hour: '19:00', water: 12400, electricity: 4800, waste: 880, recycling: 680 },
  { hour: '20:00', water: 7400, electricity: 4200, waste: 520, recycling: 400 },
];

// ── Sample Organizer Stats ────────────────────────────────────────────────────
export const SAMPLE_ORGANIZER_STATS: OrganizerStats = {
  totalAttendance: 78432,
  stadiumCapacity: 82500,
  activeAlerts: 4,
  resolvedAlerts: 12,
  activeVolunteers: 218,
  totalVolunteers: 250,
  avgQueueWaitMinutes: 14,
  parkingOccupancyPercent: 82,
  publicTransportPercent: 68,
  sustainabilityScore: 87,
};

// ── Sample Food Vendors ───────────────────────────────────────────────────────
export const SAMPLE_FOOD_VENDORS: FoodVendor[] = [
  {
    id: 'v1', name: "Uncle Sam's Grill", type: 'fast_food', zone: 'z9', level: 1,
    currentWaitMinutes: 12, rating: 4.3, isOpen: true, accessibilityFriendly: true,
    items: [
      { id: 'i1', name: 'Cheeseburger', price: 14, currency: 'USD', calories: 680, isVegetarian: false, isVegan: false, isHalal: false, isGlutenFree: false },
      { id: 'i2', name: 'Hot Dog', price: 8, currency: 'USD', calories: 380, isVegetarian: false, isVegan: false, isHalal: true, isGlutenFree: false },
      { id: 'i3', name: 'Nachos', price: 10, currency: 'USD', calories: 520, isVegetarian: true, isVegan: false, isHalal: true, isGlutenFree: true },
    ],
  },
  {
    id: 'v2', name: 'Green Bowl', type: 'healthy', zone: 'z9', level: 1,
    currentWaitMinutes: 7, rating: 4.7, isOpen: true, accessibilityFriendly: true,
    items: [
      { id: 'i4', name: 'Quinoa Salad', price: 16, currency: 'USD', calories: 340, isVegetarian: true, isVegan: true, isHalal: true, isGlutenFree: true },
      { id: 'i5', name: 'Veggie Wrap', price: 13, currency: 'USD', calories: 420, isVegetarian: true, isVegan: true, isHalal: true, isGlutenFree: false },
    ],
  },
  {
    id: 'v3', name: 'Samba Bites', type: 'local', zone: 'z9', level: 2,
    currentWaitMinutes: 18, rating: 4.5, isOpen: true, accessibilityFriendly: false,
    items: [
      { id: 'i6', name: 'Coxinha', price: 7, currency: 'USD', calories: 280, isVegetarian: false, isVegan: false, isHalal: false, isGlutenFree: false },
      { id: 'i7', name: 'Açaí Bowl', price: 12, currency: 'USD', calories: 380, isVegetarian: true, isVegan: true, isHalal: true, isGlutenFree: true },
    ],
  },
];

// ── Sample Transport Options ──────────────────────────────────────────────────
export const SAMPLE_TRANSPORT: TransportOption[] = [
  { id: 'tr1', type: 'metro', name: 'NJ Transit Train', estimatedArrivalMinutes: 8, cost: 4.5, currency: 'USD', capacity: 1200, currentOccupancy: 820, isAccessible: true, departsFrom: 'Penn Station', arrivesAt: 'MetLife Station' },
  { id: 'tr2', type: 'shuttle', name: 'Stadium Shuttle A', estimatedArrivalMinutes: 3, cost: 5, currency: 'USD', capacity: 55, currentOccupancy: 42, isAccessible: true, departsFrom: 'Lot C', arrivesAt: 'North Gate' },
  { id: 'tr3', type: 'bus', name: 'NJ Transit Bus 320', estimatedArrivalMinutes: 22, cost: 2.25, currency: 'USD', capacity: 80, currentOccupancy: 65, isAccessible: true, departsFrom: 'Secaucus Junction', arrivesAt: 'Stadium Blvd' },
  { id: 'tr4', type: 'taxi', name: 'Rideshare Drop-off Zone', estimatedArrivalMinutes: 15, capacity: 4, currentOccupancy: 0, isAccessible: false, departsFrom: 'Anywhere', arrivesAt: 'East Gate Drop-off' },
  { id: 'tr5', type: 'bike', name: 'CitiBike Station', estimatedArrivalMinutes: 0, cost: 4, currency: 'USD', capacity: 40, currentOccupancy: 18, isAccessible: false, departsFrom: 'Bike Station A', arrivesAt: 'Stadium Bike Parking' },
];

// ── Sample Volunteers ─────────────────────────────────────────────────────────
export const SAMPLE_VOLUNTEERS: Volunteer[] = [
  {
    id: 'vol1', userId: 'u1', name: 'Sarah Johnson', zone: 'North Entrance', shift: { start: new Date('2026-07-15T14:00:00'), end: new Date('2026-07-15T22:00:00') },
    status: 'active', checkedIn: true, checkInTime: new Date('2026-07-15T13:52:00'), language: ['en', 'es'],
    tasks: [
      { id: 'vt1', title: 'Gate check-in assistance', description: 'Help fans scan tickets at North Gate A', priority: 'high', status: 'in_progress', zone: 'North Entrance', aiSuggested: false },
      { id: 'vt2', title: 'Redirect fans to Gate D', description: 'East Gate is congested — direct overflow to West Gate', priority: 'high', status: 'pending', zone: 'North Entrance', aiSuggested: true },
    ],
  },
  {
    id: 'vol2', userId: 'u2', name: 'Carlos Mendez', zone: 'South Entrance', shift: { start: new Date('2026-07-15T15:00:00'), end: new Date('2026-07-15T23:00:00') },
    status: 'active', checkedIn: true, checkInTime: new Date('2026-07-15T14:58:00'), language: ['en', 'es', 'pt'],
    tasks: [
      { id: 'vt3', title: 'Accessibility assistance', description: 'Assist wheelchair users to accessible seating in sections 110-115', priority: 'medium', status: 'in_progress', zone: 'South Entrance', aiSuggested: false },
    ],
  },
];

// ── Sample Lost Items ──────────────────────────────────────────────────────────
export const SAMPLE_LOST_ITEMS: LostItem[] = [
  { id: 'li1', description: 'Blue Samsung Galaxy S24, cracked screen protector', category: 'electronics', color: 'blue', foundAt: 'Section 212, Row F', reportedBy: 'Staff001', status: 'found', createdAt: new Date(Date.now() - 45 * 60000), contactInfo: 'Lost&Found Desk, North Gate' },
  { id: 'li2', description: 'USA team jersey, size L, with #10 printed', category: 'clothing', color: 'blue/white', reportedBy: 'u_guest_302', status: 'lost', createdAt: new Date(Date.now() - 20 * 60000), contactInfo: 'fan302@email.com' },
  { id: 'li3', description: 'Child — 6-year-old boy, red cap, responding to "Leo"', category: 'children', reportedBy: 'Staff_Medical', status: 'found', foundAt: 'Medical Center, Level 1', createdAt: new Date(Date.now() - 10 * 60000), contactInfo: 'Medical Center — URGENT' },
  { id: 'li4', description: 'Black leather wallet with Brazilian flag keychain', category: 'accessories', color: 'black', reportedBy: 'u_guest_881', status: 'matched', createdAt: new Date(Date.now() - 90 * 60000), contactInfo: 'fan881@email.com' },
];

// ── Density Color Map ─────────────────────────────────────────────────────────
export const DENSITY_COLORS = {
  low: { bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'border-emerald-500/30', hex: '#10b981' },
  medium: { bg: 'bg-amber-500/20', text: 'text-amber-400', border: 'border-amber-500/30', hex: '#f59e0b' },
  high: { bg: 'bg-orange-500/20', text: 'text-orange-400', border: 'border-orange-500/30', hex: '#f97316' },
  critical: { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30', hex: '#ef4444' },
};

export const SEVERITY_COLORS = {
  info: { bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/30' },
  warning: { bg: 'bg-amber-500/20', text: 'text-amber-400', border: 'border-amber-500/30' },
  danger: { bg: 'bg-orange-500/20', text: 'text-orange-400', border: 'border-orange-500/30' },
  critical: { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30' },
};

// ── AI Suggested Chat Prompts ──────────────────────────────────────────────────
export const SUGGESTED_PROMPTS = [
  'How do I get to my seat in Section 214?',
  'Where is the nearest accessible restroom?',
  'What is the estimated wait at East Gate?',
  'Find me a vegetarian food option nearby',
  'What public transport can I take home?',
  'What are the emergency exits near me?',
  'Can you recommend parking for my return trip?',
  'Is there a nursing room available?',
];
