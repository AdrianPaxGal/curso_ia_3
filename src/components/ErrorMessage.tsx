import { Alert } from '@mui/material';

type ErrorMessageProps = {
  message: string;
};

// ErrorMessage presents a recoverable validation problem near the action that caused it.
export function ErrorMessage({ message }: ErrorMessageProps) {
  return <Alert severity="error">{message}</Alert>;
}
