import { GoogleGenerativeAI } from '@google/generative-ai';
import { configs } from '../../../core/configs';

const genAI = new GoogleGenerativeAI(configs.ai.geminiKey);

export async function geminiClient(prompt: string) {
  const model = genAI.getGenerativeModel({
    model: 'gemini-1.5-flash',
  });

  const result = await model.generateContent(prompt);

  return result.response.text();
}
