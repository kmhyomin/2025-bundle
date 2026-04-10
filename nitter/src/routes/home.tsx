import { styled } from "styled-components";
import PostTweetFrom from "../components/post-tweet-form";
import Timeline from "../components/timeline";


const Wrapper = styled.div`
  display: grid;
  gap: 50px;
  overflow-y: auto;
  grid-template-rows: 1fr 5fr;
  height: 100vh;
`;


export default function Home(){
  return (
    <Wrapper>
      <PostTweetFrom />
      <Timeline />
    </Wrapper>
  );
}