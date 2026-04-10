import { auth } from "../firebase";
import { Form, Link } from "react-router-dom";
import { Error, Switcher } from "./auth-components";
import { sendPasswordResetEmail } from "firebase/auth";
import React, { useState } from "react";
import styled from "styled-components";
import { FirebaseError } from "firebase/app";

const Wrapper = styled.div`
  margin: 0 auto;
  text-align: center;
  padding: 50px;
`;
const Title = styled.h1`
  font-size: 36px;
  font-weight: 600;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
`;

const P = styled.p`
  margin: 10px 0px;
`;
const Input = styled.input`
  margin: 10px 0px;
  padding: 10px 20px;
  border-radius: 50px;
  border: none;
  width: 100%;
  font-size: 16px;

  &[type="submit"] {
    cursor: pointer;
    &:hover {
      opacity: 0.8;
    }
  }
`;
export default function ResetPass() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isDone, setIsDone] = useState(false);
  const [message, setMessage] = useState("");

  const onChange = (valueOfEmail: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(valueOfEmail.target.value);
  };
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    if (email === "") return;
    setIsDone(true);
    setMessage("sended! check your Email!");
    try {
      await sendPasswordResetEmail(auth, email);
      setTimeout(() => {
        setIsDone(false);
        setMessage("");
      }, 5000);
    } catch (e) {
      if (e instanceof FirebaseError) {
        if (e.code === "auth/invalid-email") setError("Invalid email address.");
        else if (e.code === "auth/user-not-found")
          setError("No user found with this email.");
        else if (e.code === "auth/too-many-requests")
          setError("Too many requests. Try again later.");
        else setError(e.message);
      }
    }

    console.log("지금 받은 이메일 : ", email);
  };

  return (
    <Wrapper>
      <Title>Forgot your password?</Title>
      <P>Type your email and we’ll send you mail to reset it.</P>
      <Form onSubmit={onSubmit}>
        <Input
          name="email"
          placeholder="write email"
          required
          onChange={onChange}
        ></Input>
        <Input type="submit" value="done" disabled={isDone}></Input>
      </Form>
      {error !== "" ? <Error>{error}</Error> : null} <br />
      {message && <p>{message}</p>} <br />
      <Switcher>
        Got your password back?
        <Link to="/login"> Go ahead and log in! &rarr;</Link>
      </Switcher>
    </Wrapper>
  );
}
