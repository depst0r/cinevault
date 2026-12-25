import { connection } from "next/server"

import { createClient } from "@/lib/supabase/server";
import Link from "next/link"
import LogoutButton from "./LogoutButton";

export default async function Header(){

    await connection()
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()


    return (
        <header className="flex items-center gap-3 justify-center pt-2">
            {user ? (
                <>
                <h5 className="text-blue-400 hover:text-blue-300">{user.email}</h5>
                <LogoutButton/>
                </>
            ) : (
                <>
                <Link href="/login">Войти</Link>
                <Link href="/register">Регистрация</Link>
                </>
            )
        }
        </header>
    )
};