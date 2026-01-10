// AI Service for integrating with OpenAI and Gemini API
const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

// Rate limiting and caching
const REQUEST_CACHE = new Map<string, { data: AIResponse; timestamp: number }>();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
let lastRequestTime = 0;
const REQUEST_DELAY = 2000; // 2 seconds between requests

export interface ChatMessage {
    role: 'system' | 'user' | 'assistant';
    content: string;
}

export interface AIResponse {
    message: string;
    error?: string;
    isFromCache?: boolean;
    isFromMock?: boolean;
}

// Cache helper function
function getCachedResponse(key: string): AIResponse | null {
    const cached = REQUEST_CACHE.get(key);
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
        return { ...cached.data, isFromCache: true };
    }
    REQUEST_CACHE.delete(key);
    return null;
}

// Cache setter
function setCachedResponse(key: string, response: AIResponse): void {
    REQUEST_CACHE.set(key, { data: response, timestamp: Date.now() });
}

// Rate limiting helper
async function waitForRateLimit(): Promise<void> {
    const timeSinceLastRequest = Date.now() - lastRequestTime;
    if (timeSinceLastRequest < REQUEST_DELAY) {
        await new Promise(resolve => setTimeout(resolve, REQUEST_DELAY - timeSinceLastRequest));
    }
    lastRequestTime = Date.now();
}

