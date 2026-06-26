import { Box, Button, Stack, TextField, Typography } from '@mui/material';
import { FormEvent, useMemo, useState } from 'react';
import { DEFAULT_ICE_VALUES } from '../constants/ice';
import type { AiEstimate } from '../services/aiService';
import { estimateIceFromTask } from '../services/estimateIce';
import type { IceValues } from '../types/ice';
import type { TaskInput } from '../types/task';
import {
  calculateIceScore,
  formatIceScore,
  validateIceValues,
} from '../utils/ice';
import { ErrorMessage } from './ErrorMessage';
import { AiSuggestionPanel } from './AiSuggestionPanel';
import { IceManualInputs } from './IceManualInputs';

type TaskFormProps = {
  onCancel: () => void;
  onReviewTask: (taskInput: TaskInput) => void;
};

// TaskForm captures the manual task details before the confirmation review.
export function TaskForm({ onCancel, onReviewTask }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [iceValues, setIceValues] = useState<IceValues>(DEFAULT_ICE_VALUES);
  const [apiKey, setApiKey] = useState('');
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiSuggestion, setAiSuggestion] = useState<AiEstimate | null>(null);
  const [isEstimating, setIsEstimating] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const iceValidation = useMemo(
    () => validateIceValues(iceValues),
    [iceValues],
  );
  const iceScore = iceValidation.isValid
    ? calculateIceScore(iceValues)
    : undefined;
  const hasTitleError = hasSubmitted && title.trim().length === 0;

  // handleIceValueChange updates one ICE field and keeps the score derived from state.
  const handleIceValueChange = (field: keyof IceValues, value: number) => {
    setIceValues((currentValues) => ({
      ...currentValues,
      [field]: value,
    }));
  };

  // handleEstimateIce requests an AI suggestion and applies valid returned values.
  const handleEstimateIce = async () => {
    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    if (!trimmedTitle) {
      setHasSubmitted(true);
      setAiError('Escribe un titulo antes de solicitar la sugerencia.');
      return;
    }

    setAiError(null);
    setIsEstimating(true);

    try {
      const suggestion = await estimateIceFromTask({
        apiKey,
        description: trimmedDescription || undefined,
        title: trimmedTitle,
      });

      setAiSuggestion(suggestion);
      setIceValues({
        confidence: suggestion.confidence,
        effort: suggestion.effort,
        impact: suggestion.impact,
      });
    } catch {
      setAiError(
        'No se pudo estimar ICE con IA. Puedes continuar editando los valores manualmente.',
      );
    } finally {
      setIsEstimating(false);
    }
  };

  // handleSubmit validates the form and sends valid values to the review step.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasSubmitted(true);

    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    if (!trimmedTitle) {
      setFormError('Escribe un titulo para guardar la tarea.');
      return;
    }

    if (!iceValidation.isValid) {
      setFormError('Impacto, confianza y esfuerzo deben estar entre 1 y 10.');
      return;
    }

    setFormError(null);
    onReviewTask({
      ...iceValues,
      description: trimmedDescription || undefined,
      title: trimmedTitle,
    });
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Stack spacing={3}>
        {formError ? <ErrorMessage message={formError} /> : null}

        <TextField
          autoFocus
          error={hasTitleError}
          fullWidth
          helperText={hasTitleError ? 'El titulo es obligatorio.' : ' '}
          label="Titulo"
          onChange={(event) => {
            setTitle(event.target.value);
          }}
          required
          value={title}
        />

        <TextField
          fullWidth
          label="Descripcion"
          minRows={3}
          multiline
          onChange={(event) => {
            setDescription(event.target.value);
          }}
          value={description}
        />

        <AiSuggestionPanel
          apiKey={apiKey}
          error={aiError}
          isLoading={isEstimating}
          onApiKeyChange={setApiKey}
          onEstimate={handleEstimateIce}
          suggestion={aiSuggestion}
        />

        <Box>
          <Typography component="h3" sx={{ fontWeight: 700, mb: 2 }}>
            Valores ICE
          </Typography>
          <IceManualInputs
            onChange={handleIceValueChange}
            showErrors={hasSubmitted}
            values={iceValues}
          />
          <Typography color="text.secondary" sx={{ mt: 1 }} variant="body2">
            ICE calculado:{' '}
            {iceScore === undefined
              ? 'Completa valores validos'
              : formatIceScore(iceScore, 1)}
          </Typography>
        </Box>

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="flex-end"
          spacing={1}
        >
          <Button onClick={onCancel}>Cancelar</Button>
          <Button type="submit" variant="contained">
            Revisar tarea
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
