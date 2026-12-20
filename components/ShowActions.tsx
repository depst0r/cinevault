'use client'
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import Link from "next/link"

type Props = {
    showId: number,
    showName: string,
    showImage: string | null,
    isAuth: boolean 
}

type Status = 'watchlist' |'watched'

export default function ShowActions({ showId, showName, showImage, isAuth }: Props) {

    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')


    const handleAdd = async (status: Status) => {
        setLoading(true)
        setMessage('')

        const supabase = createClient()

        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            setMessage('Нужно войти')
            setLoading(false)
            return
        } else {
            const { error } = await supabase
                .from('user_shows')
                .insert({
                    user_id: user.id,
                    show_id: showId,
                    show_name: showName,
                    show_image: showImage,
                    status,
                })

                if (!error) {
                    setMessage('Добавлено')
                }else {
                    setMessage(error.message) 
                }
            }

            setLoading(false)
    }

    return (
        <>
            {message && <p className="text-sm text-slate-300">{message}</p>}
            {isAuth ? (
                <>
                <button
                    className="px-3 py-1 bg-slate-700 rounded disabled:opacity-50 cursor-pointer"
                    onClick={() => handleAdd('watchlist')}
                    disabled={loading}
                >
                    Хочу посмотреть
                </button>
                <button
                    className="px-3 py-1 bg-slate-700 rounded disabled:opacity-50 cursor-pointer"
                    onClick={() => handleAdd('watched')}
                    disabled={loading}
                >
                    Просмотрено
                </button>
                </>
            ) : (
                <Link href="/login">Войти</Link>
            ) }
        </>
    )

}