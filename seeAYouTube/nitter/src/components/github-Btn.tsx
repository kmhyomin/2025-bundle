import { GithubAuthProvider, signInWithPopup } from "firebase/auth";
import styled from "styled-components";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

const Button = styled.span`
  color: black;
  background-color: white;
  width: 100%;
  font-weight: 500;
  padding: 10px 20px;
  margin-top: 50px;
  border-radius: 50px;
  display: flex;
  gap: 5px;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`;
const Logo = styled.img`
  height: 20px;
`;

export default function GithubBtn() {
  const navigate = useNavigate();
  const onClick = async () => {
    try {
      const provieder = new GithubAuthProvider();
      await signInWithPopup(auth, provieder);
      navigate("/");
    } catch (e) {
      console.log(e);
    } finally {
    }
  };
  return (
    <Button onClick={onClick}>
      <Logo src="/github-logo.svg" />
      continue with Github
    </Button>
  );
}
