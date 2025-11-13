import { ArrowRightIcon, TrendingUpIcon } from "lucide-react";
import Link from "next/link";

export default function Hero() {
    return (
        <section className="flex flex-col justify-center space-y-8 sm:space-y-14 xl:space-y-32 xl:h-[93dvh] p-5 sm:p-8 animate-fadeIn">
            <article className="max-w-6xl mx-auto text-center space-y-4 md:space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#030320] border border-blue-950 text-xs md:text-sm text-blue-400">
                    <TrendingUpIcon className="size-3 md:size-4" />
                    <span>Gestión de inventario en tiempo real</span>
                </div>

                <h1 className="text-5xl md:text-6xl 2xl:text-7xl font-black text-balance leading-tight text-white">
                    Controla tu inventario <span className="text-blue-700">con facilidad y eficiencia</span>
                </h1>

                <p className="text-base md:text-lg xl:text-xl text-neutral-500 max-w-2xl mx-auto text-pretty leading-relaxed">
                    La plataforma definitiva para gestionar tu inventario de manera eficiente. Visualiza, controla y optimiza
                    tus productos en tiempo real.
                </p>

                <div className="flex items-center justify-center gap-4 pt-4">
                    <Link href="/dashboard" className="flex items-center gap-2 bg-blue-700 text-white hover:bg-blue-950 transition duration-200 px-4 py-3 rounded-lg font-semibold text-sm xl:text-base">
                        Ver Dashboard
                        <ArrowRightIcon className="size-3 md:size-4" />
                    </Link>
                    <Link href="/login" className="flex items-center gap-2 bg-neutral-950 text-white border border-neutral-800 hover:bg-neutral-800 transition-colors duration-200 px-4 py-3 rounded-lg font-semibold text-sm xl:text-base">
                        Iniciar Sesión
                    </Link>
                </div>
            </article>
            <article className="max-w-4xl mx-auto text-center space-y-4 md:space-y-6">
                <div className="flex flex-col lg:flex-row items-center text-neutral-500">
                    <h2 className="font-bold text-blue-700 text-xl md:text-2xl mr-2">¿Qué hay en Esece?</h2>
                    <p className="text-base xl:text-lg">Todo lo que necesitas para gestionar tu inventario.</p>
                </div>
            </article>
        </section>
    )
}
