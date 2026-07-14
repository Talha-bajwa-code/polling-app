import { useState } from "react";
import { Plus, X, Send } from "lucide-react";
import { toast } from "sonner";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useAppSelector } from "../store/hooks";
import Button from "./Button";
import Input from "./Input";
import "../App.css";

// Poll page ke andar naya poll banane ke liye yeh form use hota hai.
export default function CreatePollForm({ onDone }: { onDone?: () => void }) {
  const user = useAppSelector((state) => state.auth.user);
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", ""]);
  const [submitting, setSubmitting] = useState(false);

  const updateOption = (index: number, value: string) => {
    setOptions((prev) => prev.map((opt, i) => (i === index ? value : opt)));
  };

  const addOption = () => {
    if (options.length >= 6) {
      toast.error("Maximum 6 options allowed");
      return;
    }
    setOptions((prev) => [...prev, ""]);
  };

  const removeOption = (index: number) => {
    if (options.length <= 2) return;
    setOptions((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!user) return;
    const cleanOptions = options.map((o) => o.trim()).filter(Boolean);

    if (!question.trim()) {
      toast.error("Please enter a question");
      return;
    }
    if (cleanOptions.length < 2) {
      toast.error("Please add at least 2 options");
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, "polls"), {
        question: question.trim(),
        options: cleanOptions.map((text, i) => ({ id: String(i + 1), text, votes: 0 })),
        createdBy: { uid: user.uid, name: user.name, email: user.email },
        voters: [],
        createdAt: Date.now(),
      });
      toast.success("poll created successfully!");
      setQuestion("");
      setOptions(["", ""]);
      onDone?.();
    } catch {
      toast.error("Failed to create poll, please try again");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="create-poll">
      <h2 className="create-poll__title">Create Poll</h2>

      <Input
        label="Question"
        placeholder="What would you like to ask your users?"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      <span className="create-poll__options-label">Options</span>
      <div className="create-poll__options">
        {options.map((opt, i) => (
          <div key={i} className="create-poll__option-row">
            <input
              value={opt}
              onChange={(e) => updateOption(i, e.target.value)}
              placeholder={`Option ${i + 1}`}
              className="create-poll__option-input"
            />
            {options.length > 2 && (
              <button
                onClick={() => removeOption(i)}
                className="create-poll__remove-option"
              >
                <X size={16} />
              </button>
            )}
          </div>
        ))}
      </div>

      <button onClick={addOption} className="create-poll__add-option">
        <Plus size={16} /> Add Option
      </button>

      <div className="create-poll__submit">
        <Button onClick={handleSubmit} loading={submitting} icon={<Send size={16} />} fullWidth>
          Publish Poll
        </Button>
      </div>
    </div>
  );
}