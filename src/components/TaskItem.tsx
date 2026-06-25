import {
  Box,
  Button,
  Checkbox,
  Chip,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import type { Task } from '../types/task';
import { IceScore } from './IceScore';

type TaskItemProps = {
  task: Task;
  onDeleteTask: (taskId: string) => void;
  onToggleCompleted: (taskId: string) => void;
};

// TaskItem renders one task with its priority, state and direct actions.
export function TaskItem({
  task,
  onDeleteTask,
  onToggleCompleted,
}: TaskItemProps) {
  const stateLabel = task.completed ? 'Completada' : 'Pendiente';

  // handleToggleCompleted requests the parent state update for this task.
  const handleToggleCompleted = () => {
    onToggleCompleted(task.id);
  };

  // handleDeleteTask requests removal of this task from the session list.
  const handleDeleteTask = () => {
    onDeleteTask(task.id);
  };

  return (
    <Paper
      component="li"
      elevation={0}
      sx={{
        border: 1,
        borderColor: 'divider',
        listStyle: 'none',
        opacity: task.completed ? 0.68 : 1,
        p: 2,
      }}
    >
      <Stack
        alignItems={{ xs: 'stretch', md: 'center' }}
        direction={{ xs: 'column', md: 'row' }}
        spacing={2}
      >
        <Checkbox
          checked={task.completed}
          inputProps={{ 'aria-label': `Marcar ${task.title}` }}
          onChange={handleToggleCompleted}
          sx={{ alignSelf: { xs: 'flex-start', md: 'center' } }}
        />

        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Stack
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1}
          >
            <Typography
              component="h3"
              sx={{
                fontWeight: 700,
                textDecoration: task.completed ? 'line-through' : 'none',
                wordBreak: 'break-word',
              }}
              variant="body1"
            >
              {task.title}
            </Typography>
            <Chip
              color={task.completed ? 'success' : 'default'}
              label={stateLabel}
              size="small"
            />
          </Stack>

          {task.description ? (
            <Typography
              color="text.secondary"
              sx={{ mt: 0.75, wordBreak: 'break-word' }}
              variant="body2"
            >
              {task.description}
            </Typography>
          ) : null}

          <Typography color="text.secondary" sx={{ mt: 1 }} variant="body2">
            Impacto {task.impact} / Confianza {task.confidence} / Esfuerzo{' '}
            {task.effort}
          </Typography>
        </Box>

        <Stack
          alignItems={{ xs: 'flex-start', md: 'flex-end' }}
          direction={{ xs: 'row', md: 'column' }}
          spacing={1}
        >
          <IceScore score={task.iceScore} />
          <Button color="error" onClick={handleDeleteTask} variant="text">
            Eliminar
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
}
