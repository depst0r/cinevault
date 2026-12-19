'use client'
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter  } from "next/navigation"

import Link from "next/link"

export default function Login() {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const router = useRouter()

    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        const supabase = createClient()

        const { error } = await supabase.auth.signInWithPassword({email, password})

        if (error) {
            setError(error.message)
        } else {
            router.push('/')
            router.refresh()
        }

        setLoading(false)
    }

    return (
        <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-8">
            <form 
            action="#" 
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 w-full max-w-md p-8 bg-zinc-800"
            >
            {error && <p className="text-red-400">{error}</p>}
                <h1 className="text-2xl">Вход</h1>
                <input 
                type="email" 
                value={email} 
                onChange={e => setEmail(e.target.value)}
                className="p-3 bg-zinc-900 border-2 border-zinc-600"
                />
                <input 
                type="password" 
                value={password} 
                onChange={e => setPassword(e.target.value)}
                className="p-3 bg-zinc-900 border-2 border-zinc-600"
                />
                <button
                type="submit"
                disabled={loading}
                className="cursor-pointer font-semibold py-2 px-4 border border-gray-400 rounded shadow"
                >
                    {loading ? 'Входим...' : 'Войти'}
                    </button>
                    <Link href="/register">Зарегистрироваться</Link>
            </form>
        </div>
    )
}