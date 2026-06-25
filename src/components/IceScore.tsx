import { Chip } from '@mui/material';
import { formatIceScore } from '../utils/ice';

type IceScoreProps = {
  score: number;
};

// IceScore presents the derived ICE priority as a compact visual value.
export function IceScore({ score }: IceScoreProps) {
  return (
    <Chip
      color="primary"
      label={`ICE ${formatIceScore(score, 1)}`}
      variant="outlined"
    />
  );
}
