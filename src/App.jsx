import { useState } from "react";

function App() {
  const luckList = ["大吉","吉","大凶"];
  const [message,setMessage] = useState("ここに結果が表示されます");

  const checkLuck = () => {
    const luck = Math.floor(Math.random()*luckList.length);
    setMessage(luckList[luck]);
  };

  return (
    <>
      <h1>こんにちは</h1>
      <p>{message}</p>
      <button onClick={checkLuck}>おみくじを引く</button>
    </>
  )
}

export default App
