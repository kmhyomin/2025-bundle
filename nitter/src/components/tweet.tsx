
// http://localhost:5173/

import styled  from "styled-components";
import type { ITweet } from "./timeline";
import { auth, db, storage } from "../firebase";
import { deleteDoc, doc, updateDoc } from "firebase/firestore";
import { deleteObject, ref } from "firebase/storage";
import { useState } from "react";

const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 3fr 1fr;
  padding: 20px;
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 15px;
`;
const Column  = styled.div``;
const Photo = styled.img`
   width: 100px;
  height: 100px;
  border-radius: 15px;
`;
const Username = styled.span`
  font-weight: 600;
  font-size: 15px;
`;
const Payload = styled.p`
  margin: 10px 0px;
  font-size: 18px;
`;
const DeletBtn = styled.button`
  background-color: tomato;
  color: white;
  font-weight: 600;
  border:  0;
  font-size: 12px;
  padding: 5px 10px;
  text-transform: uppercase;
  border-radius: 5px;
  cursor: pointer;
  &:hover{
    opacity: 0.8;
  }
`;
const Title = styled.h2`
  font-weight: 600;
`;
const EditBtn = styled.button`
  background-color: #1D9bf0;
  color: white;
  font-weight: 600;
  border:  0;
  font-size: 12px;
  padding: 5px 10px;
  margin-left: 5px;
  text-transform: uppercase;
  border-radius: 5px;
  cursor: pointer;
  &:hover{
    opacity: 0.8;
  }
`;
const EditForm =styled.div`
  border: 1px solid;
  border-radius: 10px;
  padding: 10px;
  margin: 10px 5px;
`;
const EditInput = styled.input`
  width: auto;
  min-width: 400px;
  height: auto;
  min-height: 50px;
  border-radius: 5px;
  margin-bottom: 5px;
`;
const EditClearBtn =styled.button`
background-color: #1D9bf0;
color: white;
font-weight: 600;
border:  0;
font-size: 12px;
padding: 5px 10px;
margin-left: 5px;
text-transform: uppercase;
border-radius: 5px;
cursor: pointer;
&:hover{
  opacity: 0.8;
}`;
const EditCancelBtn = styled.button`
  background-color: tomato;
  color: white;
  font-weight: 600;
  border:  0;
  font-size: 12px;
  padding: 5px 10px;
  margin-left: 5px;
  text-transform: uppercase;
  border-radius: 5px;
  cursor: pointer;
  &:hover{
    opacity: 0.8;
  }
`;

export default function Tweet({username, photo, tweet, userId, id }: ITweet){
  const [editTweet, setEditTweet] = useState(tweet); // 바꾼 tweet의 값 저장
  const [isEditing, setIsEditing] = useState(false); // 누르면 setIsEditing을 true로 바꿔 EditForm을 보여줌

  const user= auth.currentUser;
  const onDelete = async() =>{
    const ok = confirm("Are you sure you want to erase this tweet?");
    if(!ok || user?.uid !== userId) return;
    try{
      await deleteDoc(doc(db, "tweets", id));
      // doc => 아래의 것들을 문서 참조 할것임.
      // db => firebase에서 가져온 db객체
      // 2번째 인덱스 -> 컬렉션 이름 (tweets이란 컬렉션 안에 있는걸 선택)
      // 3번째 인덱스 -> 문서의 고유 아이디
      if(photo){
        const photoRef = ref(storage, `tweets/${user.uid}/${id}`);
        await deleteObject (photoRef);
      //사진이 없을 수도 있으니 if문으로 한번 거름
      // 경로를 photoRef에 담고 삭제함
      }
      // 삭제버튼을 누를때 사진도 함께 없어져야함
    } catch(e){
      console.log(e);
    } finally{}
  }
  
  const onEditTweet = async() =>{
    const updateDocRef = doc(db, "tweets", id); // 문서 참조 + 간소화

    if(editTweet.length > 200)  return;

    try{
      await updateDoc(updateDocRef, {tweet : editTweet});
    } catch(e){
      console.log(e);
    } finally{
      setIsEditing(false);
    }
  }

  return (
    <Wrapper>
      <Column >
        <Username>{username}</Username>
        <Payload>{tweet}</Payload>
        {user?.uid === userId ? <DeletBtn onClick={onDelete}>Delete</DeletBtn> : null}
        {user?.uid === userId ? <EditBtn onClick={() => {setIsEditing(true)}}>Edit</EditBtn> : null}
        {isEditing ? (
          <EditForm>
            <Title>Edit down here!</Title> <br />
            <EditInput 
              value={editTweet} // 처음부터 만듦 X. "수정" 이니까 전에 있던걸 불러옴
              onChange={(e) => setEditTweet(e.target.value)}
            /> {/*EditInput*/} 
            <EditCancelBtn onClick={() => {
                setEditTweet(tweet); // 취소 했으니까 다시 돌려놓기
                setIsEditing(false);
              }}>Cancel</EditCancelBtn>
            <EditClearBtn onClick={onEditTweet}>complete</EditClearBtn>
          </EditForm>
        ) : null}

      </Column >
      {photo ?<Column ><Photo src={photo}></Photo></Column>: null}
    </Wrapper>
  );
}