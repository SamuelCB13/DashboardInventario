import { caracteristicas } from "@/app/interfaces";

export default function Characteristics() {
    return (
        <section id="characteristics" className="container max-w-6xl mx-auto px-6 md:px-12 py-14 border-t border-neutral-800 space-y-12">
            <header className="w-full text-center space-y-4">
                <h2 className="text-3xl md:text-4xl text-white font-black text-balance">
                    Todo lo que necesitas para Gestionar tu Inventario
                </h2>
                <p className="text-base md:text-lg text-neutral-600 text-pretty">
                    Herramientas poderosas diseñadas para simplificar tu trabajo diario. ⭐
                </p>
            </header>

            <article className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {caracteristicas.map((item) => (
                    <div key={item.id} className={`p-4 md:p-6 rounded-lg border border-neutral-800 ${item.border} transition-colors`}>
                        <div className={`size-10 md:size-12 rounded-lg ${item.fondoIcono} flex items-center justify-center mb-4`}>
                            {<item.icono className={`size-5 md:size-6 ${item.colorIcono}`} aria-hidden="true" />}
                        </div>
                        <h3 className="text-lg md:text-xl font-semibold mb-2 text-white">{item.titulo}</h3>
                        <p className="text-neutral-500 leading-relaxed text-sm md:text-base">
                            {item.despripcion}
                        </p>
                    </div>
                ))}
            </article>
        </section>
    )
}
