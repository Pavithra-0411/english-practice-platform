'use client';

import { useRef, useState } from 'react';

interface AudioRecorderProps {
  onTranscriptReady: (transcript: string) => void;
  isLoading: boolean;
}

export default function AudioRecorder({ onTranscriptReady, isLoading }: AudioRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const startRecording = async () => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);

      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Microphone access denied';
      setError(`Mic Error: ${errorMessage}. Please check permissions.`);
      console.error('Recording error:', err);
    }
  };

  const stopRecording = async () => {
    if (!mediaRecorderRef.current) return;

    mediaRecorderRef.current.stop();
    setIsRecording(false);

    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    mediaRecorderRef.current.onstop = async () => {
      const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
      await transcribeAudio(audioBlob);
    };
  };

  const transcribeAudio = async (audioBlob: Blob) => {
    try {
      setError(null);
      setUploadProgress(0);

      const formData = new FormData();
      formData.append('audio', audioBlob, 'recording.wav');

      const response = await fetch('/api/transcribe', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Transcription failed');
      }

      const data = await response.json();
      onTranscriptReady(data.transcript);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Transcription failed';
      setError(`Transcription Error: ${errorMessage}`);
      console.error('Transcription error:', err);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const validTypes = ['audio/mpeg', 'audio/wav', 'audio/mp4', 'audio/x-m4a'];
    if (!validTypes.includes(file.type)) {
      setError('Invalid audio format. Supported: MP3, WAV, M4A');
      return;
    }

    await transcribeAudio(file);
  };

  return (
    <div className="card mx-auto max-w-2xl">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">🎤 Record Your Response</h2>

      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded">
          <p className="font-semibold">⚠️ Error</p>
          <p>{error}</p>
        </div>
      )}

      {/* Recording Section */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8 mb-8 border-2 border-blue-200">
        <div className="text-center mb-6">
          {isRecording && (
            <div className="inline-block">
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="font-semibold text-red-600">Recording</span>
              </div>
            </div>
          )}
          <div className="text-4xl font-mono font-bold text-gray-800 mb-4">
            {String(Math.floor(recordingTime / 60)).padStart(2, '0')}:
            {String(recordingTime % 60).padStart(2, '0')}
          </div>
        </div>

        <div className="flex gap-4 justify-center flex-wrap">
          {!isRecording ? (
            <button
              onClick={startRecording}
              disabled={isLoading}
              className="btn btn-primary disabled:opacity-50"
            >
              🎙️ Start Recording
            </button>
          ) : (
            <button onClick={stopRecording} className="btn btn-danger">
              ⏹️ Stop Recording
            </button>
          )}
        </div>
      </div>

      {/* Upload Section */}
      <div className="border-t pt-6">
        <p className="text-gray-600 font-semibold mb-4 text-center">OR</p>
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition"
        >
          <p className="text-gray-600 mb-2">📁 Upload Audio File</p>
          <p className="text-sm text-gray-500">MP3, WAV, or M4A (Max 25MB)</p>
          <input
            ref={fileInputRef}
            type="file"
            accept=".mp3,.wav,.m4a"
            onChange={handleFileUpload}
            className="hidden"
            disabled={isLoading}
          />
        </div>
      </div>

      {uploadProgress > 0 && uploadProgress < 100 && (
        <div className="mt-6">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${uploadProgress}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-600 mt-2 text-center">Uploading... {uploadProgress}%</p>
        </div>
      )}
    </div>
  );
}
