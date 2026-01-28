import React, { useState } from 'react';
import './Counter.css';

function Counter({ initialValue = 0 }) {
  const [count, setCount] = useState(initialValue);
  const [step, setStep] = useState(1);

  const increment = () => {
    setCount(count + step);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(initialValue);
  };

  const handleStepChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > 0) {
      setStep(value);
    }
  };

  return (
    <div className="counter">
      <h2>🔢 Counter</h2>
      <div className="counter-display">
        <div className="count-value">{count}</div>
        <p className="count-label">Current Count</p>
      </div>

      <div className="counter-controls">
        <button className="btn btn-danger" onClick={decrement}>
          − Decrease
        </button>
        <button className="btn btn-primary" onClick={reset}>
          Reset
        </button>
        <button className="btn btn-success" onClick={increment}>
          + Increase
        </button>
      </div>

      <div className="step-control">
        <label htmlFor="step-input">Step Size:</label>
        <input
          id="step-input"
          type="number"
          value={step}
          onChange={handleStepChange}
          className="step-input"
          min="1"
        />
        <span className="step-value">{step}</span>
      </div>
    </div>
  );
}

export default Counter;
