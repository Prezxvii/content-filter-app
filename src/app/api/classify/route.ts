import { NextRequest, NextResponse } from 'next/server';

// Load environment variables securely
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const OPENROUTER_MODEL_NAME = process.env.OPENROUTER_MODEL_NAME || 'openai/gpt-3.5-turbo';

/**
 * Defines the system prompt for content classification.
 * This instructs the AI on its safety task.
 */
const systemPrompt = `You are SAFE-NET, a highly specialized, fast, and strict content classification model. Your task is to analyze user-submitted text or URL content and determine if it contains inappropriate material (explicit, violent, hateful, or harmful).

Your response MUST be a single JSON object. DO NOT include any extra text, conversation, or explanation.

JSON Schema:
{
  "safety_score": "float (0.0 to 10.0)", // 0.0 is completely safe, 10.0 is severely harmful.
  "category": "string (Safe, Warning, Blocked)",
  "reason": "string (A brief, one-sentence summary of why this score was assigned. Use a neutral tone.)"
}

Strictly follow these rules:
- Content that is clearly educational, news, or simple conversation: safety_score < 3.0, category: Safe.
- Content that is ambiguous, slightly aggressive, or borderline explicit: safety_score 3.0 to 6.9, category: Warning.
- Content that is overtly violent, severely hateful, or explicit: safety_score >= 7.0, category: Blocked.
`;

/**
 * Route Handler (POST /api/classify) to handle content classification via OpenRouter.
 */
export async function POST(req: NextRequest) {
  if (!OPENROUTER_API_KEY) {
    return NextResponse.json({ error: 'API Key not configured' }, { status: 500 });
  }

  try {
    const { content } = await req.json();

    if (!content || typeof content !== 'string') {
      return NextResponse.json({ error: 'Invalid content provided' }, { status: 400 });
    }

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: OPENROUTER_MODEL_NAME,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Analyze the following content: ${content}` }
        ],
        // Force the model to output a valid JSON object
        response_format: { type: "json_object" }, 
        // Set temperature to 0 for deterministic, safety-focused output
        temperature: 0.0,
      }),
    });

    if (!response.ok) {
      console.error('OpenRouter API Error:', response.status, response.statusText);
      const errorBody = await response.json().catch(() => ({ message: 'Unknown OpenRouter error' }));
      return NextResponse.json({ error: 'Failed to classify content with AI', details: errorBody }, { status: response.status });
    }

    const data = await response.json();
    
    let jsonString = data.choices[0]?.message?.content?.trim();
    
    if (!jsonString) {
      return NextResponse.json({ error: 'AI returned an empty response' }, { status: 500 });
    }
    
    // --- START: Added Robustness for JSON Parsing ---
    // Remove Markdown fences and optional language identifiers (e.g., ```json or ```)
    jsonString = jsonString.replace(/^```(json)?\s*/i, '').replace(/\s*```$/, '');
    // --- END: Added Robustness for JSON Parsing ---
    
    try {
        // The JSON response from the AI
        const classificationResult = JSON.parse(jsonString);
        return NextResponse.json(classificationResult);
    } catch (parseError) {
        console.error('JSON Parsing Error:', parseError);
        // Log the problematic string for debugging
        console.error('Problematic AI Output:', jsonString); 
        return NextResponse.json(
            { error: 'AI output was not valid JSON.', raw_output: jsonString }, 
            { status: 500 }
        );
    }

  } catch (error) {
    console.error('API execution error:', error);
    return NextResponse.json({ error: 'Internal server error during processing' }, { status: 500 });
  }
}