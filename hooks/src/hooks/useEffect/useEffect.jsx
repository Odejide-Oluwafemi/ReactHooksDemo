import { useEffect, useState } from "react";

const UseEffect = () => {
  const [apiData, setApiData] = useState([]);

  useEffect( () => async() => {
    await fetch('https://jsonplaceholder.typicode.com/todos/')
      .then(response => response.json())
      .then(json => setApiData(Array.from(json).slice(0, 9)))
  }, []);

  return (
    <section>
      <h1 onClick={() => setApiData(data => [...data, {"title": "Hahaha", "completed": true}])
            }>Use Effect Hook (Live API Data)</h1>

      <ul>
        {apiData.length <= 0 ? <p>Fetching Data...</p> :
          apiData.map((data) => <li key={data["id"]}>
            <span>{data["title"]}</span>
            <input type="checkbox" checked={data["completed"]} readOnly />
          </li>)
        }
      </ul>
    </section>
  );
}

export default UseEffect;