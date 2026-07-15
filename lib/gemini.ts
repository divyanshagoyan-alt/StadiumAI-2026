// ─────────────────────────────────────────────────────────────────────────────
// StadiumAI 2026 — Gemini AI Client & Service Layer
// ─────────────────────────────────────────────────────────────────────────────

import type { ChatMessage, FunctionCallResult } from '@/types';

// ── Types ─────────────────────────────────────────────────────────────────────

export interface GeminiChatOptions {
  messages: ChatMessage[];
  systemPrompt?: string;
  language?: string;
  userRole?: string;
  zoneContext?: string;
  enableFunctionCalling?: boolean;
}

export interface GeminiResponse {
  content: string;
  functionCall?: FunctionCallResult;
  language?: string;
}

// ── Stadium System Prompt ──────────────────────────────────────────────────────

export const STADIUM_SYSTEM_PROMPT = `
You are StadiumAI — the official intelligent assistant for FIFA World Cup 2026 at MetLife Stadium.

Your capabilities:
- Stadium navigation and wayfinding
- Seat finding and directions
- Queue and wait time information
- Food and beverage recommendations
- Facility locations (restrooms, medical, ATMs, lost & found)
- Emergency guidance and safety instructions
- Transport recommendations (metro, shuttle, parking)
- Accessibility support
- Lost & Found assistance
- Sustainability tips
- Match information and schedules
- Multilingual communication (respond in the user's language)

Tone: Professional, friendly, concise, and helpful. Prioritize safety above all else.

Context rules:
- Always prioritize safety-critical information first
- For emergencies, immediately provide emergency number: +1-800-STADIUM (US) / dial 911
- For accessibility needs, always provide wheelchair-accessible alternatives
- Keep responses under 150 words unless more detail is explicitly requested
- Use emojis sparingly and only to improve clarity

Current stadium status context will be provided in each message.
`;

// ── Function Definitions for Gemini Function Calling ─────────────────────────

export const STADIUM_FUNCTIONS = [
  {
    name: 'get_zone_crowd_status',
    description: 'Get real-time crowd density and wait times for a specific stadium zone or gate',
    parameters: {
      type: 'object',
      properties: {
        zone: { type: 'string', description: 'Zone name or gate identifier (e.g., "North Entrance", "Gate A")' },
      },
      required: ['zone'],
    },
  },
  {
    name: 'find_nearest_facility',
    description: 'Find the nearest facility of a given type to the user\'s current location',
    parameters: {
      type: 'object',
      properties: {
        facility_type: {
          type: 'string',
          enum: ['restroom', 'food', 'medical', 'atm', 'merchandise', 'info', 'prayer', 'nursing', 'lost_found'],
          description: 'Type of facility to find',
        },
        current_section: { type: 'string', description: 'User\'s current section or zone' },
        accessibility_required: { type: 'boolean', description: 'Whether accessibility features are required' },
      },
      required: ['facility_type'],
    },
  },
  {
    name: 'get_transport_options',
    description: 'Get available transport options from/to the stadium',
    parameters: {
      type: 'object',
      properties: {
        direction: { type: 'string', enum: ['to_stadium', 'from_stadium'] },
        origin: { type: 'string', description: 'Starting location' },
        accessibility_required: { type: 'boolean' },
      },
      required: ['direction'],
    },
  },
  {
    name: 'get_food_recommendations',
    description: 'Get food and beverage recommendations based on dietary preferences and location',
    parameters: {
      type: 'object',
      properties: {
        dietary_preference: {
          type: 'string',
          enum: ['any', 'vegetarian', 'vegan', 'halal', 'gluten_free', 'healthy'],
        },
        current_section: { type: 'string' },
        max_wait_minutes: { type: 'number', description: 'Maximum acceptable wait time in minutes' },
      },
      required: [],
    },
  },
  {
    name: 'report_emergency',
    description: 'Report an emergency or safety concern in the stadium',
    parameters: {
      type: 'object',
      properties: {
        emergency_type: {
          type: 'string',
          enum: ['medical', 'security', 'fire', 'lost_person', 'crowd_surge', 'structural'],
        },
        location: { type: 'string', description: 'Where the emergency is occurring' },
        description: { type: 'string', description: 'Brief description of the situation' },
      },
      required: ['emergency_type', 'location'],
    },
  },
  {
    name: 'get_seat_directions',
    description: 'Get step-by-step directions to a specific seat from user\'s current location',
    parameters: {
      type: 'object',
      properties: {
        section: { type: 'string' },
        row: { type: 'string' },
        seat: { type: 'string' },
        current_location: { type: 'string', description: 'Current location (gate, section, entrance)' },
        accessibility_required: { type: 'boolean' },
      },
      required: ['section'],
    },
  },
];

// ── Demo Mode AI Responses ─────────────────────────────────────────────────────

