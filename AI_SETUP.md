# CareerPilot - AI-Powered Career Platform

## 🚀 Real AI Integration Setup

This application now includes **real AI integration** using OpenAI's GPT models for all AI agents.

### Prerequisites

1. **OpenAI API Key**: Get your API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. **Node.js**: Version 16 or higher

### Setup Instructions

#### 1. Configure API Key

Open the `.env` file in the root directory and add your OpenAI API key:

```env
VITE_OPENAI_API_KEY=sk-your-actual-api-key-here
```

**Important**: Never commit your `.env` file to version control. It's already in `.gitignore`.

#### 2. Install Dependencies

```bash
npm install
```

#### 3. Run the Application

```bash
npm run dev
```

### AI Features

All the following features now use **real AI** instead of mock responses:

#### 1. **Career Mentor AI** 💬
- Real-time career advice powered by GPT
- Personalized guidance based on your questions
- Context-aware responses

#### 2. **Resume Analyzer AI** 📄
- Actual resume analysis using AI
- ATS compatibility checking
- Personalized improvement suggestions
- Smart rewrites for bullet points

#### 3. **Interview Coach AI** 🎤
- Real-time feedback on interview answers
- Confidence and clarity scoring
- Personalized coaching tips

#### 4. **Job Matching AI** 🎯
- AI-powered job recommendations
- Skill gap analysis
- Career path suggestions

#### 5. **Learning Path Generator** 📚
- Personalized learning roadmaps
- Resource recommendations
- Timeline planning

### API Usage & Costs

- **Model Used**: GPT-3.5-Turbo (default) and GPT-4o-mini for resume analysis
- **Cost**: Approximately $0.002 per 1K tokens
- **Rate Limits**: Depends on your OpenAI plan

### Error Handling

If you see an error message like "OpenAI API key not configured":
1. Check that your `.env` file exists
2. Verify the API key is correct
3. Restart the dev server after adding the key

### Customization

You can customize AI behavior in `src/lib/aiService.ts`:
- Change models (e.g., to GPT-4 for better quality)
- Adjust temperature for creativity
- Modify system prompts for different tones

### Security Notes

- ✅ API keys are stored in `.env` (not committed to git)
- ✅ All API calls are made from the client (suitable for demo/personal use)
- ⚠️ For production, consider using a backend proxy to hide API keys

### Troubleshooting

**Problem**: "Failed to get AI response"
- **Solution**: Check your internet connection and API key validity

**Problem**: Slow responses
- **Solution**: OpenAI API can take 2-5 seconds. This is normal.

**Problem**: Rate limit errors
- **Solution**: You've exceeded your OpenAI quota. Check your usage at platform.openai.com

### Development

To add more AI features:
1. Add new functions to `src/lib/aiService.ts`
2. Import and use them in your components
3. Handle loading and error states

### Support

For issues or questions:
- Check OpenAI API status: https://status.openai.com/
- Review OpenAI documentation: https://platform.openai.com/docs

---

**Note**: This is a demo application. For production use, implement proper backend API routes to secure your API keys.
