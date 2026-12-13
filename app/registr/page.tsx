'use client'
import { useState } from "react"
import { createClient } from "@supabase/supabase-js"

export default function Registr() {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault()
        setLoading(true)

        const supabase = createClient()

        const { error } = await supabase.auth.signUp({email, password})

        error ? setError(error.message): router.push('/login')
    }

}