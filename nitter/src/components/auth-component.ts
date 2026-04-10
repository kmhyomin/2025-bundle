import styled from "styled-components";

export const Wrapper = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 420px;
  padding: 50px 0px;
  `;
export const Title = styled.h1`
  font-size: 42px;
  font-weight: 700;
`;
export const Form = styled.form`
  margin-top: 50px;
  margin-bottom: 10px;
  display: flex;
  flex-direction: column;
  gap: 10%;
  width: 100%;
  
`;
export const Input = styled.input`
  padding: 10px 20px;
  margin: 5px 0px;
  /* padding에 input을 넣으면 상자 크기를 조절 할 수 있다. */
  border-radius: 50px;
  border: none;
  width: 100%;
  font-size: 16px;
  &[type="submit"]{
    cursor: pointer;
    &:hover{
      color: white;
      background-color: #1DA1F2;
    }
  }
  
`;
export const Switcher = styled.span`
  margin-top: 20px;
  text-align: center;
  a{
    display: inline-block;
    padding: 5px;
    color: white;
  }
`;
export const Error = styled.span`
  font-weight: 600;
  color: #ed4848 ;
`;