import { Paper, Stack, TextField, Typography } from '@mui/material';
import type { AiEstimate } from '../services/aiService';
import { ErrorMessage } from './ErrorMessage';
import { EstimateIceButton } from './EstimateIceButton';
import { IceSuggestionReview } from './IceSuggestionReview';

type AiSuggestionPanelProps = {
  apiKey: string;
  error: string | null;
  isLoading: boolean;
  suggestion: AiEstimate | null;
  onApiKeyChange: (apiKey: string) => void;
  onEstimate: () => void;
};

// AiSuggestionPanel groups the async ICE estimation controls and recoverable states.
export function AiSuggestionPanel({
  apiKey,
  error,
  isLoading,
  suggestion,
  onApiKeyChange,
  onEstimate,
}: AiSuggestionPanelProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        border: 1,
        borderColor: 'divider',
        p: 2,
      }}
    >
      <Stack spacing={2}>
        <Stack
          alignItems={{ xs: 'stretch', sm: 'center' }}
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          spacing={2}
        >
          <Typography component="h3" sx={{ fontWeight: 700 }}>
            Sugerencia ICE
          </Typography>
          <EstimateIceButton isLoading={isLoading} onClick={onEstimate} />
        </Stack>

        <TextField
          fullWidth
          label="API key Gemini opcional"
          onChange={(event) => {
            onApiKeyChange(event.target.value);
          }}
          type="password"
          value={apiKey}
        />

        {error ? <ErrorMessage message={error} /> : null}
        {suggestion ? <IceSuggestionReview suggestion={suggestion} /> : null}
      </Stack>
    </Paper>
  );
}
