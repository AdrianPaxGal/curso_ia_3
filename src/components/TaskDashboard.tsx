import { Box, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import type { Task } from '../types/task';
import { buildTaskIceScore } from '../utils/ice';
import { CreateTaskButton } from './CreateTaskButton';
import { TaskListSection } from './TaskListSection';

const INITIAL_TASKS: Task[] = [
  {
    id: 'task-onboarding',
    title: 'Revisar onboarding de cliente',
    description: 'Detectar fricciones principales antes de la siguiente demo.',
    impact: 9,
    confidence: 8,
    effort: 3,
    iceScore: buildTaskIceScore({ impact: 9, confidence: 8, effort: 3 }),
    completed: false,
    createdAt: '2026-06-25T09:00:00.000Z',
  },
  {
    id: 'task-copy',
    title: 'Actualizar copy de pagina inicial',
    description: 'Ajustar el mensaje principal para explicar mejor el valor.',
    impact: 6,
    confidence: 8,
    effort: 4,
    iceScore: buildTaskIceScore({ impact: 6, confidence: 8, effort: 4 }),
    completed: true,
    createdAt: '2026-06-25T10:00:00.000Z',
  },
  {
    id: 'task-research',
    title: 'Investigar nueva libreria de graficos',
    description: 'Comparar opciones antes de decidir si entra en el MVP.',
    impact: 4,
    confidence: 5,
    effort: 6,
    iceScore: buildTaskIceScore({ impact: 4, confidence: 5, effort: 6 }),
    completed: false,
    createdAt: '2026-06-25T11:00:00.000Z',
  },
];

// TaskDashboard coordinates session task state and the main workspace.
export function TaskDashboard() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  // handleToggleCompleted switches a task between pending and completed.
  const handleToggleCompleted = (taskId: string) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  // handleDeleteTask removes one task from the current session list.
  const handleDeleteTask = (taskId: string) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    );
  };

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

      <TaskListSection
        onDeleteTask={handleDeleteTask}
        onToggleCompleted={handleToggleCompleted}
        tasks={tasks}
      />
    </Stack>
  );
}
