import { useRef, useState } from "react";

const UseRef = () => {
  const [value, setValue] = useState("");
  const inputRef = useRef();

  const updateRef = () => {
    setValue(inputRef.current.value);
  }

  const focus = () => {
    inputRef.current.focus();
  }

  return(
    <section>
      <h1>UseRef</h1>

      <input ref={inputRef} onChange={updateRef}/>

      <p>{value == "" ? <i>---no value---</i> : value}</p>
      <button onClick={focus}>Focus On Input</button>
    </section>
  );
}

export default UseRef;