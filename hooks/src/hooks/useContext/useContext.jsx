import { createContext, useState } from "react";
import ChildContext from "./childContext";

const ParentContext = createContext();

const UseContext = () => {
  const [parentState, setParentState] = useState("Parent");

  return(
    <ParentContext.Provider value={{parentState, setParentState}}>
    <section>
      <h1>Use Context</h1>
      <p>State in Parent: <b>{parentState}</b></p>

      <ChildContext />
    </section>
    </ParentContext.Provider>
  );
}

export default UseContext;
export {ParentContext}