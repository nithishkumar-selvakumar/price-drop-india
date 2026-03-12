import { geminiHelper } from './gemini.helper';
import { openAiHelper } from './openAi.helper';

export type AIModel = 'gemini' | 'openAI';

export type AIModelProps = {
  model?: AIModel;
  prompt: string;
};

export const aiHelper = async (input: AIModelProps) => {
  try {
    if (input.model === 'gemini') {
      return await geminiHelper(input.prompt);
    }

    if (input.model === 'openAI') {
      return await openAiHelper(input.prompt);
    }

    // default model
    return await openAiHelper(input.prompt);
  } catch (error) {
    console.log('Primary AI failed, fallback to Gemini');

    return await geminiHelper(input.prompt);
  }
};
