import { Box, Paper, Stack, Typography } from '@mui/material';
import { CreateTaskButton } from './CreateTaskButton';

// TaskDashboard shows the initial task workspace and empty state.
export function TaskDashboard() {
  return (
    <Stack spacing={4}>
      <Box
        sx={{
          alignItems: { xs: 'flex-start', sm: 'center' },
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 2,
          justifyContent: 'space-between',
        }}
      >
        <Box>
          <Typography component="h1" variant="h1">
            Tareas priorizadas
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            Ordena tu trabajo con Impacto, Confianza y Esfuerzo.
          </Typography>
        </Box>
        <CreateTaskButton />
      </Box>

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
          <CreateTaskButton />
        </Stack>
      </Paper>
    </Stack>
  );
}
