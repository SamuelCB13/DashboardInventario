"use client";

import { useEffect } from "react";
import { toast } from "@pheralb/toast";
import Hero from "@/components/Hero";
import Characteristics from "@/components/Characteristics";
import Benefits from "@/components/Benefits";

export default function Home() {
    useEffect(() => {
        toast.default({
            text: "¡Bienvenidxs a Esece! ✨",
            description: "Genera y verifica la seguridad de tus contraseñas ahora mismo. 🔐",
            icon: "🎉",
        });
    }, []);

    return (
        <section>
            <Hero />
            <Characteristics />
            <Benefits />
        </section>
    );
}
