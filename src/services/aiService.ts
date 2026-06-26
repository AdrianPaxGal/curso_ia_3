import type { IceValues } from '../types/ice';
import { validateIceValues } from '../utils/ice';

const GEMINI_INTERACTIONS_ENDPOINT =
  'https://generativelanguage.googleapis.com/v1beta/interactions';
const GEMINI_MODEL = 'gemini-3.5-flash';
const REQUEST_TIMEOUT_MS = 10000;

export type AiEstimateSource = 'gemini' | 'demo';

export type AiEstimateRequest = {
  title: string;
  description?: string;
  apiKey: string;
};

export type AiEstimate = IceValues & {
  reason?: string;
  source: AiEstimateSource;
};

type GeminiInteractionResponse = {
  output_text?: string;
  steps?: Array<{
    content?: Array<{
      text?: string;
      type?: string;
    }>;
    type?: string;
  }>;
};

// buildIcePrompt creates a structured prompt that asks the AI for valid JSON only.
export function buildIcePrompt({
  title,
  description,
}: Pick<AiEstimateRequest, 'title' | 'description'>) {
  return `Analiza la siguiente tarea y estima los valores ICE.

Tarea:
Titulo: ${title}
Descripcion: ${description || 'Sin descripcion adicional.'}

Devuelve solo JSON valido con esta estructura:
{
  "impact": numero del 1 al 10,
  "confidence": numero del 1 al 10,
  "effort": numero del 1 al 10,
  "reason": "explicacion breve"
}

Reglas:
- Impacto mide el valor potencial.
- Confianza mide la seguridad de que ese valor se consiga.
- Esfuerzo mide la dificultad o coste.
- Usa solo numeros enteros entre 1 y 10.`;
}

// parseAiResponse converts the model text into validated internal ICE values.
export function parseAiResponse(
  responseText: string,
): Omit<AiEstimate, 'source'> {
  const rawResponse = extractJsonText(responseText);
  const parsedResponse = JSON.parse(rawResponse) as Partial<
    IceValues & { reason: string }
  >;
  const estimate = {
    confidence: readIceNumber(parsedResponse.confidence),
    effort: readIceNumber(parsedResponse.effort),
    impact: readIceNumber(parsedResponse.impact),
    reason:
      typeof parsedResponse.reason === 'string'
        ? parsedResponse.reason.trim()
        : undefined,
  };
  const validation = validateIceValues(estimate);

  if (!validation.isValid) {
    throw new Error('La IA devolvio valores ICE fuera de rango.');
  }

  return estimate;
}

// estimateIceWithGemini sends the task details to Gemini and returns validated ICE values.
export async function estimateIceWithGemini({
  title,
  description,
  apiKey,
}: AiEstimateRequest): Promise<AiEstimate> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => {
    controller.abort();
  }, REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(GEMINI_INTERACTIONS_ENDPOINT, {
      body: JSON.stringify({
        input: buildIcePrompt({ title, description }),
        model: GEMINI_MODEL,
        store: false,
      }),
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      method: 'POST',
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error('No se pudo obtener una sugerencia de IA.');
    }

    const data = (await response.json()) as GeminiInteractionResponse;
    const responseText = extractInteractionText(data);

    return {
      ...parseAiResponse(responseText),
      source: 'gemini',
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

// extractJsonText finds a JSON object even when the model wraps it in a code block.
function extractJsonText(responseText: string) {
  const trimmedResponse = responseText.trim();
  const fencedJson = trimmedResponse.match(/```(?:json)?\s*([\s\S]*?)```/i);

  if (fencedJson?.[1]) {
    return fencedJson[1].trim();
  }

  const jsonObject = trimmedResponse.match(/\{[\s\S]*\}/);
  return jsonObject?.[0] ?? trimmedResponse;
}

// extractInteractionText reads the final text output from a Gemini Interactions response.
function extractInteractionText(data: GeminiInteractionResponse) {
  if (typeof data.output_text === 'string') {
    return data.output_text;
  }

  const textParts =
    data.steps
      ?.flatMap((step) => step.content ?? [])
      .map((part) => part.text)
      .filter((text): text is string => Boolean(text)) ?? [];

  if (textParts.length === 0) {
    throw new Error('La respuesta de IA no contiene texto interpretable.');
  }

  return textParts.join('\n');
}

// readIceNumber normalizes one numeric model field before range validation.
function readIceNumber(value: unknown) {
  const numericValue = typeof value === 'number' ? value : Number(value);
  return Math.round(numericValue);
}
