/**
 * API Route: /api/generate
 * Handles document generation requests using Google Gemini API
 *
 * Security: API key is stored server-side in environment variables
 * This ensures the key is never exposed to the client
 */

import { NextRequest, NextResponse } from "next/server";

interface GenerateRequest {
  prompt: string;
  documentType: string;
}

/**
 * Validates the incoming request
 */
function validateRequest(body: unknown): body is GenerateRequest {
  if (!body || typeof body !== "object") return false;

  const req = body as Record<string, unknown>;
  return (
    typeof req.prompt === "string" &&
    req.prompt.trim().length > 0 &&
    typeof req.documentType === "string" &&
    req.documentType.trim().length > 0
  );
}

/**
 * Calls the Google Gemini API with the provided prompt
 */
async function callGeminiAPI(prompt: string, apiKey: string): Promise<string> {
  const apiUrl =
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

  try {
    const response = await fetch(`${apiUrl}?key=${apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 2048,
        },
      }),
    });

    // Handle API errors
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));

      // Specific error handling
      if (response.status === 401) {
        throw new Error("API key is invalid or expired");
      }
      if (response.status === 429) {
        throw new Error("Rate limit exceeded. Please try again later");
      }
      if (response.status === 500) {
        throw new Error("Gemini API service is temporarily unavailable");
      }

      throw new Error(
        errorData.error?.message || `Gemini API error: ${response.statusText}`,
      );
    }

    const data = await response.json();

    // Extract the generated content from the response
    if (
      !data.candidates ||
      !data.candidates[0] ||
      !data.candidates[0].content ||
      !data.candidates[0].content.parts ||
      !data.candidates[0].content.parts[0]
    ) {
      throw new Error("Invalid response format from Gemini API");
    }

    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Failed to call Gemini API");
  }
}

/**
 * POST /api/generate
 *
 * Generates documentation using the Gemini API
 *
 * Request body:
 * {
 *   prompt: string (the prompt to send to Gemini)
 *   documentType: string (type of document being generated)
 * }
 *
 * Response:
 * {
 *   content: string (the generated content)
 *   documentType: string
 *   timestamp: string
 *   error?: string (if an error occurs)
 * }
 */
export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json().catch(() => null);

    // Validate request
    if (!validateRequest(body)) {
      return NextResponse.json(
        {
          error:
            'Invalid request body. Missing or invalid "prompt" or "documentType" field.',
        },
        { status: 400 },
      );
    }

    // Validate API key is configured
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("GEMINI_API_KEY environment variable is not set");
      return NextResponse.json(
        {
          error:
            "Server configuration error: API key not configured. Please contact support.",
        },
        { status: 500 },
      );
    }

    // Call Gemini API
    const generatedContent = await callGeminiAPI(body.prompt, apiKey);

    // Return successful response
    return NextResponse.json(
      {
        content: generatedContent,
        documentType: body.documentType,
        timestamp: new Date().toISOString(),
      },
      { status: 200 },
    );
  } catch (error) {
    // Log error for debugging (don't expose internal details to client)
    console.error("Generation error:", error);

    const errorMessage =
      error instanceof Error
        ? error.message
        : "An unexpected error occurred during generation";

    return NextResponse.json(
      {
        error: errorMessage,
      },
      { status: 500 },
    );
  }
}

/**
 * Reject other HTTP methods
 */
export async function GET() {
  return NextResponse.json(
    { error: "Method not allowed. Use POST instead." },
    { status: 405 },
  );
}
