"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "../features/auth/useUser";

type Props = {
    children: React.ReactNode;
};

export default function AuthGuard({ children }: Props){
    const router = useRouter();
    const { user, loading } = useUser();
    
    useEffect(() => {
        if(!loading && !user) {
            router.push("/");
        }
    },[user, loading, router]);

    if(loading) {
        return <p>Loading ...</p>;
    }
    if(!user) {
        return null;
    }
    return <>{children}</>;
}