import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../firebase";
import { Link, useNavigate } from "react-router-dom";
import { FirebaseError } from "firebase/app";
import {
  Error,
  Form,
  Input,
  Switcher,
  Title,
  Wrapper,
} from "../components/auth-components";
import GithubBtn from "../components/github-Btn";

export default function CreateAcount() {
  const [isLoading, setIsLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      target: { name, value },
    } = e;
    if (name === "name") {
      setName(value);
    } else if (name === "email") {
      setEmail(value);
    } else if (name === "password") {
      setPassword(value);
    }
  };
  // vv 계정생성 트리
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    if (isLoading || name === "" || email === "" || password === "") return;
    try {
      setIsLoading(true);
      const credential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      //credential = 자격증명
      console.log(credential.user);
      await updateProfile(credential.user, { displayName: name });
      // 사용자 프로필 업데이트 (현재의 유저, {의 이름을 줌})
      navigate("/");
      // 홈페이지로 리디렉션하기
    } catch (e) {
      // 에러 표시하기
      if (e instanceof FirebaseError) {
        setError(e.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Wrapper>
      <Title>Join X</Title>
      {/* 제목 */}
      <Form onSubmit={onSubmit}>
        <Input
          name="name"
          onChange={onChange}
          value={name}
          placeholder="name"
          type="text"
        />
        {/* 이름 input */}
        <Input
          name="email"
          onChange={onChange}
          value={email}
          placeholder="email"
          type="email"
        />
        {/* Email Input */}
        <Input
          name="password"
          onChange={onChange}
          value={password}
          placeholder="password"
          type="passWord"
          required
        />
        {/* password Input */}
        <Input
          type="submit"
          value={isLoading ? "Loading..." : "Create Account"}
        />
        {/* loding function */}
      </Form>
      {error !== "" ? <Error>{error}</Error> : null}
      {/* 에서 발생 시 하단에 에러 문구 출력 */}
      <Switcher>
        aleady have account? <Link to="/login"> Login to here! &rarr;</Link>
      </Switcher>
      {/* 계정이 이미 있을땐 로그인 화면으로 이동하도록 링크걺 */}
      <Switcher>
        fotgot your password?{" "}
        <Link to="/fotgot-password"> reset from here! </Link>
      </Switcher>
      <GithubBtn />
    </Wrapper>
  );
}
