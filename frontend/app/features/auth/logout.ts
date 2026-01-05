import { signOut } from "firebase/auth";
import { auth } from "@/app/lib/firebase";

export const logout = async () => {
    await signOut(auth);
};