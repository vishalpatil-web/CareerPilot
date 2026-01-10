# Gemini API Quota Management Guide

## Problem: "Quota exceeded for metric..."

You've hit the free tier rate limits of the Gemini API. This is normal when testing extensively.

## Solutions

### 1. **Wait for Rate Limit Reset** ⏰
- Free tier quota resets every 24 hours
- Currently you cannot make requests until the quota resets
- Message tells you approximately how long to wait

### 2. **Upgrade to Paid Plan** 💳 (Recommended for Production)
- Go to: https://ai.google.dev/pricing
- Switch from free tier to pay-as-you-go
- Get significantly higher limits
- Only pay for what you use

### 3. **Optimize Your Usage** 🎯

#### What's Been Implemented:
- ✅ **Request Caching**: Identical requests within 5 minutes are cached
- ✅ **Rate Limiting**: 2-second delay between API calls to prevent quota spikes
- ✅ **Error Handling**: Better error messages with helpful links
- ✅ **Graceful Degradation**: App continues working during quota limits

#### How to Further Optimize:
1. **Avoid Repeated Queries**: Don't ask the same question multiple times
2. **Batch Requests**: Combine related questions into one request
3. **Use Draft Mode**: Test prompts with smaller inputs first
4. **Clear Browser Cache**: If needed, use `localStorage.clear()` in console

### 4. **Check Your Usage**
- Monitor dashboard: https://ai.dev/rate-limit
- View request history in Google Cloud Console
- Set up billing alerts to avoid surprises

## How the Fix Works

### Smart Caching System
```javascript
// 5-minute cache prevents duplicate API calls
// Same question in quick succession = instant response
```

### Rate Limiting
```javascript
// 2-second delay between requests
// Prevents quota exhaustion from rapid-fire requests
```

### Better Error Messages
- Clear explanation of the problem
- Direct links to billing and monitoring pages
- Instructions for resolution

## Free Tier Limits
- **RPM (Requests Per Minute)**: Low limit
- **Daily Quota**: Limited tokens/day
- **Best For**: Development, testing, demos

## For Development

### Environment Setup
```bash
# .env file
VITE_GEMINI_API_KEY=your_api_key_here
```

### Test Without Hitting Quota
1. Use cached responses during development
2. Test with mock data first
3. Use browser DevTools → Application → Local Storage → Check REQUEST_CACHE

### During Development Sessions
- First 5-10 requests are real
- Subsequent identical requests use cache
- Rotating between different questions = more actual API calls

## Recommended Workflow

1. **During Development**: Use free tier with caching
2. **Before Launch**: Set up paid plan
3. **In Production**: Monitor usage daily
4. **Cost Estimation**: 
   - Small app: ~$1-5/month
   - Medium app: ~$10-50/month
   - Large app: Negotiate custom pricing

## Troubleshooting

### "Still getting quota errors"
- Check it's been >24 hours since last heavy usage
- Verify you're using the latest API key
- Clear browser cache and localStorage
- Try incognito/private window

### "Want to switch to OpenAI"
- Set `VITE_OPENAI_API_KEY` in .env
- App automatically falls back to OpenAI if Gemini quota exceeded

### "Need immediate solution"
- Use OpenAI API (has different rate limits)
- Upgrade Gemini plan to paid
- Wait 24 hours for free tier reset

## Support Resources
- Gemini API Docs: https://ai.google.dev/docs
- Rate Limits: https://ai.google.dev/gemini-api/docs/rate-limits
- Pricing: https://ai.google.dev/pricing
- Status: https://status.cloud.google.com

---

**Last Updated**: January 9, 2026
**Implemented**: Request caching, rate limiting, improved error handling
