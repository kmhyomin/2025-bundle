import { GithubAuthProvider, signInWithPopup } from "firebase/auth";
import styled from "styled-components"
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

const Button = styled.span`
  width: 100%;
  color: black;
  background-color: white;
  font-weight: 500;
  padding: 10px 20px;
  border-radius: 50px;
  border: 0;
  display: flex;
  margin-top: 15px;
  gap: 5px;
  align-items: center;
  justify-content: center;
`;
const Logo = styled.img`
height: 25px;
`;


export default function GithubButton(){
  const navigate = useNavigate()
  const onClick = async() =>{
    try {
      const provieder = new GithubAuthProvider();
      await signInWithPopup(auth, provieder);
      navigate("/");
    } catch (error) {
      console.error(error);
      // 어떤 에러를 받을 수 있는지 확인함
    }
  };
  return <Button onClick={onClick}>
    <Logo src="/github-mark.svg" />
    Continue with Github
  </Button>
}