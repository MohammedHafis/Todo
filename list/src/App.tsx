import "./css/App.css";
import { useState } from "react";
import type { Todo } from "./types/Todo.ts";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {

  const [todos, setTodos] = useState<Todo[]>([]);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
    };

    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (id: number) => {
    setTodos(
      todos.filter(todo => todo.id !== id)
    );
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  return (
    <main>

      <section className="newItemEntry">
        <TodoForm addTodo={addTodo} />
      </section>

      <section className="listContainer">

        <div className="listTitle">
          <h2>Todo List</h2>
        </div>

        <TodoList
          todos={todos}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
        />

      </section>

    </main>
  );
}

export default App;