import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  let [allData, setAllData] = useState([]);

  useEffect(() => {
    async function allDatas() {
      let data = await axios.get("https://dummyjson.com/products");
      setAllData(data.data.products);
    }
    allDatas();
  }, []);

  return (
    <>
      {allData.map((item) => (
          
        <div className="amin">
          <>
            <li>{item.title}</li>
            <li>{item.price}</li>
            <li>{item.description}</li>
            <img src={item.thumbnail} alt="" className="ok" />
          </>
        </div>
      ))}
    </>
  );
}

export default App;
