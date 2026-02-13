import './Counter.css';
import { useState } from 'react';
import CounterButton from './CounterButton';

export default function Counter() {
  const [count, setCount] = useState(0);
  function incrementCounterParentFunction(by) {
    setCount(count + by);
  }
  function decreamentCounterParentFunction(by) {
    setCount(count - by);
  }
  function resetCounter(){
    setCount(0);
  }
  return (
    <>
      <span className="totalCount">{count}</span>
      <CounterButton
        by={1}
        increamentMethod={incrementCounterParentFunction}
        decrementMethod={decreamentCounterParentFunction}
      />
      <CounterButton
        by={2}
        increamentMethod={incrementCounterParentFunction}
        decrementMethod={decreamentCounterParentFunction}
      />
      <CounterButton
        by={5}
        increamentMethod={incrementCounterParentFunction}
        decrementMethod={decreamentCounterParentFunction}
      />

      <button className="resetButton" onClick={resetCounter}>
        Reset
      </button>
    </>
  );
}



    