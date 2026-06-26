import type { AiEstimate } from './aiService';

const HIGH_IMPACT_WORDS = [
  'urgente',
  'cliente',
  'ingresos',
  'venta',
  'bloqueo',
];
const HIGH_EFFORT_WORDS = ['investigar', 'migrar', 'redisenar', 'rediseñar'];
const LOW_EFFORT_WORDS = ['copy', 'texto', 'ajustar', 'revisar'];

// estimateIceWithDemo creates a deterministic classroom suggestion without an API key.
export async function estimateIceWithDemo(
  title: string,
  description?: string,
): Promise<AiEstimate> {
  const taskText = `${title} ${description ?? ''}`.toLowerCase();
  const hasHighImpactSignal = HIGH_IMPACT_WORDS.some((word) =>
    taskText.includes(word),
  );
  const hasHighEffortSignal = HIGH_EFFORT_WORDS.some((word) =>
    taskText.includes(word),
  );
  const hasLowEffortSignal = LOW_EFFORT_WORDS.some((word) =>
    taskText.includes(word),
  );
  const hasDetailedDescription = taskText.length > 80;

  await delay(500);

  return {
    confidence: hasDetailedDescription ? 8 : 6,
    effort: hasHighEffortSignal ? 7 : hasLowEffortSignal ? 3 : 5,
    impact: hasHighImpactSignal ? 9 : 6,
    reason: 'Estimacion demo basada en palabras clave de la tarea.',
    source: 'demo',
  };
}

// delay simulates network latency so loading states remain visible in demo mode.
function delay(milliseconds: number) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, milliseconds);
  });
}
