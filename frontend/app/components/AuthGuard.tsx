"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/app/features/auth/useUser";

type Props = {
  children: React.ReactNode;
};

export default function AuthGuard({ children }: Props) {
  const router = useRouter();
  const { firebaseUser, appUser, loading } = useUser();

  useEffect(() => {
    if (!loading && (!firebaseUser || !appUser)) {
      router.push("/");
    }
  }, [firebaseUser, appUser, loading, router]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!firebaseUser || !appUser) {
    return null;
  }

  return <>{children}</>;
}
