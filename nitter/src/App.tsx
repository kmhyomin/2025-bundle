
// http://localhost:5173/

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/layout";
import Home from "./routes/home";
import Profile from "./routes/porfile";
import Login from "./routes/login";
import CreateAccount from "./routes/create-account";
import styled, { createGlobalStyle } from "styled-components";
import reset from "styled-reset";
import { useEffect, useState } from "react";
import LodingScreen from "./components/loding-screen";
import { auth } from "./firebase";
import ProtactedRoute from "./components/protected-route";
import Resetpass from "./components/resetPassword";

const reoter= createBrowserRouter([
  {
    path:"/",
    element: <ProtactedRoute>
      <Layout />
    </ProtactedRoute>,
    children:[
      {
        path:"/",
        element: <Home />,
      },
      {
        path:"/profile",
        element: <Profile />,
      },
    ],
  },
  {
    path:"/login",
    element: <Login />
  },
  {
    path:"/create-account",
    element : <CreateAccount />
  },
  {
    path: "/password-reset",
    element: <Resetpass />
  }
])

const GlobalStyle = createGlobalStyle`
  ${reset};
  * {
    box-sizing: border-box;
  }
  body {
    background-color: black;
    color: white;
    font-family: 'system-ui', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  }
  ::-webkit-scrollbar {
    display:none;
  }
`;

const Wrapper = styled.div`
  width: 100vh;
  display: flex;
  justify-content: center;

`;

function App() {
  const [isLoading, setLoding] = useState(true);
  const init = async() =>{
    // firebase가 로딩 될 때까지 로딩화면을 띄움
    await auth.authStateReady();
    setLoding(false)
  };
  useEffect(() => {
    init();
  },[]);
  return <Wrapper>
  <GlobalStyle />
  {isLoading ? <LodingScreen /> : <RouterProvider router={reoter} />}
  </Wrapper>;
}

export default App;
