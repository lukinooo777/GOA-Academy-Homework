import "./App.css";
import { useState } from "react";

function App() {

  // დავალება 2
  const imgObj = {
    img1: "https://picsum.photos/id/10/300/200",
    img2: "https://picsum.photos/id/20/300/200",
    img3: "https://picsum.photos/id/30/300/200"
  };

  // დავალება 3
  const [pi, setPi] = useState("π");

  // დავალება 4
  const cardData = {
    imgSrc: "https://picsum.photos/id/40/300/200",
    title: "Nature",
    description: "Beautiful nature and green forest."
  };

  return (
    <div>

      {/* დავალება 2 */}
      <h2>Images</h2>

      <img className="photo" src={imgObj.img1} alt="Image 1" />
      <img className="photo" src={imgObj.img2} alt="Image 2" />
      <img className="photo" src={imgObj.img3} alt="Image 3" />

      {/* დავალება 3 */}
      <h1
        onMouseEnter={() => setPi("3.141592653")}
        onMouseLeave={() => setPi("π")}
      >
        {pi}
      </h1>

      {/* დავალება 4 */}
      <div className="card">
        <img src={cardData.imgSrc} alt={cardData.title} />

        <h2>{cardData.title}</h2>

        <p>{cardData.description}</p>
      </div>

    </div>
  );
}

export default App;