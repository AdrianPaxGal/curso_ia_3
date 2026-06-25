import { Stack, Typography } from '@mui/material';
import type { Task } from '../types/task';
import { EmptyState } from './EmptyState';
import { TaskList } from './TaskList';

type TaskListSectionProps = {
  tasks: Task[];
  onCreateTask?: () => void;
  onDeleteTask: (taskId: string) => void;
  onToggleCompleted: (taskId: string) => void;
};

// TaskListSection chooses between the empty state and the prioritized task list.
export function TaskListSection({
  tasks,
  onCreateTask,
  onDeleteTask,
  onToggleCompleted,
}: TaskListSectionProps) {
  if (tasks.length === 0) {
    return <EmptyState onCreateTask={onCreateTask} />;
  }

  return (
    <Stack spacing={2}>
      <Typography component="h2" variant="h2">
        Listado priorizado
      </Typography>
      <TaskList
        onDeleteTask={onDeleteTask}
        onToggleCompleted={onToggleCompleted}
        tasks={tasks}
      />
    </Stack>
  );
}
