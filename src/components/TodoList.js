import React, { useState } from 'react';
import './TodoList.css';
import TodoInput from './TodoInput';
import TodoStats from './TodoStats';
import TodoItem from './TodoItem';

function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Master Components', completed: false },
    { id: 3, text: 'Build Projects', completed: true },
  ]);

  const [inputValue, setInputValue] = useState('');
  const [nextId, setNextId] = useState(4);

  const addTodo = () => {
    if (inputValue.trim() === '') return;

    const newTodo = {
      id: nextId,
      text: inputValue,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInputValue('');
    setNextId(nextId + 1);
  };

  const toggleTodo = (id) => {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    setTodos(updatedTodos);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <div className="todo-container">
      <h2>✓ My Todo List</h2>

      <TodoStats 
        total={todos.length}
        completed={completedCount}
        remaining={todos.length - completedCount}
      />

      <TodoInput 
        inputValue={inputValue}
        onInputChange={(e) => setInputValue(e.target.value)}
        onAddTodo={addTodo}
        onKeyPress={handleKeyPress}
      />

      <div className="todos-list">
        {todos.length === 0 ? (
          <p className="no-todos">No todos yet. Add one above!</p>
        ) : (
          todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default TodoList;
