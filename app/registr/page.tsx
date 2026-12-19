'use client'
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter  } from "next/navigation"

export default function Registr() {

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

        const { error } = await supabase.auth.signUp({email, password})

        if (error) {
            setError(error.message)
        } else {
            router.push('/login')
        }

        setLoading(false)
    }

    return (
        <form action="#" onSubmit={handleSubmit}>
            <input type="email" onChange={e => setEmail(e.target.value)}/>
            <input type="password" onChange={e => setPassword(e.target.value)}/>
            <button disabled={loading}>{loading ? 'Подождите...' : 'Зарегистрироваться'}</button>
        </form>
    )
}