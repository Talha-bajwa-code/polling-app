import { Trash2, User, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { doc, deleteDoc, updateDoc, arrayUnion } from "firebase/firestore";
import { db } from "../firebase";
import { useAppSelector } from "../store/hooks";
import type { Poll } from "../types";
import "../App.css";

interface PollCardProps {
  poll: Poll;
}

// Har poll ke liye yeh ek hi card component reuse hota hai.
// Delete button sirf tab dikhta hai jab logged-in user hi is poll ka creator ho.
export default function PollCard({ poll }: PollCardProps) {
  const user = useAppSelector((state) => state.auth.user);
  const totalVotes = poll.options.reduce((sum, opt) => sum + opt.votes, 0);
  const alreadyVoted = user ? poll.voters.includes(user.uid) : false;
  const isOwner = user ? user.uid === poll.createdBy.uid : false;

  const handleVote = async (optionId: string) => {
    if (!user) return;
    if (alreadyVoted) {
      toast.error("Aap is poll par pehle hi vote kar chuke hain");
      return;
    }
    try {
      const updatedOptions = poll.options.map((opt) =>
        opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
      );
      await updateDoc(doc(db, "polls", poll.id), {
        options: updatedOptions,
        voters: arrayUnion(user.uid),
      });
      toast.success("Vote submit ho gaya!");
    } catch {
      toast.error("Vote submit nahi ho saka");
    }
  };

  const handleDelete = async () => {
    try {
      await deleteDoc(doc(db, "polls", poll.id));
      toast.success("Poll delete ho gayi");
    } catch {
      toast.error("Poll delete nahi ho saki");
    }
  };

  return (
    <div className="poll-card">
      <div className="poll-card__header">
        <h3 className="poll-card__question">{poll.question}</h3>
        {isOwner && (
          <button
            onClick={handleDelete}
            title="Apni poll delete karein"
            className="poll-card__delete"
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>

      <div className="poll-card__meta">
        <User size={13} />
        <span>
          {poll.createdBy.name} · {poll.createdBy.email}
        </span>
      </div>

      <div className="poll-card__options">
        {poll.options.map((option) => {
          const pct = totalVotes ? Math.round((option.votes / totalVotes) * 100) : 0;
          return (
            <button
              key={option.id}
              onClick={() => handleVote(option.id)}
              disabled={alreadyVoted}
              className="poll-option"
            >
              <div className="poll-option__fill" style={{ width: `${pct}%` }} />
              <div className="poll-option__row">
                <span className="poll-option__text">
                  {alreadyVoted && option.votes > 0 && poll.voters.includes(user?.uid ?? "") && (
                    <span className="poll-option__stamp">
                      <CheckCircle2 size={13} />
                    </span>
                  )}
                  {option.text}
                </span>
                <span className="poll-option__stats">
                  {option.votes} · {pct}%
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <p className="poll-card__total">{totalVotes} total votes</p>
    </div>
  );
}