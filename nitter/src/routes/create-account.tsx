import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useState } from "react";
import { auth } from "../firebase";
import { Link, useNavigate } from "react-router-dom";
import { FirebaseError } from "firebase/app";
import { Form, Error, Input, Switcher, Title, Wrapper,} from "../components/auth-component";
import GithubButton from "../components/github-btn";
import Resetpass from "../components/resetPassword";



export default function CreateAccount(){
  const navigate = useNavigate();
  const [isLoading,setLoding] = useState(false);
  const [name, setName] = useState("");
  const [error,setError] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const onChange = (e : React.ChangeEvent<HTMLInputElement>) => {
    const {target : {name,value}} = e;
    if(name === "name"){
      setName(value);
    }else if(name === "email"){
      setEmail(value);
    }else if(name === "password"){
      setPassword(value);
    }
  };
  // State에 값을 넣음

    const onSubmit = async(e : React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    if(isLoading || name === "" || email === "" || password === "") return;
    try {
      setLoding(true);
      // credentials = 자격 증명
      const credentials = await createUserWithEmailAndPassword(auth,email,password);
      await updateProfile(credentials.user, {
        displayName: name,
        //displayName = 표시될 이름
      })
      navigate("/");
    } catch(e){
      if(e instanceof FirebaseError){
        setError(e.message)
      }
    }finally{
      setLoding(false);
    }    
  };
  return (
    <Wrapper>
    <Title>Join 𝕏</Title>
    <Form onSubmit={onSubmit}>
      <Input onChange={onChange} name="name" placeholder="Name" type="text" required/>
      <Input onChange={onChange} name="email" value={email} placeholder="email" type="emil" required/>
      <Input onChange={onChange} name="password" value={password} placeholder="password" type="password" required/>

      <Input type="submit" value={isLoading ? "Loging....": "Creat account"}/>
    </Form>
    {error !== "" ? <Error>{error}</Error> : null}
    <Switcher>
      forget your password? <Link to ="/password-reset"> Change password to email
    &rarr;</Link> <br />
          already have an account? <Link to ="/login"> Log in &rarr;</Link>
    </Switcher>
    <Resetpass />
    <GithubButton />
  </Wrapper>
  );
}