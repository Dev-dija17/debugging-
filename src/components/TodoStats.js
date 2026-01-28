import React from 'react';
import './TodoStats.css';

function TodoStats({ total, completed, remaining }) {
  return (
    <div className="todo-stats">
      <span className="stat">
        Total: <strong>{total}</strong>
      </span>
      <span className="stat">
        Completed: <strong>{completed}</strong>
      </span>
      <span className="stat">
        Remaining: <strong>{remaining}</strong>
      </span>
    </div>
  );
}

export default TodoStats;
