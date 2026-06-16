import { useEffect, useState } from "react";
import Header from "./components/Header";

function App() {
  const [title, setTitle] = useState("");
   async function loadData() {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts/1"
      );

      const data = await response.json();

      setTitle(data.title);
    }
    useEffect(() => {
   
    loadData();
      }, []);


  

  return (
    <div>
      <Header title="🏃 Strava Dashboard" />

      <p>{title}</p>
    </div>
  );
}

export default App;