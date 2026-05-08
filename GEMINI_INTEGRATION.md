# Gemini API Integration Documentation

## Overview

This document describes the integration of Google's Gemini API with the CodeDocAI application for automated documentation generation.

## Architecture

### Components

1. **Frontend (React/Next.js)**
   - Located in: `app/dashboard/generate/page.tsx`
   - Manages user interface and state for document generation
   - Collects user input for documentation types

2. **Backend API Route (Next.js)**
   - Located in: `app/api/generate/route.ts`
   - Securely handles Gemini API calls using server-side API key
   - Returns generated documentation content

3. **Gemini Client Library**
   - Located in: `lib/gemini.ts`
   - Provides utility functions for API communication
   - Includes prompt builders for different documentation types

4. **Environment Configuration**
   - `.env.local` - Contains the Gemini API key (not committed to git)
   - `.env.local.example` - Template for environment variables

## Security Considerations

### API Key Management

**CRITICAL**: The Gemini API key is a sensitive credential that should never be exposed in client-side code.

**Implementation Strategy**:

- API key is stored exclusively in `.env.local` (server-side only)
- The backend API route (`/app/api/generate/route.ts`) is the only place that accesses the key
- The frontend never directly calls the Gemini API
- All API calls go through the secure backend route

**Exposed Key Handling**:
⚠️ **IMPORTANT**: The API key you provided has been exposed in this conversation. Please rotate/regenerate it immediately:

1. Go to https://makersuite.google.com/app/apikey
2. Delete or disable the current key
3. Create a new key and update it in `.env.local`

### Request Validation

The backend API validates all incoming requests:

```typescript
- Checks for required fields (prompt, documentType)
- Validates field types and content
- Rejects malformed requests with appropriate error codes
```

### Error Handling

Comprehensive error handling at multiple levels:

1. **Validation errors** - Return 400 Bad Request
2. **Authentication errors** - Return 401 Unauthorized (invalid API key)
3. **Rate limiting** - Return 429 Too Many Requests
4. **Service errors** - Return 500 Internal Server Error
5. **Client-side error handling** - User-friendly error messages

## Implementation Details

### Data Flow

```
User selects documentation types
    ↓
User clicks "Generate Documentation"
    ↓
Frontend sends request to /api/generate
    ↓
Backend validates request
    ↓
Backend calls Gemini API with secure API key
    ↓
Backend returns generated content
    ↓
Frontend displays results and offers downloads
```

### Documentation Types

1. **README Documentation** - Project overview and setup guide
2. **Function Documentation** - Detailed function-level docs
3. **API Documentation** - Endpoint and schema documentation
4. **Unit Test Cases** - AI-generated test suites

Each type has a dedicated prompt builder function that structures the request for optimal Gemini output.

## API Endpoint

### POST /api/generate

**Request**:

```json
{
  "prompt": "string - the prompt to send to Gemini",
  "documentType": "string - type of document (readme|functions|api|tests)"
}
```

**Response (Success)**:

```json
{
  "content": "string - the generated documentation",
  "documentType": "string - echoed from request",
  "timestamp": "string - ISO 8601 timestamp"
}
```

**Response (Error)**:

```json
{
  "error": "string - human-readable error message"
}
```

**Status Codes**:

- 200: Success
- 400: Invalid request
- 401: API key invalid or expired
- 429: Rate limit exceeded
- 500: Server error

## Configuration

### Environment Variables

Create a `.env.local` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

**Getting a Gemini API Key**:

1. Visit https://makersuite.google.com/app/apikey
2. Click "Create API Key"
3. Copy the generated key
4. Paste it in `.env.local`

## Frontend Components

### State Management

The generate page manages the following state:

```typescript
- step: "source" | "options" | "generating" | "complete"
- source: "upload" | "github" | null
- selectedOptions: DocumentType[]
- generatedDocs: GeneratedDoc[]
- error: string | null
- isGenerating: boolean
```

### Key Functions

1. **toggleOption()**
   - Manages which documentation types are selected

2. **handleGenerate()**
   - Orchestrates the generation process
   - Calls backend API for each selected documentation type
   - Updates state with results

3. **downloadDoc()**
   - Generates downloadable files
   - Creates appropriate file formats (Markdown or TypeScript)

## Testing the Integration

### Manual Testing

1. Navigate to the Generate Documentation page
2. Select documentation types
3. Click "Generate Documentation"
4. Wait for generation to complete
5. Review generated content
6. Download files individually or all at once

### Error Testing

Test error handling:

- Disable network to test connectivity errors
- Invalid API key to test authentication errors
- Multiple rapid requests to test rate limiting

## Performance Considerations

- **Timeout**: The Gemini API calls have reasonable timeouts
- **Concurrency**: All selected documentation types are generated in parallel using `Promise.allSettled()`
- **Error Resilience**: If one generation fails, others continue (partial success handling)

## Future Enhancements

1. **File Upload Handling** - Actually process uploaded ZIP files
2. **GitHub Integration** - Connect to GitHub repositories
3. **Caching** - Cache generated documents for repeated requests
4. **User Preferences** - Save user's generation preferences
5. **Custom Prompts** - Allow users to customize generation prompts
6. **Cost Tracking** - Monitor API usage and costs
7. **Batch Processing** - Handle multiple projects at once

## Troubleshooting

### "API key is invalid or expired"

- Check `.env.local` exists
- Verify API key is correct
- Regenerate key from https://makersuite.google.com/app/apikey

### Generation takes too long

- Normal timeout is 60 seconds
- Large codebases may take longer
- Check browser console for specific errors

### "Rate limit exceeded"

- Wait a few minutes before trying again
- Check Gemini API quota at https://makersuite.google.com

### Files won't download

- Check browser console for errors
- Ensure file is not empty
- Try a different browser

## Support

For issues or questions:

1. Check error messages in browser console
2. Review Gemini API documentation: https://ai.google.dev/
3. Check Next.js documentation: https://nextjs.org/docs

---

**Last Updated**: April 2026
**API Version**: Gemini Pro (generativelanguage.googleapis.com/v1beta)
**Next.js Version**: 16.x
