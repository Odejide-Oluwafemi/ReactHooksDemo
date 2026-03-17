import "./app.css";
import UseContext from "./hooks/useContext/useContext";
import UseEffect from "./hooks/useEffect/useEffect";
import UseReducer from "./hooks/useReducer/useReducer";
import UseState from "./hooks/useState/useState";

const App = () => {
  return (
    <div className="app">
      <UseReducer/>
      
      <UseContext/>
      
      <UseEffect/>

      <UseState/>
    </div>
  );
}

export default App;