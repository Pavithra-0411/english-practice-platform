# 🎤 English Communication Practice Platform

An AI-powered platform to help users overcome hesitation and improve their English fluency through impromptu speech practice with in-depth AI feedback.

## 🚀 Features

- **Random Topic Generation**: Get a random conversation/GD/interview topic with a 1-minute thinking timer
- **Audio Recording**: Record your response directly from the browser using MediaRecorder API
- **Audio Upload**: Upload MP3, WAV, or M4A files as an alternative
- **AI Transcription**: Convert audio to text using Groq's Whisper API (free tier)
- **Comprehensive Feedback**: Get detailed AI-powered feedback including:
  - Grammar mistakes with corrections
  - Vocabulary enhancement suggestions
  - Filler words analysis
  - Overall fluency score (0-10) with constructive feedback

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router) + React 18 + Tailwind CSS
- **Backend**: Next.js API Routes
- **Transcription**: Groq API (Whisper Large v3)
- **AI Evaluation**: Google Gemini API (1.5 Flash)
- **Hosting**: Vercel (recommended)
- **State Management**: React Hooks

## 💰 Cost

**Completely FREE** using free tier APIs:
- Groq Whisper API: Free tier available
- Google Gemini API: Free tier available
- Vercel: Free tier for hobby projects

## 📋 Prerequisites

- Node.js 18+ and npm/yarn
- A Groq API key (free from https://console.groq.com)
- A Google Gemini API key (free from https://aistudio.google.com/app/apikey)

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Pavithra-0411/english-practice-platform.git
cd english-practice-platform
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.local.example .env.local
```

Then add your API keys:

```
GROQ_API_KEY=your_groq_api_key_here
GOOGLE_GEMINI_API_KEY=your_google_gemini_api_key_here
```

**How to get the keys:**

1. **Groq API Key**:
   - Visit https://console.groq.com
   - Sign up/Login
   - Create API key in the dashboard

2. **Google Gemini API Key**:
   - Visit https://aistudio.google.com/app/apikey
   - Click "Create API Key"
   - Copy the generated key

### 4. Run the Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
english-practice-platform/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Main app component
│   │   ├── layout.tsx            # Root layout
│   │   ├── globals.css           # Global styles
│   │   └── api/
│   │       ├── transcribe/       # Audio transcription API
│   │       └── evaluate/         # Speech evaluation API
│   ├── components/
│   │   ├── TopicScreen.tsx       # Topic display with timer
│   │   ├── AudioRecorder.tsx     # Recording/upload component
│   │   ├── FeedbackDashboard.tsx # Main feedback display
│   │   ├── GrammarCard.tsx       # Grammar corrections
│   │   ├── VocabularyCard.tsx    # Vocabulary suggestions
│   │   ├── FillerWordsCard.tsx   # Filler words analysis
│   │   ├── FluentyScoreCard.tsx  # Overall score card
│   │   └── LoadingSpinner.tsx    # Loading indicator
│   └── types/
│       └── index.ts              # TypeScript type definitions
├── public/                        # Static assets
├── .env.local                    # Environment variables (git-ignored)
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
├── next.config.js
└── README.md
```

## 🔄 Workflow

1. **Topic Generation**: User lands on the platform and sees a random topic with a 1-minute thinking timer
2. **Recording**: After thinking, user can either:
   - Record audio directly using the microphone
   - Upload a pre-recorded audio file
3. **Transcription**: Audio is sent to `/api/transcribe` which forwards it to Groq Whisper API
4. **Evaluation**: Transcript is sent to `/api/evaluate` which uses Gemini API to analyze the speech
5. **Feedback**: User receives comprehensive feedback with visualizations and suggestions
6. **Reset**: User can start another practice session

## 🎯 API Endpoints

### POST `/api/transcribe`

Converts audio file to text.

**Request**:
- Form data with `audio` file (MP3, WAV, M4A)

**Response**:
```json
{
  "transcript": "The transcribed text from the audio"
}
```

**Error Response**:
```json
{
  "error": "Error message"
}
```

### POST `/api/evaluate`

Analyzes transcript and returns detailed feedback.

**Request**:
```json
{
  "transcript": "The text to analyze"
}
```

**Response**:
```json
{
  "grammarMistakes": [
    {
      "original": "incorrect phrase",
      "corrected": "correct phrase",
      "explanation": "explanation"
    }
  ],
  "vocabularyEnhancements": [
    {
      "basic": "simple word",
      "advanced": "advanced alternative",
      "context": "when to use it"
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
    "feedback": "Overall feedback on fluency"
  }
}
```

## 🚀 Deployment

### Deploy on Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your GitHub repository
4. Add environment variables:
   - `GROQ_API_KEY`
   - `GOOGLE_GEMINI_API_KEY`
5. Deploy!

### Deploy on Other Platforms

- Ensure Node.js 18+ is supported
- Set environment variables in your platform's dashboard
- Follow platform-specific deployment instructions

## 🐛 Troubleshooting

### Microphone Permission Denied

- Check browser permissions for your site
- Clear browser cache and try again
- Use a different browser if issue persists

### Transcription Fails

- Ensure audio quality is good and speech is clear
- Check that your Groq API key is valid
- Verify file size doesn't exceed 25MB

### Evaluation Fails

- Check that your Gemini API key is valid
- Ensure transcript length is under 5000 characters
- Verify API quotas haven't been exceeded

## 📝 License

MIT License - feel free to use this project for educational and commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## 💬 Support

For issues or questions, please open an issue on GitHub.

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Groq API Documentation](https://console.groq.com/docs)
- [Google Gemini API Documentation](https://ai.google.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [MediaRecorder API](https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder)

---

**Built with ❤️ for English learners worldwide**
