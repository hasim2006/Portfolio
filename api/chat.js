const MAX_MESSAGES = 20;
const MAX_CONTENT_LEN = 2000;
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 20;
const requestBuckets = new Map();

export function validateChatPayload(body) {
    if (!body || typeof body !== 'object') {
        return { ok: false, error: 'Request body must be a JSON object.' };
    }
    const { messages } = body;
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_MESSAGES) {
        return { ok: false, error: `messages must be a non-empty array of at most ${MAX_MESSAGES} entries.` };
    }
    const sanitized = [];
    for (const item of messages) {
        if (!item || typeof item !== 'object') {
            return { ok: false, error: 'Each message must be an object.' };
        }
        const role = item.role;
        const content = item.content;
        if (role !== 'user' && role !== 'assistant' && role !== 'system') {
            return { ok: false, error: 'Invalid message role.' };
        }
        if (typeof content !== 'string' || !content.trim() || content.length > MAX_CONTENT_LEN) {
            return { ok: false, error: `Message content must be a string between 1 and ${MAX_CONTENT_LEN} chars.` };
        }
        sanitized.push({ role, content: content.trim() });
    }
    return { ok: true, messages: sanitized };
}

function isRateLimited(clientKey, now = Date.now()) {
    const cutoff = now - WINDOW_MS;
    const recent = (requestBuckets.get(clientKey) || []).filter((ts) => ts > cutoff);
    if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
        return true;
    }
    recent.push(now);
    requestBuckets.set(clientKey, recent);
    return false;
}

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const clientIp =
        (typeof req.headers?.['x-forwarded-for'] === 'string' && req.headers['x-forwarded-for'].split(',')[0].trim()) ||
        'client';
    if (isRateLimited(clientIp)) {
        return res.status(429).json({ error: 'Rate limit exceeded. Please try again shortly.' });
    }

    const validation = validateChatPayload(req.body);
    if (!validation.ok) {
        return res.status(400).json({ error: validation.error });
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (apiKey) {
        try {
            const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${apiKey}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    messages: validation.messages,
                    model: 'llama-3.3-70b-versatile'
                }),
                signal: AbortSignal.timeout(15_000)
            });

            if (response.ok) {
                const data = await response.json();
                return res.status(200).json(data);
            }
        } catch (error) {
            console.warn('Groq API unavailable, serving fallback response:', error?.message || error);
        }
    }

    return res.status(200).json({
        choices: [
            {
                message: {
                    role: 'assistant',
                    content:
                        "Hello! I am Mohammad Hasim — an AI, Cybersecurity & Full-Stack Developer based in Bengaluru studying at JAIN University. Ask me about PhantomGrid, Threatora, TORUS Verifier, VisionExtract, or LockPoint!"
                }
            }
        ]
    });
}
