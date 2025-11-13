import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "@pheralb/toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { XIcon } from "lucide-react";
const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
    title: "Dashboard de Inventario Esece | Gestiona, monitorea y visualiza tu inventario de forma fácil y eficaz",
    keywords: ["dashboard", "inventario", "gestion", "monitoreo", "eficiencia"],
    description: "Dashboard de Inventario Esece: Gestiona y monitorea tu inventario de manera eficiente con nuestro dashboard intuitivo y fácil de usar.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es">
            <body className={inter.className}>
                {/* Contenido principal */}
                <div className="flex flex-col flex-1 h-dvh">
                    <Navbar />
                    <main className="flex-1 overflow-y-scroll bg-[#040609]">
                        {children}
                        <Toaster
                            position="bottom-right"
                            toastOptions={{
                                animationOnClose: "swipe",
                                defaultCloseContent: <XIcon />,
                                classNames: {
                                    toast: "toast-dark",
                                }
                            }}
                        />
                        <Footer />
                    </main>
                </div>
            </body>
        </html>
    );
}
