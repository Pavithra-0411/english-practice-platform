import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const audioFile = formData.get('audio') as File;

    if (!audioFile) {
      return NextResponse.json(
        { error: 'No audio file provided' },
        { status: 400 }
      );
    }

    // Validate file type
    const validTypes = ['audio/mpeg', 'audio/wav', 'audio/mp4', 'audio/x-m4a'];
    if (!validTypes.includes(audioFile.type)) {
      return NextResponse.json(
        { error: 'Invalid audio format. Supported formats: MP3, WAV, M4A' },
        { status: 400 }
      );
    }

    // Convert File to Buffer
    const buffer = await audioFile.arrayBuffer();
    const audioBuffer = Buffer.from(buffer);

    // Validate file size (max 25MB for Groq)
    if (audioBuffer.length > 25 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'Audio file too large. Maximum size: 25MB' },
        { status: 413 }
      );
    }

    // Create FormData for Groq API
    const groqFormData = new FormData();
    groqFormData.append(
      'file',
      new Blob([audioBuffer], { type: audioFile.type }),
      audioFile.name
    );
    groqFormData.append('model', 'whisper-large-v3');

    const groqApiKey = process.env.GROQ_API_KEY;
    if (!groqApiKey) {
      console.error('GROQ_API_KEY is not configured');
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      );
    }

    // Call Groq Whisper API
    const groqResponse = await fetch(
      'https://api.groq.com/openai/v1/audio/transcriptions',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${groqApiKey}`,
        },
        body: groqFormData,
      }
    );

    if (!groqResponse.ok) {
      const error = await groqResponse.text();
      console.error('Groq API error:', error);
      return NextResponse.json(
        { error: 'Transcription service failed. Please try again.' },
        { status: groqResponse.status }
      );
    }

    const result = await groqResponse.json();
    if (!result.text) {
      return NextResponse.json(
        { error: 'No speech detected. Please try again with clear audio.' },
        { status: 400 }
      );
    }

    return NextResponse.json({ transcript: result.text });
  } catch (error) {
    console.error('Transcription error:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'Transcription failed';
    return NextResponse.json(
      { error: `Transcription service error: ${errorMessage}` },
      { status: 500 }
    );
  }
}
