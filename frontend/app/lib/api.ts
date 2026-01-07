import { getAuth } from "firebase/auth";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function apiFetch(
    path: string,
    options: RequestInit = {}
){
    const auth = getAuth();
    const user = auth.currentUser;

    let headers: HeadersInit = {
        "Content-Type": "application/json",
        ...options.headers
    };

    // ⭐ログイン中ならID tokenを付与する
    if(user) {
        const token = await user.getIdToken();
        headers = {
            ...headers,
            Authorization:`Bearer ${token}`,
        };
    }

    const res = await fetch(`${BASE_URL}${path}`, {
        ...options,
        headers,
    });

    if(!res.ok){
        const errorBody = await res.text();
        throw new Error(`API Error: ${res.status} ${errorBody}`);
    }
    
    return res.json();
}