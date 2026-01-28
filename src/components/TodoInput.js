import React from 'react';
import './TodoInput.css';

function TodoInput({ inputValue, onInputChange, onAddTodo, onKeyPress }) {
  return (
    <div className="todo-input-container">
      <input
        type="text"
        placeholder="Add a new todo..."
        value={inputValue}
        onChange={onInputChange}
        onKeyPress={onKeyPress}
        className="todo-input"
      />
      <button onClick={onAddTodo} className="add-btn">
        Add
      </button>
    </div>
  );
}

export default TodoInput;
