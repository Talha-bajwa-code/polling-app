import { Vote, LogOut } from "lucide-react";
import { toast } from "sonner";
import { useAppSelector } from "../store/hooks";
import { logout } from "../firebase";
import Button from "./Button";
import "../App.css";

// Poll page ke top par yeh navbar current logged-in user ka
// naam/email dikhata hai (jaisa app requirement mein maanga gaya hai).
export default function Navbar() {
  const user = useAppSelector((state) => state.auth.user);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Aap logout ho gaye hain");
    } catch {
      toast.error("Logout nahi ho saka, dobara koshish karein");
    }
  };

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <div className="navbar__brand">
          <div className="navbar__mark">
            <Vote size={18} />
          </div>
          <span className="navbar__name">PollHub</span>
        </div>

        {user && (
          <div className="navbar__user">
            <div className="navbar__user-text">
              <p className="navbar__user-name">{user.name}</p>
              <p className="navbar__user-email">{user.email}</p>
            </div>
            {user.photoURL ? (
              <img src={user.photoURL} alt={user.name} className="navbar__avatar" />
            ) : (
              <div className="navbar__avatar-fallback">{user.name.charAt(0).toUpperCase()}</div>
            )}
            <Button variant="ghost" onClick={handleLogout} icon={<LogOut size={16} />}>
              <span className="navbar__logout-label">Logout</span>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}