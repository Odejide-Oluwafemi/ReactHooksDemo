import { useReducer } from "react";

const reducer = (state, action) => {
  switch(action.type) {
    case "add":
      return {result: state.result + 1};
    
    case "sub":
      return {result: state.result - 1};
    
    case "mul":
      return {result: state.result * 2};
    
    case "div":
      return {result: state.result / 2};
    
    default:
      return state;
  }
}

const UseReducer = () => {
  const [state, dispatch] = useReducer(reducer, {result: 0});

  return (
    <section>
      <h1>Use Reducer</h1>

      <div className="use-reducer-container">
        <p>Result: {state.result}</p>
        <span>
          <button onClick={() => dispatch({type: "sub"})}>-1</button>
          <button className="secondary" onClick={() => dispatch({type: "add"})}>+1</button>
          <button onClick={() => dispatch({type: "mul"})}>x2</button>
          <button className="secondary" onClick={() => dispatch({type: "div"})}>/2</button>
        </span>
      </div>
    </section>
  );
}

export default UseReducer;