/**
 * API Route: /api/groq-generate
 * Generates college project documents using Google Gemini API
 * API key is kept server-side via GEMINI_API_KEY in .env.local
 *
 * FIX NOTES (Gemini vs Groq/OpenAI differences):
 *  1. NO "Authorization: Bearer ..." header — Gemini uses ?key= query param
 *  2. Endpoint: v1beta/models/gemini-2.5-flash:generateContent
 *  3. Request body: { contents: [{ parts: [{ text: "..." }] }] }
 *  4. Response: data.candidates[0].content.parts[0].text
 */

import { NextRequest, NextResponse } from "next/server";

interface DocGenerateRequest {
  name: string;
  title: string;
  github: string;
  sections: string[];
  referenceContent: string;
}

// Gemini API response shape
interface GeminiResponse {
  candidates?: {
    content?: {
      parts?: { text?: string }[];
    };
  }[];
  error?: { message?: string; status?: string };
}

function buildPrompt(req: DocGenerateRequest): string {
  const sectionList = req.sections && req.sections.length > 0
    ? req.sections.map((s, i) => `${i + 1}. ${s}`).join("\n")
    : `1. Introduction
2. Literature Review / Existing System
3. Proposed System
4. System Requirements
5. System Design
6. Implementation
7. Testing
8. Conclusion
9. Future Enhancements
10. Bibliography / References`;

  const referenceBlock = req.referenceContent
    ? `\n\nReference Document Content (use this as structural and content guidance):\n${req.referenceContent.slice(0, 8000)}`
    : "";

  return `You are an AI that generates a college project document.

Reference Structure:
${sectionList}

Student Details:
Name: ${req.name || "(not provided)"}
Title: ${req.title || "(not provided)"}

GitHub Project Info:
${req.github || "(not provided)"}${referenceBlock}

Instructions:
- Follow the exact section structure given above
- Generate detailed, realistic content for each section
- Keep an academic tone appropriate for a college MCA project document
- Make it realistic and detailed with proper technical depth
- Include proper headings and sub-headings
- Each section should have at least 2-3 paragraphs of meaningful content
- If GitHub info is provided, reference the repository details naturally
- Use proper Markdown formatting

Output:
Formatted document with headings and paragraphs in Markdown format.

IMPORTANT:
- Return ONLY Markdown
- Do NOT add extra text outside the document sections
- Make it comprehensive — at least 1500 words`;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => null)) as DocGenerateRequest | null;

    if (!body) {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }

    // ✅ Read key from .env.local (GEMINI_API_KEY)
    const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
    if (!GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "Server configuration error: GEMINI_API_KEY not set in .env.local" },
        { status: 500 }
      );
    }

    const fullPrompt = buildPrompt(body);

    // ✅ Correct Gemini endpoint — key goes as ?key= query param, NOT in Authorization header
    const geminiEndpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;

    const geminiResponse = await fetch(geminiEndpoint, {
      method: "POST",
      headers: {
        // ✅ Only Content-Type needed — NO Authorization: Bearer header for Gemini
        "Content-Type": "application/json",
      },
      // ✅ Gemini body format: contents > parts > text (NOT messages[])
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: fullPrompt }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 4096,
          topP: 1,
        },
      }),
    });

    if (!geminiResponse.ok) {
      const errData = (await geminiResponse.json().catch(() => ({}))) as GeminiResponse;
      const msg =
        errData?.error?.message ||
        `Gemini API error: ${geminiResponse.status} ${geminiResponse.statusText}`;
      return NextResponse.json({ error: msg }, { status: geminiResponse.status });
    }

    const data = (await geminiResponse.json()) as GeminiResponse;

    // ✅ Gemini response path: candidates[0].content.parts[0].text
    const content = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!content) {
      return NextResponse.json(
        { error: "Empty response from Gemini API. The model returned no content." },
        { status: 500 }
      );
    }

    return NextResponse.json({ content, timestamp: new Date().toISOString() }, { status: 200 });
  } catch (err) {
    console.error("Gemini generate error:", err);
    const msg = err instanceof Error ? err.message : "Unexpected error occurred.";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ error: "Method not allowed. Use POST." }, { status: 405 });
}
