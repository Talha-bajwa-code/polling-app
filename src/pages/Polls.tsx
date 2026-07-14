import { useEffect } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { Inbox, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { db } from "../firebase";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { setPolls } from "../store/slices/pollSlice";
import Navbar from "../components/Navbar";
import CreatePollForm from "../components/CreatePollForm";
import PollCard from "../components/PollCard";
import type { Poll } from "../types";
import "../theme.css";

export default function Polls() {
  const dispatch = useAppDispatch();
  const { polls, loading } = useAppSelector((state) => state.polls);

  useEffect(() => {
    const q = query(collection(db, "polls"), orderBy("createdAt", "desc"));
    
    const unsubscribe = onSnapshot(
      q, 
      (snapshot) => {
        const data: Poll[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<Poll, "id">),
        }));
        dispatch(setPolls(data));
      },
      (err) => {
        console.error("Error fetching polls:", err);
        toast.error("Polls data load nahi ho saka");
        dispatch(setPolls([])); 
      }
    );

    return () => unsubscribe();
  }, [dispatch]);

  return (
    <div className="polls-layout">
      {/* Background Ambient Light */}
      <div className="ambient-glow" />

      <Navbar />

      <main className="polls-main">
        {/* Create Poll Card Wrapper */}
        <div className="create-poll-container">
          <CreatePollForm />
        </div>

        {/* Section Header */}
        <div className="polls-header-section">
          <h2 className="polls-title">Active Polls
          </h2>
          <span className="live-badge">Live</span>
        </div>

        {/* State UI Rendering */}
        {loading ? (
          <div className="loader-container">
            <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div className="pulse-ring" />
              <Loader2 className="animate-spin" style={{ color: "var(--accent-emerald)", position: "relative", zIndex: 10 }} size={32} />
            </div>
          </div>
        ) : polls.length === 0 ? (
          <div className="empty-card">
            <div className="empty-icon-box">
              <Inbox style={{ color: "var(--text-secondary)" }} size={36} />
            </div>
            <div>
              <p className="empty-title">There are no active polls.</p>
              <p className="empty-desc">
                Create your first poll and share it with your friends to get their opinions!
              </p>
            </div>
          </div>
        ) : (
          <div className="polls-list">
            {polls.map((poll) => (
              <div key={poll.id} className="poll-card-wrapper">
                <PollCard poll={poll} />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}