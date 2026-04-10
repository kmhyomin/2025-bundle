import styled from "styled-components";
import { auth, db, storage } from "../firebase";
import { useEffect, useState } from "react";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { updateProfile, } from "firebase/auth";
import { collection,  getDocs, limit, orderBy, query, where } from "firebase/firestore";
import type { ITweet } from "../components/timeline";


const Wrapper =styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 20px;
`;
const AvatarUpload =styled.label`
  width: 80px;
  overflow: hidden;
  height: 80px;
  border-radius: 50%;
  background-color: #1D9bf0;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  svg{
    width: 50px;
  }
`;
const AvatarImg = styled.img`
  width: 100%;
`;
const AvatarInput = styled.input`
  display: none;
`;
const Name = styled.span`
  font-size: 22px;
`; 
const Tweet = styled.div`
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 10px;
  `;
const Wrap = styled.div``;
const EditFrom = styled.div`
  width: 200px;
  border: 1px solid;
  padding: 10px;
  border-radius: 10px;
  margin-left: 50%;
  margin-top: 10px;
`;
const EditBtn = styled.button`
  margin-left: 5px;
  padding: 8px;
  border-radius: 50px;
  background-color: #1D9bf0;
  color: white;
  text-align: center;
  &:hover{
    opacity: 0.8;
  }
`;
const EditInput = styled.input`
  border-radius: 50px;
  padding: 5px;
`;
const CancleBtn =styled.button`
  margin-top: 5px;
  padding: 8px;
  border-radius: 10px;
  background-color: tomato;
  color: white;
  text-align: center;
  &:hover{
    opacity: 0.8;
  }`;
const ComplitBtn =styled.button`
  margin-top: 5px;
  padding: 8px;
  border-radius: 10px;
  background-color: #1D9bf0;
  color: white;
  text-align: center;
  &:hover{
    opacity: 0.8;
  }`;
const Title = styled.h2`
  padding: 0px 0px 5px 5px;
  font-weight: 700;
`;

export default function Profile(){
  const user = auth.currentUser; //유저의 정보 가져옴
  const [avatar,setAvatar] =useState(user?.photoURL);
  const [tweet,setTweet] = useState<ITweet[]>([]);
  const [editName, setEditName] = useState(user?.displayName); // 밑에서 바뀐 유저 이름 저장
  const [isEditing, setIsEditing] = useState(false); // ture로 바뀌면 수정 form이 보임

  const onAvatarChange = async (e:React.ChangeEvent<HTMLInputElement>) =>{
    const {files} = e.target;
    if(!user) return; // 이걸 안 쓰면 Type script의 await updateProfile이 확실하지 않다(유저가 없다)고 판단하여 에러가 남
    if(files && files.length === 1){
      const file = files[0];
      const locationRef = ref(storage, `avatars/${user?.uid}`) // 어디에 저장해야하는지 경로 설정
      const result = await uploadBytes(locationRef, file);
      const avatarUrl = await getDownloadURL(result.ref);
      setAvatar(avatarUrl);
      await updateProfile( user, {
        photoURL: avatarUrl,
      })
    }
    // 유저 이미지를 저장할수 있는 ref생성
  }

  const fetchTweets = async() => {
    const tweetQuery = query(
      collection(db, "tweets"),
      where("userId", "==", user?.uid), // 현재 로그인한 유저의 ID와 같은 트윗만 가져옴
      orderBy("createdAt", "desc"),
      limit(25)
    );
    //https://console.firebase.google.com/project/nittet-reloaded/firestore/databases/-default-/indexes?create_composite=Cllwcm9qZWN0cy9uaXR0ZXQtcmVsb2FkZWQvZGF0YWJhc2VzLyhkZWZhdWx0KS9jb2xsZWN0aW9uR3JvdXBzL3R3ZWV0cy9pbmRleGVzL0NJQ0FnT2pYaDRFSxABGgoKBnVzZXJJZBABGg0KCWNyZWF0ZWRBdBACGgwKCF9fbmFtZV9fEAI
    const snapshot = await getDocs(tweetQuery);
    const tweets = snapshot.docs.map(doc => {
      const {tweet, createdAt, userId, username, photo } = doc.data(); // 타임라인과 같은 방식
      return {
        tweet, 
        createdAt, 
        userId, 
        username, 
        photo,
        id: doc.id,
      };
    });
    setTweet(tweets);
  };
  const changeName = async () => {
    setIsEditing(false);
    if (!user) return; // 이걸 안 써주면 바로 빝 doc 에서 user?.uid가 undifind라 판단해 오류라고 함
    if(!editName||editName.length > 15)  return;
    try {
      await updateProfile(user, {
          displayName:editName
        }
      )
      //updateDoc를 쓸 때 2번재 인자는 {} 중괄호로 감싸줘야 에러가 안남.
    } catch (error) {
      console.log(error);
    }

  };

  useEffect(() => {
    fetchTweets();
  },[])
  
  return (
  <Wrapper>
    <AvatarUpload htmlFor="avatar">
      {Boolean(avatar) ? <AvatarImg src={avatar ?? undefined}/> : <svg data-slot="icon" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M10 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3.465 14.493a1.23 1.23 0 0 0 .41 1.412A9.957 9.957 0 0 0 10 18c2.31 0 4.438-.784 6.131-2.1.43-.333.604-.903.408-1.41a7.002 7.002 0 0 0-13.074.003Z" /></svg>}
    </AvatarUpload>
    <AvatarInput onChange={onAvatarChange} id="avatar" type="file" accept="image/*"/>
    <Wrap>
      <Name>
        {user?.displayName ?? "Anonymous"}
        {/* {user?.displayName ? user.displayName : "Anonymous"}  와 같은 코드*/}
      </Name>
      <EditBtn onClick={() => setIsEditing(true)}>Edit name</EditBtn>
      {isEditing ? (
        <EditFrom>
          <Title> Edit your name <br /> </Title>
          <EditInput 
            type="text"
            value={editName ?? ""}
            onChange={(e) => setEditName(e.target.value)}
          ></EditInput>
          <CancleBtn onClick={() => {
              setEditName(user?.displayName); // 초기화 = 바뀌기 전에 것을을 넣음
              setIsEditing(false);
            }
          }>Cancle</CancleBtn>
          <ComplitBtn onClick={changeName}>Complit</ComplitBtn>
        </EditFrom>
      ): null}
    </Wrap>
    <Tweet>
      {tweet.map(tweet => (
        <Tweet key={tweet.id} {...tweet}/>
      ))}
    </Tweet>
  </Wrapper>
  );
}


// https://console.cloud.google.com/welcome/new?project=golden-cubist-459904-v6&inv=1&invt=AbxbiA