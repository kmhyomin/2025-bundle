import type { ITweet } from "./timeline";
import { auth, db, storage } from "../firebase";
import { deleteDoc, doc, updateDoc } from "firebase/firestore";
import { deleteObject, ref } from "firebase/storage";
import { useState } from "react";
import {
  Btns,
  CancleBtn,
  Column,
  DeletBtn,
  EditBtn,
  Payload,
  Photo,
  TextArea,
  Username,
  Wrapper,
} from "./tweet-compunents";

export default function Tweet({ username, photo, tweet, userId, id }: ITweet) {
  const [onEdit, setOnEdit] = useState(false);
  const [tweetEdit, setTweetEdit] = useState(tweet);

  const user = auth.currentUser;
  const onDelete = async () => {
    const ok = confirm("are you sure yuo want to delete?");
    if (!ok || user?.uid !== userId) return;
    try {
      await deleteDoc(doc(db, "tweets", id));
      if (photo) {
        const photoRef = ref(storage, `tweets/${user.uid}/${id}`);
        await deleteObject(photoRef);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const onTweetEditHandle = async () => {
    setOnEdit(true);
    if (onEdit) {
      try {
        await updateDoc(doc(db, "tweets", id), { tweet: tweetEdit });
      } catch (error) {
        console.log(error);
      } finally {
        setOnEdit(false);
      }
    }
  };

  return (
    <Wrapper>
      <Column>
        <Username>{username}</Username>
        {onEdit ? (
          <TextArea
            required
            rows={5}
            maxLength={180}
            value={tweetEdit}
            onChange={(e) => {
              setTweetEdit(e.target.value);
            }}
            placeholder="what is happening?!"
          />
        ) : (
          <Payload>{tweet}</Payload>
        )}
        {user?.uid === userId ? (
          <Btns>
            {onEdit ? (
              <CancleBtn
                onClick={() => {
                  setOnEdit(false);
                }}
              >
                Cancle
              </CancleBtn>
            ) : (
              <DeletBtn onClick={onDelete}>delete</DeletBtn>
            )}
            <EditBtn onClick={onTweetEditHandle}>
              {onEdit ? "confirm" : "Edit"}
            </EditBtn>
          </Btns>
        ) : null}
      </Column>
      <Column>{photo ? <Photo src={photo}></Photo> : null}</Column>
    </Wrapper>
  );
}
