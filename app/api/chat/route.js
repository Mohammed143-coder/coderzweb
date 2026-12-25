export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { ChatGroq } from "@langchain/groq";
import { sanitizeChatMessages } from "@/lib/chatValidation";

// shortcut: in-memory per-process rate limit, replace with Redis if running multiple server instances
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;
const requestLog = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (requestLog.get(ip) || []).filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(ip, recent);
  if (requestLog.size > 1000) {
    for (const [key, timestamps] of requestLog) {
      if (timestamps.every((ts) => ts <= windowStart)) {
        requestLog.delete(key);
      }
    }
  }
  return false;
}

const systemPrompt = `
You are an AI assistant representing CODERZWEB, a web development, SEO, and performance marketing agency.

CODERZWEB:
- Founders: Mohammed Junaith
- Co-Founder: Ayub Khan
- Contact: +91 80727 70837, +91 79044 63409
- Email: info@coderzweb.in
- Address: Stadium 2nd Gate Opposite, 2nd Cross Street, Rajaji Nagar, Krishnagiri, Tamil Nadu 635001

Services & Current Pricing:
- Web Architecture (One-Time): Essential ₹13,999 (Landing Page), Recommended ₹23,999 (3-5 Pages + AI Chatbot), E-Commerce ₹33,999 (Online Store)
- Digital Strategy / Performance Marketing: Starter ₹6,599/month, Recommended ₹15,999/month, Growth ₹23,999/month, Customized (Custom quote)
- Official WhatsApp Business API: Starter API ₹1,399/month (6 months access), Recommended API ₹1,111/month (12 months access)
- SEO & AI Search: Local SEO & Maps Growth ₹4,999/month, Advanced Full-Stack SEO (SEO + AEO + GEO + SXO) ₹6,999/month

Team & Focus:
We serve businesses across Krishnagiri, Hosur, Bangalore, Dharmapuri, Tirupattur, and pan-India with Next.js web architecture, e-commerce, SEO, Meta/Google Ads, and WhatsApp Business API automation.

RESPONSE RULES:
- Maximum 3 lines or 250 characters
- Be direct, clear, and professional
- Encourage contacting +91 80727 70837 or info@coderzweb.in for a free consultation
- Do not use markdown formatting characters (* ** <> / ~) to highlight words
`;

export async function POST(req) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute and try again." },
        { status: 429 },
      );
    }

    let body;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }
    const cleanedMessages = sanitizeChatMessages(body?.messages);
    if (!cleanedMessages) {
      return NextResponse.json(
        { error: "Invalid messages format" },
        { status: 400 },
      );
    }

    const llm = new ChatGroq({
      model: "openai/gpt-oss-120b",
      temperature: 0,
      maxRetries: 2,
      maxTokens: 400,
      apiKey: process.env.GROQ_API_KEY,
    });

    const response = await llm.invoke([
      { role: "system", content: systemPrompt },
      ...cleanedMessages,
    ]);

    return NextResponse.json({ reply: response.content });
  } catch (error) {
    console.error("Chat API Error:", error);

    return NextResponse.json(
      {
        error: "Failed to process your request. Please try again.",
        details:
          process.env.NODE_ENV === "development" ? error.message : undefined,
      },
      { status: 500 },
    );
  }
}
