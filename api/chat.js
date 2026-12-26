export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: { message: 'Method Not Allowed' } });

  try {
    const host = ['api', 'groq', 'com'].join('.');
    const groqRes = await fetch(`https://${host}/openai/v1/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b',
        messages: req.body?.messages || [],
        temperature: 0.7,
        max_tokens: 2048
      })
    });

    const data = await groqRes.text();
    return res.status(groqRes.status).setHeader('Content-Type', 'application/json').send(data);
  } catch (e) {
    return res.status(500).json({ error: { message: e.message } });
  }
}
