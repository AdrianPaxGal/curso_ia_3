import { Button } from '@mui/material';

type EstimateIceButtonProps = {
  isLoading: boolean;
  onClick: () => void;
};

// EstimateIceButton starts the asynchronous ICE suggestion request.
export function EstimateIceButton({
  isLoading,
  onClick,
}: EstimateIceButtonProps) {
  return (
    <Button
      disabled={isLoading}
      onClick={onClick}
      type="button"
      variant="outlined"
    >
      {isLoading ? 'Estimando...' : 'Estimar ICE con IA'}
    </Button>
  );
}
