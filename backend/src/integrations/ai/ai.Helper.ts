import { geminiClient } from './cleints/gemini.client';
import { openAIClient } from './cleints/openAi.client';

export type AIModel = 'gemini' | 'openAI';

export type AIModelProps = {
  model?: AIModel;
  prompt: string;
};

export const callAI = async (input: AIModelProps) => {
  try {
    if (input.model === 'gemini') {
      return await geminiClient(input.prompt);
    }

    if (input.model === 'openAI') {
      return await openAIClient(input.prompt);
    }

    return await openAIClient(input.prompt);
  } catch (error) {
    console.log('Primary AI failed, fallback to Gemini');

    return await geminiClient(input.prompt);
  }
};
