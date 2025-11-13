import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { beneficios, resultados } from "@/app/interfaces";

export default function Benefits() {
    return (
        <section id="benefits" className="container max-w-6xl mx-auto px-6 md:px-12 py-14 border-t border-neutral-800 space-y-10 md:space-y-12">
            <header className="w-full text-center space-y-4">
                <h2 className="text-3xl md:text-4xl text-white font-black text-balance">
                    Por qué elegir el Dashboard de Esece
                </h2>
                <p className="text-base md:text-lg text-neutral-600 text-pretty">
                    Descubre cómo nuestra plataforma puede transformar la gestión de tu negocio. 🚀
                </p>
            </header>

            <article className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4 md:space-y-8">
                    {beneficios.map((item) => (
                        <div key={item.id} className="flex items-start gap-4">
                            <div className={`size-8 md:size-10 rounded-lg ${item.fondoIcono} flex items-center justify-center shrink-0`}>
                                {<item.icono className={`size-4 md:size-5 ${item.colorIcono}`} aria-hidden="true" />}
                            </div>
                            <div>
                                <h3 className="text-lg md:text-xl font-semibold mb-2 text-white">{item.titulo}</h3>
                                <p className="text-neutral-500 leading-relaxed text-sm md:text-base">
                                    {item.despripcion}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="p-4 md:p-6 rounded-2xl bg-linear-to-br from-[#4b85ff]/10 to-[#00d188]/10 border border-[#4b85ff]/20 space-y-8">
                    <h3 className="text-xl md:text-2xl font-bold text-balance text-white">Resultados comprobados</h3>
                    <div className="space-y-4 md:space-y-6">
                        {resultados.map((item) => (
                            <div key={item.id} className="border-t border-neutral-800 pt-5">
                                <div className="flex items-end gap-2 mb-2">
                                    <span className={`text-4xl font-bold ${item.colorValor}`}>{item.valor}</span>
                                    <h4 className="text-neutral-400 pb-1">{item.titulo}</h4>
                                </div>
                                <p className="text-xs md:text-sm text-neutral-400">
                                    {item.despripcion}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </article>

            <footer className="text-center space-y-8 p-12 rounded-2xl bg-linear-to-br from-[#4b85ff]/10 to-[#00d188]/10 border border-[#4b85ff]/20 max-w-6xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold text-balance text-white">Comienza a optimizar tu inventario hoy</h2>
                <p className="text-base md:text-lg text-neutral-500 text-pretty">
                    Únete a cientos de empresas que ya están mejorando su gestión de inventario con nuestra plataforma.
                </p>
                <footer className="flex items-center justify-center">
                    <Link href="/dashboard" className="flex items-center justify-center gap-2 bg-blue-700 text-white hover:bg-blue-950 transition duration-200 px-4 py-3 rounded-lg font-semibold text-sm xl:text-base">
                        Explorar Dashboard
                        <ArrowRightIcon className="size-3 md:size-4" />
                    </Link>
                </footer>
            </footer>
        </section>
    )
}
