import type { Todo } from "../types/Todo.ts";

interface TodoItemProps {
  todo: Todo;
  deleteTodo: (id: number) => void;
  toggleTodo: (id: number) => void;
}

function TodoItem({
  todo,
  deleteTodo,
  toggleTodo,
}: TodoItemProps) {

  return (
    <li className="item">

      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() =>
          toggleTodo(todo.id)
        }
      />

      <label
        style={{
          textDecoration:
            todo.completed
              ? "line-through"
              : "none",
        }}
      >
        {todo.text}
      </label>

      <button
        className="button"
        onClick={() =>
          deleteTodo(todo.id)
        }
      >
        X
      </button>

    </li>
  );
}

export default TodoItem;