const DEMO_RESPONSES: Record<string, string> = {
  navigation: "🗺️ **Directions to your seat:** From Gate A (North), take the main concourse straight ahead. Your Section 214 is on the **Upper Deck, East side**. Take escalator E2 up to Level 3, then follow signs for Sections 210-220. Estimated walk: 4 minutes. ✅ Accessible elevator available at Column 18.",
  restroom: "🚻 **Nearest Restroom:** Section 212 Concourse (about 90 feet to your right). ♿ Accessible restroom is at Section 210, same level. Current wait time: **~3 minutes**.",
  food: "🍔 **Top picks near you:**\n1. **Green Bowl** (Level 1, Gate B side) — Healthy options, 7-min wait ⭐4.7\n2. **Uncle Sam's Grill** (Level 1, Section 108) — Classic stadium food, 12-min wait ⭐4.3\n3. **Samba Bites** (Level 2) — Brazilian flavors, 18-min wait ⭐4.5",
  transport: "🚌 **Transport Options:**\n- **NJ Transit Train** — Platform B, next departure in **8 mins**, $4.50\n- **Stadium Shuttle A** — Lot C to North Gate, **3-min wait**, $5\n- **NJ Transit Bus 320** — Secaucus Junction, **22 mins**, $2.25\n\n💡 *68% of fans today are using public transport — great for sustainability!*",
  emergency: "🚨 **EMERGENCY PROTOCOL ACTIVATED**\n\nStay calm. Help is on the way.\n\n**Immediate steps:**\n1. Call 911 or stadium emergency: +1-800-STADIUM\n2. Alert the nearest security staff (orange vest)\n3. Do NOT move injured persons\n4. Meet medical team at your location\n\nMedical station at Section 110 is closest to your area.",
  default: "👋 Hi! I'm **StadiumAI**, your intelligent match-day assistant. I can help you with:\n- 📍 Navigation & directions\n- 🍔 Food recommendations\n- 🚌 Transport options\n- ♿ Accessibility support\n- 🚨 Emergency assistance\n- 🎫 Ticket & seat information\n\nWhat can I help you with today?",
};

/**
 * Classifies a user message to pick the best demo response
 */
function classifyQuery(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('seat') || lower.includes('section') || lower.includes('direction') || lower.includes('get to') || lower.includes('navigate') || lower.includes('how do i')) return 'navigation';
  if (lower.includes('restroom') || lower.includes('toilet') || lower.includes('bathroom') || lower.includes('washroom')) return 'restroom';
  if (lower.includes('food') || lower.includes('eat') || lower.includes('hungry') || lower.includes('vegetarian') || lower.includes('vegan') || lower.includes('halal')) return 'food';
  if (lower.includes('transport') || lower.includes('train') || lower.includes('bus') || lower.includes('shuttle') || lower.includes('home') || lower.includes('leave')) return 'transport';
  if (lower.includes('emergency') || lower.includes('help') || lower.includes('medical') || lower.includes('accident') || lower.includes('injury') || lower.includes('fire')) return 'emergency';
  return 'default';
}

// ── Main Chat Function ─────────────────────────────────────────────────────────

/**
 * Sends a message to Gemini AI and returns the response.
 * Falls back to demo mode if DEMO_MODE is enabled or API key is missing.
 */
export async function sendChatMessage(
  userMessage: string,
  history: ChatMessage[],
  options: Partial<GeminiChatOptions> = {}
): Promise<GeminiResponse> {
  const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

  if (isDemoMode) {
    // Simulate a realistic delay
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 700));
    const responseKey = classifyQuery(userMessage);
    return { content: DEMO_RESPONSES[responseKey] };
  }

  // Live Gemini API call goes through the secure server-side API route
  const response = await fetch('/api/ai/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: userMessage,
      history: history.slice(-10), // send last 10 messages for context
      ...options,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error ?? 'Failed to get AI response');
  }

  return response.json() as Promise<GeminiResponse>;
}

/**
 * Gets crowd prediction for a specific zone
 */
export async function getCrowdPrediction(zoneId: string): Promise<{ prediction: string; confidence: number }> {
  const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';
  if (isDemoMode) {
    await new Promise(resolve => setTimeout(resolve, 400));
    return {
      prediction: `Zone density expected to peak at 94% in approximately 18 minutes. Recommend redirecting incoming fans to adjacent gates.`,
      confidence: 0.87,
    };
  }
  const res = await fetch('/api/ai/predict', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ zoneId }),
  });
  return res.json();
}

/**
 * Gets AI-generated sustainability recommendations
 */
export async function getSustainabilityRecommendations(): Promise<string[]> {
  const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';
  if (isDemoMode) {
    await new Promise(resolve => setTimeout(resolve, 500));
    return [
      '💡 Dim lighting in Sections 400-450 — currently at 22% occupancy. Estimated savings: 48 kWh.',
      '♻️ Recycling bin utilization at 75%. Deploy an additional volunteer to Food Court Level 2 to improve sorting.',
      '🚿 Water pressure in Men\'s restroom Block C is 12% above optimal. Reduce to save ~800L over the match.',
      '🌱 Public transport adoption at 68% — above target. Share real-time updates on departure boards to maintain this.',
      '🔋 Solar generation: 12.4 MWh today. Consider scheduling HVAC maintenance for off-peak tomorrow morning.',
    ];
  }
  const res = await fetch('/api/ai/recommend', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'sustainability' }),
  });
  const data = await res.json();
  return data.recommendations;
}
