import { useTodos } from "../hooks/useTodos";

export const TodoList = () => {
  const {
    data,
    isPending,
    isError,
  } = useTodos();

  if (isPending) return <p>Loading...</p>;

  if (isError) return <p>Error!</p>;

  return (
    <div>
      {data?.slice(0, 10).map((todo) => (
        <div key={todo.id}>
          {todo.title}
          {todo.completed ? " ✅" : " ⏳"}
        </div>
      ))}
    </div>
  );
};