import { Button } from '@mui/material';

type CreateTaskButtonProps = {
  onClick?: () => void;
};

// CreateTaskButton exposes the main action that will open task creation later.
export function CreateTaskButton({ onClick }: CreateTaskButtonProps) {
  return (
    <Button onClick={onClick} size="large" variant="contained">
      Crear tarea
    </Button>
  );
}
