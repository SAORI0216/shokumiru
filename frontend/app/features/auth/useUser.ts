"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "@/app/lib/firebase";
import { apiFetch } from "@/app/lib/api";
import type { AppUser } from "@/app/lib/types/user";

export const useUser = () => {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [appUser, setAppUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    //firebaseがログイン状態を監視
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);

      if (user) {
        try {
          const me = await apiFetch("/auth/me");
          setAppUser(me);
        } catch (e) {
          console.error("failed to fetch /auth/me", e);
          setAppUser(null);
        }
      } else {
        setAppUser(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return {
    firebaseUser,
    appUser,
    loading,
  };
};
