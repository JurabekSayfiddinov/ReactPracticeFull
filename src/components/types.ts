export interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

export type TodoInput = {
  title: string;
  completed: boolean;
};