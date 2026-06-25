import { ICE_SCORE_DECIMALS, ICE_SCORE_LIMITS } from '../constants/ice';
import type { IceValidationResult, IceValues } from '../types/ice';

// isIceValueInRange verifies that one ICE value is numeric and within the accepted scale.
export function isIceValueInRange(value: number) {
  return (
    Number.isFinite(value) &&
    value >= ICE_SCORE_LIMITS.min &&
    value <= ICE_SCORE_LIMITS.max
  );
}

// validateIceValues checks Impact, Confidence and Effort before calculating a score.
export function validateIceValues(values: IceValues): IceValidationResult {
  const errors: string[] = [];

  if (!isIceValueInRange(values.impact)) {
    errors.push('Impact must be between 1 and 10.');
  }

  if (!isIceValueInRange(values.confidence)) {
    errors.push('Confidence must be between 1 and 10.');
  }

  if (!isIceValueInRange(values.effort)) {
    errors.push('Effort must be between 1 and 10.');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

// calculateIceScore applies the ICE formula using values already validated by callers.
export function calculateIceScore(values: IceValues) {
  if (!isIceValueInRange(values.effort)) {
    throw new Error('Effort must be between 1 and 10 to calculate ICE.');
  }

  return (values.impact * values.confidence) / values.effort;
}

// formatIceScore keeps score display consistent without changing the stored numeric value.
export function formatIceScore(
  score: number,
  decimals = ICE_SCORE_DECIMALS,
) {
  return score.toFixed(decimals);
}

// buildTaskIceScore validates the values and returns the derived ICE score.
export function buildTaskIceScore(values: IceValues) {
  const validation = validateIceValues(values);

  if (!validation.isValid) {
    throw new Error(validation.errors.join(' '));
  }

  return calculateIceScore(values);
}
