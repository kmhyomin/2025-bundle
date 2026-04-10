import { sendPasswordResetEmail } from "firebase/auth";
import { useState } from "react";
import { Form, Input, Title, Switcher } from "../components/auth-component";
import { auth } from "../firebase";
import { useNavigate, Link, useLocation } from "react-router-dom";
import styled from "styled-components";


const Div = styled.div`
  width: 100vh;
  text-align: center;
  margin-top: 50px;
`;
const Span = styled.span`
  display: block;
  padding-top: 15px;
`;
export default function Resetpass(){
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [notRegistered, setNotRegistered] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const hideReturn = location.pathname === "/login" || location.pathname === "/create-account";
  
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setNotRegistered(false);

    if (email === "") return;

    try {
      await sendPasswordResetEmail(auth, email);
      console.log("이메일 전송 완");
      navigate("/");
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("알 수 없는 에러 발생");
      }
    }
  };

  return (
    <>
    {hideReturn ? null : (
      <Div>
        <Title>Reset password</Title>
        <Span>If you didn't receive the email, please check your spam folder or double-check your email address.</Span>
        <Form onSubmit={onSubmit}>
          <Input
            onChange={onChange}
            name="email"
            value={email}
            placeholder="가입한 이메일 주소"
            type="email"
            required
          />
          <Input type="submit" value={"Receive Email"} />
        </Form>
        <Switcher>
          
          Don't you have an account? <Link to="/create-account">Creating Account →</Link>
        </Switcher>
        
      </Div>
    )
  }
  </>
  );
}