// Helper to call OpenAI
async function callOpenAI(
    messages: ChatMessage[],
    model: string = 'gpt-3.5-turbo',
    temperature: number = 0.7
): Promise<AIResponse> {
    const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

    if (!OPENAI_API_KEY || OPENAI_API_KEY.includes('your_openai') || OPENAI_API_KEY.length < 10) {
        return { message: '', error: 'OpenAI API key not configured.' };
    }

    try {
        const response = await fetch(OPENAI_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${OPENAI_API_KEY.trim()}`
            },
            body: JSON.stringify({
                model,
                messages,
                temperature,
                max_tokens: 1000
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('OpenAI API Error Details:', errorData);
            throw new Error(errorData.error?.message || 'OpenAI API request failed');
        }

        const data = await response.json();
        return { message: data.choices[0]?.message?.content || 'No response generated' };
    } catch (error) {
        console.error('OpenAI Error:', error);
        return { message: '', error: error instanceof Error ? error.message : 'Unknown error' };
    }
}

// Helper to call Gemini
async function callGemini(
    prompt: string,
    systemInstruction?: string
): Promise<AIResponse> {
    if (!GEMINI_API_KEY || GEMINI_API_KEY.includes('your_gemini') || GEMINI_API_KEY.length < 10) {
        return { message: '', error: 'Gemini API key not configured.' };
    }

    // Create cache key from prompt
    const cacheKey = `gemini_${prompt.substring(0, 50)}`;
    const cached = getCachedResponse(cacheKey);
    if (cached) {
        return cached;
    }

    // Using gemini-2.0-flash which is the latest and most capable model
    const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY.trim()}`;

    try {
        // Apply rate limiting
        await waitForRateLimit();

        const response = await fetch(GEMINI_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [
                    {
                        parts: [{ text: `${systemInstruction ? `${systemInstruction}\n\n` : ''}${prompt}` }]
                    }
                ],
                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 1000,
                }
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('Gemini API Error Details:', errorData);
            
            // Check for quota exceeded error
            if (errorData.error?.message?.includes('quota') || errorData.error?.message?.includes('Quota')) {
                const errorMsg = 'API quota exceeded. Please wait a moment and try again, or check your billing plan at https://ai.google.dev/pricing';
                return { message: '', error: errorMsg, isFromMock: true };
            }
            
            throw new Error(errorData.error?.message || 'Gemini API request failed');
        }

        const data = await response.json();
        const result = { message: data.candidates[0]?.content?.parts[0]?.text || 'No response generated' };
        setCachedResponse(cacheKey, result);
        return result;
    } catch (error) {
        console.error('Gemini Error:', error);
        return { message: '', error: error instanceof Error ? error.message : 'Unknown error' };
    }
}

// General AI call that prioritizes Gemini for browser compatibility
export async function getAIContent(prompt: string, systemPrompt?: string): Promise<AIResponse> {
    // Prefer Gemini in browser to avoid OpenAI CORS issues
    if (GEMINI_API_KEY && !GEMINI_API_KEY.includes('your_gemini') && GEMINI_API_KEY.length > 10) {
        const response = await callGemini(prompt, systemPrompt);
        // If we get a quota error, provide helpful message
        if (response.error && response.error.includes('quota')) {
            return {
                message: '⚠️ API quota exceeded. Your request cannot be processed right now. Please:\n\n1. Wait a few minutes and try again\n2. Check your Gemini API billing plan at https://ai.google.dev/pricing\n3. Upgrade to a paid plan for higher limits\n\nDuring this period, you can still explore other features in the dashboard.',
                error: response.error,
                isFromMock: true
            };
        }
        return response;
    }

    if (OPENAI_API_KEY && !OPENAI_API_KEY.includes('your_openai') && OPENAI_API_KEY.length > 10) {
        return callOpenAI([
            { role: 'system', content: systemPrompt || 'You are a helpful career assistant.' },
            { role: 'user', content: prompt }
        ]);
    }

    return { message: '', error: 'No valid AI API keys detected. Please check your .env file.', isFromMock: true };
}


// Career Mentor AI
export async function getCareerAdvice(userMessage: string, context?: string): Promise<AIResponse> {
    const systemPrompt = `You are an expert career advisor and mentor. You provide personalized, actionable career advice. 
  Be empathetic, professional, and focus on practical steps. Keep responses concise but helpful.
  ${context ? `User context: ${context}` : ''}`;

    return getAIContent(userMessage, systemPrompt);
}

// Resume Analysis AI
export async function analyzeResume(resumeText: string): Promise<AIResponse> {
    const systemPrompt = `You are an expert resume reviewer and ATS specialist. Analyze the resume and provide:
  1. Overall score (0-100)
  2. Key strengths (2-3 points)
  3. Areas for improvement (2-3 points)
  4. ATS optimization tips
  5. Specific actionable recommendations
  
  Format your response in a structured way with clear sections. If you can, start the response with "Score: [number]" followed by other details.`;

    return getAIContent(`Please analyze this resume content:\n\n${resumeText}`, systemPrompt);
}

// Interview Coach AI
export async function getInterviewFeedback(
    question: string,
    userAnswer: string,
    jobRole?: string
): Promise<AIResponse> {
    const systemPrompt = `You are an expert interview coach. Analyze the candidate's answer and provide:
  Confidence Score: [0-100]
  Clarity Score: [0-100]
  Keywords Match: [0-100]%
  
  Strengths:
  - [point 1]
  - [point 2]
  
  Weaknesses:
  - [point 1]
  - [point 2]
  
  Feedback: [detailed feedback]
  
  ${jobRole ? `The role is: ${jobRole}` : ''}
  Be constructive and encouraging.`;

    return getAIContent(`Question: ${question}\nCandidate Answer: ${userAnswer}\n\nPlease analyze and provide feedback in the requested format.`, systemPrompt);
}

// Learning Path AI
export async function generateLearningPath(
    currentSkills: string[],
    targetRole: string,
    timeframe: string
): Promise<AIResponse> {
    const systemPrompt = `You are a learning path architect. Create a personalized learning roadmap with:
  1. Skill gaps to fill
  2. Recommended courses/resources
  3. Learning timeline
  4. Milestones and checkpoints
  5. Practice project ideas
  
  Make it practical and achievable.`;

    return getAIContent(`Create a learning path for me:
    Current Skills: ${currentSkills.join(', ')}
    Target Role: ${targetRole}
    Timeframe: ${timeframe}`, systemPrompt);
}

// Market Insights AI
export async function getMarketAnalysis(region: string = 'India'): Promise<AIResponse> {
    const systemPrompt = `You are a job market analyst. Provide 2-3 sentences of real-time insights for the tech job market in ${region}. 
  Focus on high-demand skills and industry shifts. Keep it professional and data-driven.`;

    return getAIContent(`What are the latest tech job market trends in ${region}?`, systemPrompt);
}
