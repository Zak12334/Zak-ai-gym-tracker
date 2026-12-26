import { requireOwner } from './_auth.js';

export default async function handler(req: any, res: any) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { message, systemInstruction } = req.body;

  if (!(await requireOwner(req, res))) return;

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Backend Configuration Error: ANTHROPIC_API_KEY is missing.' });
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        // If the model declines a request, the API retries it on a fallback model
        'anthropic-beta': 'server-side-fallback-2026-07-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-5-6',
        fallbacks: 'default',
        output_config: { effort: 'medium' },
        max_tokens: 16000,
        system: systemInstruction,
        messages: [{ role: 'user', content: message }]
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      return res.status(response.status).json({ error: `Anthropic API error: ${errorText}` });
    }

    const data = await response.json();

    // Return the response text in a format compatible with the existing frontend logic
    const text = data.content?.find((block: any) => block.type === 'text')?.text;
    return res.status(200).json({ text });
  } catch (error: any) {
    console.error('IronMind Serverless Function Error:', error);
    return res.status(500).json({ error: 'Internal Logic Engine Error' });
  }
}
