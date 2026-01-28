import React from 'react';
import './App.css';
import TodoList from './components/TodoList';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 Todo App</h1>
      </header>

      <main className="app-main">
        <TodoList />
      </main>
    </div>
  );
}

export default App;
