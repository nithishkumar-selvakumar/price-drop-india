import OpenAI from 'openai';
import { configs } from '../../../core/configs';

const openai = new OpenAI({
  apiKey: configs.ai.openAIKey,
});

export async function openAIClient(prompt: string) {
  const result = await openai.chat.completions.create({
    model: 'gpt-4.1-mini',
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
  });

  return result.choices[0].message.content;
}
