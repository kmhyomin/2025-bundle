import { Link as RouterLink } from "react-router-dom";
import styled from "styled-components";

const Wrap = styled.div`
  width: 100vw;
  height: 100%;
  margin: 0 auto;
  max-width: 500px;
  border: 1px solid;
  min-height: 100vh;
`;

const Card = styled.div`
  width: 200px;
  height: 250px;
  border: 5px solid;
  text-align: center;
  line-height: 250px;
  text-decoration: none;
  color: black;
`;

const LinkStyle = styled(RouterLink)``;
export default function Home() {
  return (
    <Wrap>
      <Card>
        <LinkStyle to="rockPaperScissors">가위 바위 보!</LinkStyle>
      </Card>
      <Card>
        <LinkStyle to="UpandDown">업 다운!</LinkStyle>
      </Card>
      <Card>
        <LinkStyle to="clickFaster">click faster!</LinkStyle>
      </Card>
      <Card>
        <LinkStyle to="chess">chess</LinkStyle>
      </Card>
    </Wrap>
  );
}
