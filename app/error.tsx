'use client'

type ErrorProps = {
    error: Error & {digest?: string},
    reset: () => void
}

export default function Error({error, reset} : ErrorProps) {
    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center flex-col gap-4 text-center">
            <p className="text-slate-400">{error.message}</p>  
            <button 
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded transition-colors cursor-pointer" 
            onClick={() => reset()}>Попробовать снова</button>
        </div>
    )
}