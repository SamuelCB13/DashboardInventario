import { BarChart3Icon, CircleCheckIcon, ClockIcon, PackageIcon, ShieldIcon, TrendingUpIcon, UsersRoundIcon, ZapIcon } from "lucide-react";

export interface Caracteristicas {
    id: number;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    icono: React.ComponentType<any>;
    colorIcono: string;
    fondoIcono: string;
    titulo: string;
    despripcion: string;
    border: string;
}

export const caracteristicas: Caracteristicas[] = [
    {
        id: 1,
        icono: BarChart3Icon,
        colorIcono: "text-[#4b85ff]",
        fondoIcono: "bg-[#4b85ff]/10",
        titulo: "Análisis en Tiempo Real",
        despripcion: "Visualiza métricas clave y tendencias de tu inventario con gráficos interactivos actualizados al instante.",
        border: "hover:border-[#4b85ff]",
    },
    {
        id: 2,
        icono: PackageIcon,
        colorIcono: "text-[#00d188]",
        fondoIcono: "bg-[#00d188]/10",
        titulo: "Gestión Completa",
        despripcion: "Añade, edita y elimina productos con facilidad. Organiza tu inventario de forma intuitiva.",
        border: "hover:border-[#00d188]",
    },
    {
        id: 3,
        icono: TrendingUpIcon,
        colorIcono: "text-[#fab700]",
        fondoIcono: "bg-[#fab700]/10",
        titulo: "Alertas Inteligentes",
        despripcion: "Recibe notificaciones automáticas cuando el stock de tus productos esté bajo o agotado.",
        border: "hover:border-[#fab700]",
    },
    {
        id: 4,
        icono: ShieldIcon,
        colorIcono: "text-[#ad4aff]",
        fondoIcono: "bg-[#ad4aff]/10",
        titulo: "Seguridad Avanzada",
        despripcion: "Tus datos están protegidos con encriptación de nivel empresarial y respaldos automáticos.",
        border: "hover:border-[#ad4aff]",
    },
    {
        id: 5,
        icono: BarChart3Icon,
        colorIcono: "text-[#df202e]",
        fondoIcono: "bg-[#df202e]/10",
        titulo: "Reportes Detallados",
        despripcion: "Genera reportes completos sobre movimientos de inventario, ventas y tendencias de productos.        ",
        border: "hover:border-[#df202e]",
    },
    {
        id: 6,
        icono: BarChart3Icon,
        colorIcono: "text-[#4b85ff]",
        fondoIcono: "bg-[#4b85ff]/10",
        titulo: "Multi-almacén",
        despripcion: "Gestiona múltiples almacenes y ubicaciones desde una sola plataforma centralizada.",
        border: "hover:border-[#4b85ff]",
    },
];

export interface Beneficios {
    id: number;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    icono: React.ComponentType<any>;
    colorIcono: string;
    fondoIcono: string;
    titulo: string;
    despripcion: string;
}

export const beneficios: Beneficios[] = [
    {
        id: 1,
        icono: CircleCheckIcon,
        colorIcono: "text-[#fab700]",
        fondoIcono: "bg-[#fab700]/10",
        titulo: "Ahorra tiempo valioso",
        despripcion: "Automatiza tareas repetitivas y reduce el tiempo de gestión de inventario en un 70%. Dedica más tiempo a hacer crecer tu negocio.",
    },
    {
        id: 2,
        icono: ZapIcon,
        colorIcono: "text-[#4b85ff]",
        fondoIcono: "bg-[#4b85ff]/10",
        titulo: "Decisiones más rápidas",
        despripcion: "Accede a información actualizada al instante. Toma decisiones informadas basadas en datos reales y mejora la eficiencia operativa de tu equipo.",
    },
    {
        id: 3,
        icono: UsersRoundIcon,
        colorIcono: "text-[#00d188]",
        fondoIcono: "bg-[#00d188]/10",
        titulo: "Colaboración en equipo",
        despripcion: "Permite que tu equipo trabaje de manera coordinada. Asigna permisos, comparte información y mantén a todos sincronizados en tiempo real.",
    },
    {
        id: 4,
        icono: ClockIcon,
        colorIcono: "text-[#ad4aff]",
        fondoIcono: "bg-[#ad4aff]/10",
        titulo: "Disponible 24/7",
        despripcion: "Accede a tu inventario desde cualquier lugar y en cualquier momento. Nuestra plataforma en la nube está siempre disponible cuando la necesites.",
    },
];

export interface Resultados {
    id: number;
    valor: string;
    colorValor: string;
    titulo: string;
    despripcion: string;
}

export const resultados: Resultados[] = [
    {
        id: 1,
        valor: "70%",
        colorValor: "text-[#4b85ff]",
        titulo: "reducción",
        despripcion: "En tiempo dedicado a tareas administrativas de inventario."
    },
    {
        id: 2,
        valor: "95%",
        colorValor: "text-[#fab700]",
        titulo: "precisión",
        despripcion: "En el control de stock y predicción de necesidades de reabastecimiento."
    },
    {
        id: 3,
        valor: "500+",
        colorValor: "text-[#ad4aff]",
        titulo: "empresas",
        despripcion: "Confían en Esece para gestionar su inventario diariamente."
    },
    {
        id: 4,
        valor: "24/7",
        colorValor: "text-[#00d188]",
        titulo: "soporte",
        despripcion: "Equipo disponible para ayudarte en cualquier momento que lo necesites."
    },
];
