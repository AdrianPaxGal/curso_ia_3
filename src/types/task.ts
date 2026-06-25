import type { IceValues } from './ice';

export type Task = IceValues & {
  id: string;
  title: string;
  description?: string;
  iceScore: number;
  completed: boolean;
  createdAt: string;
};

export type TaskInput = IceValues & {
  title: string;
  description?: string;
};
