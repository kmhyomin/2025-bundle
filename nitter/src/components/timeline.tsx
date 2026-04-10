
// http://localhost:5173/

import { collection, getDocs, limit, onSnapshot, orderBy, query, type Unsubscribe } from "firebase/firestore";
import { useEffect, useState } from "react";
import { styled } from "styled-components";
import { db } from "../firebase";
import Tweet from "./tweet";

export interface ITweet{
  id:string;
  photo?: string;
  tweet: string;
  userId: string;
  username: string;
  createdAt: number;
}

const Wrapper = styled.div`
  display: flex;
  gap: 10px;
  flex-direction: column;
  overflow-y: scroll;
`;

export default function Timeline(){
  const [tweets, setTweets] = useState<ITweet[]>([]);
  useEffect(() => {
    let unsubscribe : Unsubscribe | null = null;
    const fetchTweets = async() => {
      const tweetsQuery = query(
        collection(db,"tweets"),
          //어떤 컬렉션을 퀴리 하고 싶은가 결정. tweets 컬렉션을 대상으로 지정함
          orderBy("createdAt","desc"), // 정렬 순서. 내림차순.
          limit(25),
        );
    /*  const snapshot = await getDocs(tweetsQuery);
        // getDocs => QuerySnapshot을 내보냄. 실시간 반영 X
        const tweets = snapshot.docs.map((doc) => {
          const {tweet, createdAt, userId, username, photo} = doc.data();
          console.log(snapshot.docs.map(doc => doc.data()));
          return {
            tweet, 
            createdAt, 
            userId, 
            username, 
            photo,
            id: doc.id,
          };
        });
    */
      unsubscribe = await onSnapshot(tweetsQuery, (snapshot) => {
        // onSnapshot => 이벤트 리스너를 연결 시켜줌. 이벤트 ?=> 쿼리에 뭔가 변경사항(삭제, 생성, 업뎃등등)이 생긴 것. unsubscribe함수를 반환함
        const tweets = snapshot.docs.map((doc) => {
          const {tweet, createdAt, userId, username, photo} = doc.data();
          return {
            tweet, 
            createdAt, 
            userId, 
            username, 
            photo,
            id: doc.id,
          };
        });
        setTweets(tweets);
      })
        // 문서를 한 번만 가져오는대신 쿼리에 리스너를 추가함
      };
      fetchTweets();
      return () =>{
        unsubscribe && unsubscribe();
      }
    },[]);
    // 28~ 데이터를 쿼리함. 받은 모든 문서마다 위와 같은 개채 생성
   return (
    <Wrapper>
    {tweets.map((tweet) => (
        <Tweet key={tweet.id} {...tweet} />
      ))}
   </Wrapper>
   );
}
