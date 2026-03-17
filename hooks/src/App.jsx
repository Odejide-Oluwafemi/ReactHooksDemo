import "./app.css";
import UseContext from "./hooks/useContext/useContext";
import UseEffect from "./hooks/useEffect/useEffect";
import UseImperativeHandle from "./hooks/useImperativeHandle/useImperativeHandle";
import UseReducer from "./hooks/useReducer/useReducer";
import UseRef from "./hooks/useRef/useRef";
import UseState from "./hooks/useState/useState";

const App = () => {
  return (
    <div className="app">
      <UseImperativeHandle/>
      
      <UseRef/>

      <UseReducer/>

      <UseContext/>
      
      <UseEffect/>

      <UseState/>
    </div>
  );
}

export default App;