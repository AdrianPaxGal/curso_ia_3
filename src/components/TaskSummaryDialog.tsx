import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Stack,
  Typography,
} from '@mui/material';
import type { TaskInput } from '../types/task';
import { buildTaskIceScore } from '../utils/ice';
import { IceScore } from './IceScore';

type TaskSummaryDialogProps = {
  open: boolean;
  taskInput: TaskInput | null;
  onBack: () => void;
  onConfirm: () => void;
};

// TaskSummaryDialog lets the user review the task before it is saved.
export function TaskSummaryDialog({
  open,
  taskInput,
  onBack,
  onConfirm,
}: TaskSummaryDialogProps) {
  if (!taskInput) {
    return null;
  }

  const iceScore = buildTaskIceScore(taskInput);

  return (
    <Dialog fullWidth maxWidth="sm" onClose={onBack} open={open}>
      <DialogTitle>Revisar tarea</DialogTitle>
      <DialogContent>
        <Stack spacing={2}>
          <Stack spacing={0.5}>
            <Typography color="text.secondary" variant="body2">
              Titulo
            </Typography>
            <Typography sx={{ fontWeight: 700 }}>{taskInput.title}</Typography>
          </Stack>

          <Stack spacing={0.5}>
            <Typography color="text.secondary" variant="body2">
              Descripcion
            </Typography>
            <Typography>
              {taskInput.description || 'Sin descripcion adicional.'}
            </Typography>
          </Stack>

          <Divider />

          <Stack
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
          >
            <IceScore score={iceScore} />
            <Typography color="text.secondary" variant="body2">
              Impacto {taskInput.impact} / Confianza {taskInput.confidence} /
              Esfuerzo {taskInput.effort}
            </Typography>
          </Stack>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onBack}>Volver</Button>
        <Button onClick={onConfirm} variant="contained">
          Guardar tarea
        </Button>
      </DialogActions>
    </Dialog>
  );
}
