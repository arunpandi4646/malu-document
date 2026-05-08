/**
 * Gemini API Client
 * Handles content generation using Google's Gemini API
 */

interface GeminiRequest {
  prompt: string;
  documentType: string;
}

interface GeminiResponse {
  content: string;
  documentType: string;
  timestamp: string;
}

/**
 * Calls the backend API to generate documentation using Gemini
 * @param request - The generation request containing prompt and document type
 * @returns Promise containing the generated content
 */
export async function generateWithGemini(
  request: GeminiRequest,
): Promise<GeminiResponse> {
  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(request),
    });

    // Check if response is ok
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.error || `API request failed with status ${response.status}`,
      );
    }

    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Gemini API Error: ${error.message}`);
    }
    throw new Error("An unknown error occurred while generating documentation");
  }
}

/**
 * Builds a prompt for README documentation generation
 */
export function buildReadmePrompt(codeContext: string): string {
  return `Based on the following source code and project structure, generate a comprehensive README.md file that includes:
- Project title and description
- Installation instructions
- Usage examples
- Features list
- Project structure overview
- Contributing guidelines
- License information

Source Code Context:
${codeContext}

Generate the README in markdown format with clear sections and formatting.`;
}

/**
 * Builds a prompt for function documentation generation
 */
export function buildFunctionDocPrompt(codeContext: string): string {
  return `Based on the following source code, generate detailed function-level documentation that includes:
- Function name and signature
- Purpose and description
- Parameters with types
- Return values
- Examples of usage
- Potential errors or exceptions
- Related functions

Source Code Context:
${codeContext}

Format the documentation as clear, structured markdown.`;
}

/**
 * Builds a prompt for API documentation generation
 */
export function buildApiDocPrompt(codeContext: string): string {
  return `Based on the following source code, generate comprehensive API documentation that includes:
- Endpoint paths (GET, POST, PUT, DELETE, etc.)
- Request/response schemas
- Authentication requirements
- Error responses with status codes
- Example requests and responses
- Rate limiting information
- Base URL and versioning

Source Code Context:
${codeContext}

Format as detailed API documentation in markdown.`;
}

/**
 * Builds a prompt for unit test case generation
 */
export function buildTestPrompt(codeContext: string): string {
  return `Based on the following source code, generate comprehensive unit test cases that:
- Cover all main functions and methods
- Include positive and negative test scenarios
- Test edge cases and error handling
- Follow testing best practices
- Use appropriate assertions
- Are well-documented with comments

Source Code Context:
${codeContext}

Generate test cases in a common testing framework format (Jest/Vitest for JavaScript/TypeScript).`;
}
