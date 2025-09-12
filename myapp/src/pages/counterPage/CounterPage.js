import react from "react";
import { useDispatch, useSelector } from "react-redux";

function CounterPage() {
  const counter = useSelector(state => state.counter);
  const dispatch = useDispatch();

  const increment = () => {
    dispatch({ type: "ADD_ONE" });
  };

  const decrement = () => {
    dispatch({ type: "SUBSTRACT_ONE" });
  };

  return (
    <div>
      <h1>{counter}</h1>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  );
}

export default CounterPage;