import styled from "styled-components";
import { auth, db, storage } from "../firebase";
import React, { useEffect, useState } from "react";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { updateProfile } from "firebase/auth";
import {
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import type { ITweet } from "../components/timeline";
import Tweet from "../components/tweet";

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 20px;
`;
const ArvartaUpload = styled.label`
  width: 80px;
  overflow: hidden;
  height: 80px;
  border-radius: 50%;
  background-color: #1d9bf0;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  svg {
    width: 50px;
  }
`;
const AvartarImg = styled.img`
  width: 100%;
`;
const AvatarInput = styled.input`
  display: none;
`;
const Name = styled.span`
  font-size: 20px;
  padding: 10px;
  white-space: nowrap;
`;
const Tweets = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
`;
const Namebox = styled.div`
  width: 170px;
  gap: 5px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
const ChangeAvartaBtn = styled.button`
  background-color: #1d9bf0;
  color: white;
  border: none;
  padding: 10px 5px;
  border-radius: 20px;
  font-size: 16px;
  white-space: nowrap;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
  cursor: pointer;
  &:hover {
    opacity: 0.8;
  }
`;
const TextArea = styled.textarea`
  width: 100px;
  resize: none;
  text-align: center;
  padding: 10px;
`;
const SubmitBtn = styled.button`
  background-color: #1d9bf0;
  color: white;
  &:hover {
    opacity: 0.8;
  }
`;
const Form = styled.form`
  display: flex;
`;

export default function Profile() {
  const user = auth.currentUser;
  const [avatar, setAvertar] = useState(user?.photoURL);
  const [tweets, setTweets] = useState<ITweet[]>([]);
  const [isEdit, setIsEdit] = useState(false);
  const [editName, setEditName] = useState(user?.displayName);

  const fetchTweet = async () => {
    const tweetQuery = query(
      collection(db, "tweets"),
      where("userId", "==", user?.uid),
      orderBy("createdAt", "desc"),
      limit(25)
    );
    const snapshot = await getDocs(tweetQuery);
    const tweets = snapshot.docs.map((doc) => {
      const { tweet, createdAt, userId, username, photo } = doc.data();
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
  };
  useEffect(() => {
    fetchTweet();
  }, []);
  const onAvaterChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const { files } = e.target;
    if (!user) return;
    if (files && files.length === 1) {
      const file = files[0];
      const locationRef = ref(storage, `avatars/${user?.uid}`);
      const result = await uploadBytes(locationRef, file);
      const avatarUrl = await getDownloadURL(result.ref);
      setAvertar(avatarUrl);
      await updateProfile(user, {
        photoURL: avatarUrl,
      });
    }
  };
  const startEdit = () => {
    setIsEdit(true);
  };
  const changeNamehandle = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user || !editName) return;
    try {
      await updateProfile(user, { displayName: editName });
      setEditName(editName);
    } catch (error) {
      console.log(error);
    } finally {
      setIsEdit(false);
    }
  };

  return (
    <Wrapper>
      <ArvartaUpload htmlFor="avatar">
        {Boolean(avatar) ? (
          <AvartarImg src={avatar ?? undefined} />
        ) : (
          <svg
            data-slot="icon"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d="M10 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3.465 14.493a1.23 1.23 0 0 0 .41 1.412A9.957 9.957 0 0 0 10 18c2.31 0 4.438-.784 6.131-2.1.43-.333.604-.903.408-1.41a7.002 7.002 0 0 0-13.074.003Z" />
          </svg>
        )}
      </ArvartaUpload>

      <AvatarInput
        onChange={onAvaterChange}
        id="avatar"
        type="file"
        accept="image/*"
      />
      <Namebox>
        <Name>{user?.displayName ?? "익명"}</Name>
        {isEdit ? (
          <Form onSubmit={changeNamehandle}>
            <TextArea
              value={editName ?? "Anounymouse"}
              onChange={(e) => setEditName(e.target.value)}
            ></TextArea>
            <SubmitBtn>done!</SubmitBtn>
          </Form>
        ) : (
          <ChangeAvartaBtn onClick={startEdit}>change name</ChangeAvartaBtn>
        )}
      </Namebox>

      <Tweets>
        {tweets.map((tweet) => (
          <Tweet key={tweet.id} {...tweet} />
        ))}
      </Tweets>
    </Wrapper>
  );
}
