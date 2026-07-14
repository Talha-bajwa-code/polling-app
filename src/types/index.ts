// Saari app mein use hone waale shared TypeScript types yahan hain,
// taake har file mein alag se type na likhna paray (no repetition).

export interface AppUser {
  uid: string;
  name: string;
  email: string;
  photoURL?: string | null;
}

export interface PollOption {
  id: string;
  text: string;
  votes: number;
}

export interface Poll {
  id: string;
  question: string;
  options: PollOption[];
  createdBy: {
    uid: string;
    name: string;
    email: string;
  };
  voters: string[]; // un users ki uid list jinhon ne vote kar diya
  createdAt: number;
}
