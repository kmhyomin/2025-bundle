
import { Navigate } from "react-router-dom";
import { auth } from "../firebase";

export default function ProtactedRoute({
  children
} : {
  children: React.ReactNode;
  // 이게 뭐임?
}){
  const user = auth.currentUser;
  if(user === null){
    return <Navigate to="/login"/>
  }
  return children;
}

//firebase에 user의 정보를 요청함