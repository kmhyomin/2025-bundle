import { useState } from "react";
import { auth } from "../firebase";
import { Link, useNavigate } from "react-router-dom";
import { FirebaseError } from "firebase/app";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Error, Form, Input, Switcher, Title, Wrapper,} from "../components/auth-component";
import GithubButton from "../components/github-btn";
import Resetpass from "../components/resetPassword";




export default function CreateAccount(){
  const navigate = useNavigate();
  const [isLoading,setLoding] = useState(false);
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");
  
  const onChange = (e : React.ChangeEvent<HTMLInputElement>) => {
    const {
      target : {name,value}
    } = e;
    if(name === "email"){
      setEmail(value);
    }else if(name === "password"){
      setPassword(value);
    }
  };
  //데이터를 State에 넣음.

  const onSubmit = async(e : React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    if(isLoading || email === "" || password === "") return;
    // 로딩중, 이메일이나 비번이 공백 시 즉시 종료.
    try {
      setLoding(true);
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/");

      console.log("로그인 완료");      
    } catch(e){
      // 에러가 났을 경우 예외 처리
      if(e instanceof FirebaseError){
        setError(e.message)
      }
    }finally{
      setLoding(false);
    }
  };
  return (
    <Wrapper>
      <Title>Login into 𝕏</Title>
      <Form onSubmit={onSubmit}>
        <Input onChange={onChange} name="email" value={email} placeholder="email" type="emil" required/>
        <Input onChange={onChange} name="password" value={password} placeholder="password" type="password" required/>
        <Input type="submit" value={isLoading ? "Loging....": "Log In"}/>
      </Form>
      {error !== "" ? <Error>{error}</Error> : null}
      <Switcher>
        forget your password? <Link to ="/password-reset"> Change password to email
        &rarr;</Link> <br />
        Don't have an account? <Link to ="/create-account">Create account &rarr;</Link> 
      </Switcher>
      <Resetpass />
      <GithubButton />
    </Wrapper>
  );
}