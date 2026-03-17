import { useState } from "react";

const UseState = () => {
  const MIN_CCOUNT = 0;
  const MAX_CCOUNT = 10;

  const [count, setCount] = useState(0);

  function increase() {
    if (count >= MAX_CCOUNT) return;

    setCount(prev => prev + 1);
  }

  function decrease() {
    if (count <= MIN_CCOUNT) return;

    setCount(prev => prev - 1);
  }

  return(
    <section>
      <h1>Use State Hook</h1>
      <p>Count: <b>{count}</b></p>
      <button onClick={decrease}>Decrease</button>
      <button className="secondary" onClick={increase}>Increase</button>
    </section>
  );
}

export default UseState;