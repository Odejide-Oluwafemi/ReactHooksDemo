import { useContext } from "react";
import GrandChildContext from "./grandChildContext";
import { ParentContext } from "./useContext";

const ChildContext = () => {
  const {parentState} = useContext(ParentContext);

  return(
    <section>
      <h1>Child Context</h1>
      <p>State in Parent: <b>{parentState}</b></p>

      <GrandChildContext/>
    </section>
  );
}

export default ChildContext;