
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// For demo purposes, we simulate a session by setting a cookie with user data.
// In a real production app with MongoDB, you would store a session ID in the cookie 
// and the session details in the database.

export async function login(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  // Simple validation
  if (!email || !password) {
    return { error: "Missing fields" };
  }

  // Create a session cookie
  const sessionData = {
    email,
    id: "user_" + Math.random().toString(36).substr(2, 9),
    name: email.split("@")[0]
  };

  const cookieStore = await cookies();
  cookieStore.set("session", JSON.stringify(sessionData), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7, // 1 week
    path: "/",
  });

  redirect("/dashboard");
}

export async function signup(formData: FormData) {
  return login(formData); // In this demo, signup and login behave the same
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
  redirect("/");
}

export async function getSession() {
  const cookieStore = await cookies();
  const session = cookieStore.get("session")?.value;
  if (!session) return null;
  
  try {
    return JSON.parse(session);
  } catch {
    return null;
  }
}

export async function requireAuth() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }
  return session;
}
