import React from "react";
import { HashRouter , Route } from "react-router-dom";
import About from "";

function App(){
  return(
    <HashRouter>
      <Route path="/about" Component={About} />
    </HashRouter>
  );
}

export default App;