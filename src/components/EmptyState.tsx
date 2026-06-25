import { Paper, Stack, Typography } from '@mui/material';
import { CreateTaskButton } from './CreateTaskButton';

type EmptyStateProps = {
  onCreateTask?: () => void;
};

// EmptyState explains that there are no session tasks yet and keeps creation accessible.
export function EmptyState({ onCreateTask }: EmptyStateProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        border: 1,
        borderColor: 'divider',
        p: { xs: 3, sm: 5 },
        textAlign: 'center',
      }}
    >
      <Stack alignItems="center" spacing={2}>
        <Typography component="h2" variant="h2">
          Aun no hay tareas
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 520 }}>
          Crea la primera tarea para empezar a calcular su prioridad ICE.
        </Typography>
        <CreateTaskButton onClick={onCreateTask} />
      </Stack>
    </Paper>
  );
}
