import { Anthropic } from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

export async function POST(req: Request) {
  try {
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json({ error: 'Anthropic API Key not configured' }, { status: 500 });
    }

    const { text } = await req.json();

    if (!text || text.trim().length === 0) {
      return NextResponse.json({ error: 'Text input is required' }, { status: 400 });
    }

    const prompt = `Please rewrite the following text into four distinct tones: Professional, Casual, Social, and Polite.
Return ONLY a valid JSON object in the exact following format, without any markdown formatting or surrounding text:
{
  "professional": "...",
  "casual": "...",
  "social": "...",
  "polite": "..."
}

Here is the text to rewrite:
"${text}"`;

    const message = await anthropic.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 1024,
      system: 'You are a helpful text transformation assistant. You only respond with pure JSON objects.',
      messages: [
        { role: 'user', content: prompt },
        { role: 'assistant', content: '{' },
      ]
    });

    const contentBlock = message.content.find(block => block.type === 'text');
    if (!contentBlock || contentBlock.type !== 'text') {
        throw new Error("No text content returned from Anthropic");
    }

    let resultJson;
    try {
        const raw = ('{' + contentBlock.text).replace(/```json\n?|\n?```/g, '').trim();
        resultJson = JSON.parse(raw);
    } catch (e) {
        throw new Error("Failed to parse JSON from Anthropic response");
    }

    return NextResponse.json(resultJson);

  } catch (error: any) {
    console.error('Error in convert API:', error);
    return NextResponse.json(
      { error: error.message || 'An error occurred during conversion' },
      { status: 500 }
    );
  }
}
