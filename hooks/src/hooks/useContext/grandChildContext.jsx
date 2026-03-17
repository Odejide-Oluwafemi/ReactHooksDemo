import { useContext, useState } from "react";
import { ParentContext } from "./useContext.jsx"

const GrandChildContext = () => {
  const {parentState, setParentState} = useContext(ParentContext);
  const [grandChildState, setGrandChildState] = useState(parentState);

  return(
    <section>
      <h1>GrandChild Context</h1>

      <p>State in Parent: <b>{parentState}</b></p>
      <p>State in GrandChild: <b>{grandChildState}</b></p>

      <input onChange={(e) => setGrandChildState(e.currentTarget.value)}/>

      <button onClick={() => setParentState(grandChildState)}>Set Parent State</button>
    </section>
  );
}

export default GrandChildContext;