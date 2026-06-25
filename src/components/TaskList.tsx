import { Stack } from '@mui/material';
import { useMemo } from 'react';
import type { Task } from '../types/task';
import { TaskItem } from './TaskItem';

type TaskListProps = {
  tasks: Task[];
  onDeleteTask: (taskId: string) => void;
  onToggleCompleted: (taskId: string) => void;
};

// TaskList renders session tasks sorted from highest to lowest ICE score.
export function TaskList({
  tasks,
  onDeleteTask,
  onToggleCompleted,
}: TaskListProps) {
  const sortedTasks = useMemo(
    () => [...tasks].sort((first, second) => second.iceScore - first.iceScore),
    [tasks],
  );

  return (
    <Stack component="ul" spacing={2} sx={{ m: 0, p: 0 }}>
      {sortedTasks.map((task) => (
        <TaskItem
          key={task.id}
          onDeleteTask={onDeleteTask}
          onToggleCompleted={onToggleCompleted}
          task={task}
        />
      ))}
    </Stack>
  );
}
