import { useState } from "react";

interface TodoFormProps {
  addTodo: (text: string) => void;
}

function TodoForm({ addTodo }: TodoFormProps) {

  const [text, setText] = useState("");

  const handleSubmit = (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    if (!text.trim()) return;

    addTodo(text);

    setText("");
  };

  return (
    <form
      className="newItemEntry__form"
      onSubmit={handleSubmit}
    >

      <input
        className="newItemEntry__input"
        value={text}
        onChange={(e) =>
          setText(e.target.value)
        }
        placeholder="Add Item"
      />

      <button
        className="button newItemEntry__button"
        type="submit"
      >
        +
      </button>

    </form>
  );
}

export default TodoForm;