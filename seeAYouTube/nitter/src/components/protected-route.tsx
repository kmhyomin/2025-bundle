import { Navigate } from "react-router-dom";
import { auth } from "../firebase";

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = auth.currentUser;
  if (user === null) {
    return <Navigate to="/login" />;
  }
  return children;
  // 현재 유저가 로그인 상태라면 children를 보여주고 아니라면 로그인 페이지로 리디렉션
}
