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
        <button onClick={handleLogout} className="px-4 py-2 rounded-full bg-slate-800 text-white hover:bg-slate-700 transition-colors text-sm">Выйти</button>
    )
}
