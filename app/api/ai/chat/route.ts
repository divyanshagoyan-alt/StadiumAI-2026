// ─────────────────────────────────────────────────────────────────────────────
// StadiumAI 2026 — Secure API Route: /api/ai/chat
// Server-side Gemini API call — API key never exposed to client
// ─────────────────────────────────────────────────────────────────────────────

import { NextRequest, NextResponse } from 'next/server';
import { STADIUM_SYSTEM_PROMPT, STADIUM_FUNCTIONS } from '@/lib/gemini';
import type { ChatMessage } from '@/types';

// ── Rate limiting (in-memory, replace with Redis in production) ───────────────
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const windowMs = Number(process.env.AI_RATE_LIMIT_WINDOW_MS ?? 60000);
  const maxRequests = Number(process.env.AI_RATE_LIMIT_MAX ?? 50);
  const now = Date.now();

  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxRequests) return false;
  entry.count++;
  return true;
}

// ── Input validation ──────────────────────────────────────────────────────────
function validateInput(message: unknown, history: unknown): { ok: boolean; error?: string } {
  if (typeof message !== 'string' || message.trim().length === 0) {
    return { ok: false, error: 'Message must be a non-empty string' };
  }
  if (message.length > 2000) {
    return { ok: false, error: 'Message exceeds maximum length of 2000 characters' };
  }
  if (!Array.isArray(history)) {
    return { ok: false, error: 'History must be an array' };
  }
  return { ok: true };
}

// ── Route handler ─────────────────────────────────────────────────────────────
export async function POST(request: NextRequest) {
  try {
    // Extract IP for rate limiting
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] ?? 'anonymous';

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please wait before sending more messages.' },
        { status: 429 }
      );
    }

    const body = await request.json() as {
      message: string;
      history?: ChatMessage[];
      language?: string;
      userRole?: string;
    };

    const { message, history = [], language = 'en', userRole = 'fan' } = body;

    // Validate input
    const validation = validateInput(message, history);
    if (!validation.ok) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'AI service is not configured' }, { status: 503 });
    }

    // Build Gemini API request
    const systemContext = `${STADIUM_SYSTEM_PROMPT}\n\nUser Role: ${userRole}\nPreferred Language: ${language}\nCurrent Time: ${new Date().toISOString()}`;

    const contents = [
      ...history.slice(-8).map(msg => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }],
      })),
      { role: 'user', parts: [{ text: message }] },
    ];

    const geminiPayload = {
      system_instruction: { parts: [{ text: systemContext }] },
      contents,
      tools: [{ function_declarations: STADIUM_FUNCTIONS }],
      generation_config: {
        temperature: 0.7,
        top_p: 0.95,
        max_output_tokens: 1024,
      },
      safety_settings: [
        { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
        { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
        { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
        { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
      ],
    };

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(geminiPayload),
      }
    );

    if (!geminiRes.ok) {
      const errText = await geminiRes.text();
      console.error('[Gemini API Error]', errText);
      return NextResponse.json({ error: 'AI service temporarily unavailable' }, { status: 502 });
    }

    const geminiData = await geminiRes.json() as {
      candidates: Array<{
        content: {
          parts: Array<{
            text?: string;
            functionCall?: { name: string; args: Record<string, unknown> };
          }>;
        };
      }>;
    };

    const candidate = geminiData.candidates?.[0];
    const part = candidate?.content?.parts?.[0];

    if (!part) {
      return NextResponse.json({ error: 'No response from AI' }, { status: 502 });
    }

    // Handle function calls
    if (part.functionCall) {
      return NextResponse.json({
        content: `Processing your request for ${part.functionCall.name.replace(/_/g, ' ')}...`,
        functionCall: {
          name: part.functionCall.name,
          args: part.functionCall.args,
        },
      });
    }

    return NextResponse.json({ content: part.text ?? '' });
  } catch (error) {
    console.error('[Chat API Error]', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
