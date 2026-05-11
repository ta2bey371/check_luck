import { useState } from "react";

function App() {
  const luckList = ["大吉","吉","大凶"];
  const luckImg = ["/omikuji_daikichi.png","/omikuji_kichi.png","/omikuji_daikyou.png"];

  const [message,setMessage] = useState("ここに結果が表示されます");
  const [img,setImg] = useState("/box.png");

  const checkLuckImg = () => {
    const luck = Math.floor(Math.random()*luckList.length);
    setMessage(luckList[luck]);
    setImg(luckImg[luck]);
  };

  return (
    <>
      <h1>おみくじアプリ</h1>
      <img src={img} alt={message}/>
      <button onClick={checkLuckImg}>おみくじを引く</button>
    </>
  )
}

export default App
