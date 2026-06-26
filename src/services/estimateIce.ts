import {
  type AiEstimate,
  type AiEstimateRequest,
  estimateIceWithGemini,
} from './aiService';
import { estimateIceWithDemo } from './demoAiService';

export type EstimateIceInput = Omit<AiEstimateRequest, 'apiKey'> & {
  apiKey?: string;
};

// estimateIceFromTask selects Gemini when a key is provided and demo mode otherwise.
export async function estimateIceFromTask({
  title,
  description,
  apiKey,
}: EstimateIceInput): Promise<AiEstimate> {
  const trimmedApiKey = apiKey?.trim();

  if (!trimmedApiKey) {
    return estimateIceWithDemo(title, description);
  }

  return estimateIceWithGemini({
    apiKey: trimmedApiKey,
    description,
    title,
  });
}
