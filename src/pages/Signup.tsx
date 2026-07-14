import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, User as UserIcon, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { FirebaseError } from "firebase/app";
import AuthLayout from "../components/AuthLayout";
import Input from "../components/Input";
import Button from "../components/Button";
import GoogleButton from "../components/GoogleButton";
import { signupWithEmail, loginWithGoogle } from "../firebase";
import "../theme.css";

export default function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const friendlyError = (err: unknown) => {
    if (err instanceof FirebaseError) {
      if (err.code === "auth/email-already-in-use") return "This email is already registered";
      if (err.code === "auth/weak-password") return "Password should be at least 6 characters";
      if (err.code === "auth/invalid-email") return "Please enter a valid email address";
    }
    return "Failed to sign up, please try again";
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password) {
      toast.error("All fields are required");
      return;
    }
    setLoading(true);
    try {
      await signupWithEmail(name.trim(), email.trim(), password);
      toast.success("Account created successfully. Welcome!");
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
      toast.success("Signed up successfully with Google!");
      navigate("/polls");
    } catch {
      toast.error("Google sign up failed");
    } finally {
      setGoogleLoading(false);
    }
  };

  const isPending = loading || googleLoading;

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Sign up to start creating and sharing your polls"
      footer={
        <span style={{ color: "var(--text-secondary)" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "var(--accent-emerald)", fontWeight: 600, textDecoration: "none" }}>
            Log in
          </Link>
        </span>
      }
    >
      <form onSubmit={handleSignup} className="form-group">
        <Input
          label="Full Name"
          type="text"
          placeholder="John Doe"
          icon={<UserIcon size={16} />}
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={isPending}
          className="custom-input-wrapper"
        />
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
          placeholder="At least 6 characters"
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
            icon={<UserPlus size={16} />} 
            fullWidth
            className="premium-btn"
          >
            Sign Up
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
        Sign up with Google
      </GoogleButton>
    </AuthLayout>
  );
}