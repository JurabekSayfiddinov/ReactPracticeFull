import { useQuery } from "@tanstack/react-query";
import { api } from "../api/axios";
import type { Todo } from "../types/todo";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import type { Todo, TodoInput } from "../types/todo";
const getTodos = async (): Promise<Todo[]> => {
  const { data } = await api.get<Todo[]>("/todos");

  return data;
};