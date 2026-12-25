'use client'

import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"

export default function LogoutButton() {

    const router = useRouter()

    const handleLogout = async () => {

        const supabase = createClient()

        await supabase.auth.signOut()

        router.push('/')

        router.refresh()
    }

    return (
        <button onClick={handleLogout} className="px-3 py-1 bg-slate-700 rounded disabled:opacity-50 cursor-pointer">Выйти</button>
    )
}
