"use client"

import "./login.css";
import { useRouter } from "next/navigation";
import { SessionProvider, signIn, useSession } from "next-auth/react"
import { useEffect } from "react"

export function Login() {
    const router = useRouter();
    const session = useSession();

    // signing in causing the user to go to discord and get redirected back to this page.
    // so on the page load check if the user has been recorded using session
    // then take them to the correct dashboard/userId page
    
    useEffect(() => {
        if (session.data?.user) {
            console.log(session.data?.user);
            router.push(`/dashboard/${session.data?.user.id}`)
        }
    }, [session])

    return (
        <>
            <button onClick={() => { signIn("discord") }} className="beautiful-button">login</button>
        </>
    )
}