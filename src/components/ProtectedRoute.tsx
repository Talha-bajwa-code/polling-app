import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useAppSelector } from "../store/hooks";
import "../App.css";

// Jo bhi page login required karta hai, use isi component se wrap kar do.
export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAppSelector((state) => state.auth);

  if (loading) {
    return (
      <div className="route-loading">
        <Loader2 className="spin" size={32} />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}