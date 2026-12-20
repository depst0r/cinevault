export const instant = false

import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

import Link from "next/link"

export default async function My() {

    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) redirect('/login')

    const { data: shows } = await supabase.from('user_shows').select('*')

return (
    <main className="p-8">
        <h1 className="text-2xl font-bold mb-4">Мои сериалы</h1>
        <div className="flex flex-col gap-2">
            {shows && shows.map(item => (
                <Link
                    key={item.id}
                    href={`/show/${item.show_id}`}
                    className="p-3 bg-slate-800 rounded"
                >
                    {item.show_name} — {item.status}
                </Link>
            ))}
        </div>
    </main>
)


}



