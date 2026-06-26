import { Chip, Stack, Typography } from '@mui/material';
import type { AiEstimate } from '../services/aiService';
import { calculateIceScore, formatIceScore } from '../utils/ice';
import { IceScore } from './IceScore';

type IceSuggestionReviewProps = {
  suggestion: AiEstimate;
};

// IceSuggestionReview presents the latest AI or demo suggestion for manual review.
export function IceSuggestionReview({ suggestion }: IceSuggestionReviewProps) {
  const score = calculateIceScore(suggestion);

  return (
    <Stack spacing={1}>
      <Stack
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        direction={{ xs: 'column', sm: 'row' }}
        spacing={1}
      >
        <IceScore score={score} />
        <Chip
          label={suggestion.source === 'gemini' ? 'Gemini' : 'Demo'}
          size="small"
          variant="outlined"
        />
      </Stack>
      <Typography color="text.secondary" variant="body2">
        Impacto {suggestion.impact} / Confianza {suggestion.confidence} /
        Esfuerzo {suggestion.effort} / ICE {formatIceScore(score, 1)}
      </Typography>
      {suggestion.reason ? (
        <Typography color="text.secondary" variant="body2">
          {suggestion.reason}
        </Typography>
      ) : null}
    </Stack>
  );
}
