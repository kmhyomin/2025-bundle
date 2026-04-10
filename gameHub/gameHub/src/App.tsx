import { BrowserRouter, Route, Routes } from "react-router-dom";
import RockPaperScissors from "./Routes/rockPaperScissors";
import Home from "./Routes/Home";
import UpAndDown from "./Routes/upAndDown";
import ClickFaster from "./Routes/clickFaster";
import Chess from "./Routes/chess";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route
          path="/rockPaperScissors"
          element={<RockPaperScissors />}
        ></Route>
        <Route path="/UpandDown" element={<UpAndDown />}></Route>
        <Route path="/clickFaster" element={<ClickFaster />}></Route>
        <Route path="/chess" element={<Chess />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
