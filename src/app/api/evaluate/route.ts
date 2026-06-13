import { NextRequest, NextResponse } from 'next/server';
import type { EvaluationResponse } from '@/types';

const SYSTEM_PROMPT = `You are an expert English communication coach. Analyze the given speech transcript and provide detailed feedback in valid JSON format ONLY. Return EXACTLY this JSON structure with no additional text:
{
  "grammarMistakes": [
    {
      "original": "incorrect phrase from the transcript",
      "corrected": "correct version",
      "explanation": "brief explanation why this is wrong"
    }
  ],
  "vocabularyEnhancements": [
    {
      "basic": "simple word used in transcript",
      "advanced": "more sophisticated alternative",
      "context": "when and how to use the advanced word"
    }
  ],
  "fillerWords": {
    "um": 2,
    "ah": 1,
    "like": 3,
    "youKnow": 1,
    "basicallly": 0,
    "total": 7
  },
  "fluencyScore": {
    "score": 7,
    "feedback": "Constructive feedback on overall fluency, pacing, and communication skills"
  }
}

Rules:
1. Count filler words case-insensitively but accurately
2. Grammar mistakes should be specific sentences from the transcript
3. Vocabulary suggestions should be practical and contextual
4. Fluency score should be 0-10 based on: clarity, pacing, coherence, vocabulary range
5. Return ONLY valid JSON, no markdown, no explanations`;

export async function POST(req: NextRequest) {
  try {
    const { transcript } = await req.json();

    if (!transcript || transcript.trim().length === 0) {
      return NextResponse.json(
        { error: 'No transcript provided' },
        { status: 400 }
      );
    }

    if (transcript.length > 5000) {
      return NextResponse.json(
        { error: 'Transcript too long. Maximum 5000 characters.' },
        { status: 400 }
      );
    }

    const geminiApiKey = process.env.GOOGLE_GEMINI_API_KEY;
    if (!geminiApiKey) {
      console.error('GOOGLE_GEMINI_API_KEY is not configured');
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      );
    }

    const requestBody = {
      contents: [
        {
          parts: [
            {
              text: `${SYSTEM_PROMPT}\n\n--- TRANSCRIPT TO ANALYZE ---\n${transcript}\n--- END TRANSCRIPT ---\n\nProvide ONLY the JSON response, no additional text.`,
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
    };

    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      }
    );

    if (!geminiResponse.ok) {
      const error = await geminiResponse.text();
      console.error('Gemini API error:', error);
      return NextResponse.json(
        { error: 'Evaluation service failed. Please try again.' },
        { status: geminiResponse.status }
      );
    }

    const result = await geminiResponse.json();
    const responseText = result.candidates?.[0]?.content?.parts?.[0]?.text || '';

    if (!responseText) {
      return NextResponse.json(
        { error: 'No evaluation response received' },
        { status: 500 }
      );
    }

    // Parse JSON from response (handle markdown code blocks)
    let jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error('Could not parse JSON from response:', responseText);
      return NextResponse.json(
        { error: 'Invalid evaluation response format' },
        { status: 500 }
      );
    }

    const evaluation: EvaluationResponse = JSON.parse(jsonMatch[0]);

    // Validate response structure
    if (
      !evaluation.grammarMistakes ||
      !evaluation.vocabularyEnhancements ||
      !evaluation.fillerWords ||
      !evaluation.fluencyScore
    ) {
      throw new Error('Invalid evaluation response structure');
    }

    return NextResponse.json(evaluation);
  } catch (error) {
    console.error('Evaluation error:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'Evaluation failed';
    return NextResponse.json(
      { error: `Evaluation service error: ${errorMessage}` },
      { status: 500 }
    );
  }
}
