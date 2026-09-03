export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { messages } = req.body || {};
    const apiKey = process.env.GROQ_API_KEY;

    if (apiKey) {
        try {
            const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    messages,
                    model: 'llama-3.3-70b-versatile'
                })
            });

            if (response.ok) {
                const data = await response.json();
                return res.status(200).json(data);
            }
        } catch (error) {
            console.warn('Groq API Error, falling back to local response:', error);
        }
    }

    // Fallback response if no API key or Groq fails
    const lastUserMsg = (messages && Array.isArray(messages)) 
        ? (messages.filter(m => m.role === 'user').pop()?.content || '') 
        : '';

    return res.status(200).json({
        choices: [
            {
                message: {
                    role: 'assistant',
                    content: `Hello! I am Mohammad Hasim 👋 Thanks for reaching out! I'm an AI & Cybersecurity engineer from Madhya Pradesh studying at JAIN University. Feel free to ask me about PhantomGrid, AI/ML, or check out my projects! 😊`
                }
            }
        ]
    });
}
