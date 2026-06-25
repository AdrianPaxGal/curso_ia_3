import { Stack, TextField } from '@mui/material';
import { ICE_SCORE_LIMITS } from '../constants/ice';
import type { IceValues } from '../types/ice';

type IceManualInputsProps = {
  values: IceValues;
  showErrors: boolean;
  onChange: (field: keyof IceValues, value: number) => void;
};

const ICE_FIELDS: Array<{
  helperText: string;
  label: string;
  name: keyof IceValues;
}> = [
  {
    helperText: 'Valor esperado entre 1 y 10.',
    label: 'Impacto',
    name: 'impact',
  },
  {
    helperText: 'Valor esperado entre 1 y 10.',
    label: 'Confianza',
    name: 'confidence',
  },
  {
    helperText: 'Valor esperado entre 1 y 10.',
    label: 'Esfuerzo',
    name: 'effort',
  },
];

// IceManualInputs captures the three editable values used to calculate ICE.
export function IceManualInputs({
  values,
  showErrors,
  onChange,
}: IceManualInputsProps) {
  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
      {ICE_FIELDS.map((field) => {
        const value = values[field.name];
        const hasError =
          showErrors &&
          (value < ICE_SCORE_LIMITS.min || value > ICE_SCORE_LIMITS.max);

        return (
          <TextField
            error={hasError}
            fullWidth
            helperText={hasError ? field.helperText : ' '}
            inputProps={{
              max: ICE_SCORE_LIMITS.max,
              min: ICE_SCORE_LIMITS.min,
            }}
            key={field.name}
            label={field.label}
            onChange={(event) => {
              onChange(field.name, Number(event.target.value));
            }}
            required
            type="number"
            value={value}
          />
        );
      })}
    </Stack>
  );
}
