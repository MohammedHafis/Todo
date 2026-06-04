import type { Todo } from "../types/Todo.ts";
import TodoItem from "./TodoItem";

interface TodoListProps {
  todos: Todo[];
  deleteTodo: (id: number) => void;
  toggleTodo: (id: number) => void;
}

function TodoList({
  todos,
  deleteTodo,
  toggleTodo,
}: TodoListProps) {

  return (
    <ul className="listItems">

      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
        />
      ))}

    </ul>
  );
}

export default TodoList;