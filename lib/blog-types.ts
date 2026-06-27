// Shared (non-server-only) type so client components can import it too.
export type BlogPost = {
  id: string;
  tag: string;
  date: string;
  heading: string;
  summary: string;
  url?: string;
  thumbnail?: string;
};
