export const API_URL = (process.env.EXPO_PUBLIC_API_URL || "https://coy-discover-sam-clover.vercel.app").replace(/\/$/, "");

export type Profile = {
  id: string;
  name: string;
  age: number;
  photo: string;
  bio: string;
  location: string;
  interests: string[];
};

export type Match = {
  id: string;
  createdAt: string;
  profile: Profile;
};

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}/api/${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data?.error || "Something went wrong. Please try again.");
  return data as T;
}

export const getFeed = () => request<Profile[]>("feed");
export const getMatches = () => request<Match[]>("matches");
export const saveSwipe = (profileId: string, action: "like" | "pass") =>
  request<{ success: boolean; matched: boolean; match?: Match }>("swipe", {
    method: "POST",
    body: JSON.stringify({ profileId, action }),
  });