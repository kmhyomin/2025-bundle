import { addDoc, collection, updateDoc } from "firebase/firestore";
import { useState } from "react";
import { styled } from "styled-components";
import { auth, db, storage } from "../firebase";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";


const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;
const TextArea = styled.textarea`
  border: 2px solid white;
  padding: 20px;
  border-radius: 20px;
  font-size: 16px;
  color: white;
  background-color: black;
  width: 100%;
  resize: none;
  &::placeholder{
    font-size: 16px;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  }
  &:focus{
    outline: none;
    border-color: #1D9bf0;
  }
`;
const AttachFilButton = styled.label`
  padding: 10px 0px;
  color: #1D9bf0;
  text-align: center;
  border-radius: 20px;
  border: 1px solid;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
`;
const AttachFilInput = styled.input`
  display: none;
`;
const SubmitBtn = styled.input`
  background-color: #1D9bf0;
  color: white;
  border: none;
  padding: 10px 0px;
  border-radius: 20px;
  font-size: 16px;
  cursor: pointer;
  &:hover,
  &:active{
    opacity: 0.9;
  }
`;



export default function PostTweetFrom(){
  const [loding, setLoding] =useState(false);
  const [tweet,setTweet] = useState("");
  const [file,setFile] = useState<File | null>(null);
                                // file이 선택 되면 file 타입이 됨. 아무것도 선택 X => null
  const maxImgSize = 1 * 1024 * 1024;
  const onChange = (e:React.ChangeEvent<HTMLTextAreaElement>) => {
    //사용자가 뭔가 입력하거나 선택했을 때 그 값을 읽을 수 있음.
    setTweet(e.target.value);
  }
  const onFileonChange = (e:React.ChangeEvent<HTMLInputElement>) =>{
    const {files} = e.target;
    if(files && files.length=== 1 && files[0].size <= maxImgSize){
      setFile(files[0]);
    }
  }
  // type이 file인 input이 변결 될 때마다 파일의 배열을 받게됨.

  const onSubmit = async(e:React.FormEvent<HTMLFormElement>) =>{
    e.preventDefault();
    const user = auth.currentUser
    if(!user || loding || tweet === "" || tweet.length > 200) return;

    try{
      setLoding(true);
      const doc = await addDoc(collection(db,"tweets"), {
        tweet,
        createdAt:Date.now(),
        username:user.displayName || "Anonymous",
        userId:user.uid,
      });
      // 사용자가 설정한 새 documment 업로드
      if(file){
        const locationRef = ref(storage, `tweets/${user.uid}/${doc.id}`);
        // 유저 이미지를 저장할 수 있는 ref를 만듦
        // **파일이 저장될 경로를 생성함**
        // 경로는 'tweets/유저ID/문서ID'로 구성됨
        // 모든 파일은 해당 유저의 고유 폴더에 저장
        // 유저가 이미지를 변경해도 동일한 파일 이름으로 덮어씌워짐.
        const result = await uploadBytes(locationRef,file);
        // 파일을 어디에 저장할 것인가 알림.
        const url = await getDownloadURL(result.ref);
        // 업로드한 img의 URL을 받아 doc에 저장.
        await updateDoc(doc, {
          photo:url,
          //doc에 url삽입하며 업데이트.
        });
      }
      // img를 업로드 했을때 어디에 저장해야하는지 경로 설정.
      setTweet("");
      setFile(null);

    } catch(e){
      console.log(e);
    } finally{
      setLoding(false);
    }
  }
  //DB에 콜렉션 추가
  
  return <Form onSubmit={onSubmit}>
    <TextArea rows = {5} maxLength={200} onChange={onChange} value={tweet} placeholder="What is heppening?" required></TextArea>
    <AttachFilButton htmlFor="file">{file ? "Photo added ✅": "Add Photo"}</AttachFilButton>
    <AttachFilInput onChange={onFileonChange} type="file" id="file" accept="image/*" />
    {/* input은 스타일링이 어렵기 때문에 같은 file id를 부여해 AttachFilButton을 누르면 AttachFilInput이 작동하도록함  */}
    <SubmitBtn type="submit" value={loding ? "Posting..." : "Post Tweet"}/>
  </Form>
}