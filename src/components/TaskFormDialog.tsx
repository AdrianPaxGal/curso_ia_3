import { Dialog, DialogContent, DialogTitle } from '@mui/material';
import { useState } from 'react';
import type { TaskInput } from '../types/task';
import { TaskForm } from './TaskForm';
import { TaskSummaryDialog } from './TaskSummaryDialog';

type TaskFormDialogProps = {
  open: boolean;
  onClose: () => void;
  onCreateTask: (taskInput: TaskInput) => void;
};

// TaskFormDialog coordinates manual task entry and the final review step.
export function TaskFormDialog({
  open,
  onClose,
  onCreateTask,
}: TaskFormDialogProps) {
  const [reviewTask, setReviewTask] = useState<TaskInput | null>(null);

  // handleClose resets the pending review state when the creation flow exits.
  const handleClose = () => {
    setReviewTask(null);
    onClose();
  };

  // handleConfirmTask saves the reviewed task and closes the creation flow.
  const handleConfirmTask = () => {
    if (!reviewTask) {
      return;
    }

    onCreateTask(reviewTask);
    handleClose();
  };

  return (
    <>
      <Dialog fullWidth maxWidth="sm" onClose={handleClose} open={open}>
        <DialogTitle>Nueva tarea</DialogTitle>
        <DialogContent>
          <TaskForm onCancel={handleClose} onReviewTask={setReviewTask} />
        </DialogContent>
      </Dialog>

      <TaskSummaryDialog
        onBack={() => {
          setReviewTask(null);
        }}
        onConfirm={handleConfirmTask}
        open={Boolean(reviewTask)}
        taskInput={reviewTask}
      />
    </>
  );
}
