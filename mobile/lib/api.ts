export const API_URL = "https://coy-discover-sam-clover.vercel.app";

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

function describeError(value: unknown): string {
  if (typeof value === "string" && value.trim()) return value;
  if (value && typeof value === "object") {
    const candidate = value as { message?: unknown; error?: unknown };
    if (typeof candidate.message === "string" && candidate.message.trim()) return candidate.message;
    if (typeof candidate.error === "string" && candidate.error.trim()) return candidate.error;
    try { return JSON.stringify(value); } catch { /* use fallback below */ }
  }
  return "The server returned an unexpected error.";
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}/api/${path}`, {
      ...init,
      headers: { "Content-Type": "application/json", ...init?.headers },
    });
  } catch (error) {
    throw new Error(error instanceof Error ? `Network request failed: ${error.message}` : "Network request failed. Check your internet connection.");
  }

  const raw = await response.text();
  let data: unknown;
  try {
    data = raw ? JSON.parse(raw) : null;
  } catch {
    throw new Error(`Server returned an unreadable response (HTTP ${response.status}).`);
  }

  if (!response.ok) {
    const payloadError = data && typeof data === "object" ? (data as { error?: unknown }).error : undefined;
    throw new Error(`Request failed (HTTP ${response.status}): ${describeError(payloadError ?? data)}`);
  }
  return data as T;
}

export const getFeed = async () => {
  const data = await request<Profile[]>("feed");
  if (!Array.isArray(data)) throw new Error("The feed response was not a profile list. Please try again.");
  return data;
};
export const getMatches = () => request<Match[]>("matches");
export const saveSwipe = (profileId: string, action: "like" | "pass") =>
  request<{ success: boolean; matched: boolean; match?: Match }>("swipe", {
    method: "POST",
    body: JSON.stringify({ profileId, action }),
  });
