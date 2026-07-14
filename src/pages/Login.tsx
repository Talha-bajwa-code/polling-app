import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, LogIn } from "lucide-react";
import { toast } from "sonner";
import { FirebaseError } from "firebase/app";
import AuthLayout from "../components/AuthLayout";
import Input from "../components/Input";
import Button from "../components/Button";
import GoogleButton from "../components/GoogleButton";
import { loginWithEmail, loginWithGoogle } from "../firebase";
import "../theme.css";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const friendlyError = (err: unknown) => {
    if (err instanceof FirebaseError) {
      if (
        err.code === "auth/invalid-credential" || 
        err.code === "auth/wrong-password" || 
        err.code === "auth/user-not-found"
      ) {
        return "Invalid email or password";
      }
    }
    return "Login failed, please try again";
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      toast.error("Please enter both email and password");
      return;
    }

    setLoading(true);
    try {
      await loginWithEmail(email.trim(), password);
      toast.success("Welcome back!");
      navigate("/polls");
    } catch (err) {
      toast.error(friendlyError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setGoogleLoading(true);
    try {
      await loginWithGoogle();
      toast.success("Logged in successfully!");
      navigate("/polls");
    } catch {
      toast.error("Google sign in failed");
    } finally {
      setGoogleLoading(false);
    }
  };

  const isPending = loading || googleLoading;

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Log in to access your account dashboard"
      footer={
        <span style={{ color: "var(--text-secondary)" }}>
          Don't have an account?{" "}
          <Link to="/signup" style={{ color: "var(--accent-emerald)", fontWeight: 600, textDecoration: "none" }}>
            Sign up
          </Link>
        </span>
      }
    >
      <form onSubmit={handleLogin} className="form-group">
        <Input
          label="Email Address"
          type="email"
          placeholder="john@example.com"
          icon={<Mail size={16} />}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isPending}
          className="custom-input-wrapper"
        />
        
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          icon={<Lock size={16} />}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isPending}
          className="custom-input-wrapper"
        />

        <div style={{ paddingTop: "0.5rem" }}>
          <Button 
            type="submit" 
            loading={loading} 
            disabled={isPending}
            icon={<LogIn size={16} />} 
            fullWidth
            className="premium-btn"
          >
            Log In
          </Button>
        </div>
      </form>

      <div className="divider-container">
        <div className="divider-line" />
        <span className="divider-text">Or</span>
        <div className="divider-line" />
      </div>

      <GoogleButton 
        onClick={handleGoogle} 
        loading={googleLoading} 
        disabled={isPending} 
        className="custom-google-btn"
      >
        Sign in with Google
      </GoogleButton>
    </AuthLayout>
  );
}