/**
 * Home Page — Cosmos Explorer
 * Design: "Nebulosa Profunda" — Space Age Futurism
 * Sections: Hero, Sistema Solar, Nebulosas, Galaxias, Datos Cósmicos, Artículos, Newsletter, Footer
 * AdSense: pub-2822623923882488
 */
import { useEffect, useRef, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { StarField } from "@/components/StarField";
import { AdSense } from "@/components/AdSense";
import {
  Telescope,
  Orbit,
  Star,
  Atom,
  Zap,
  Globe,
  ChevronDown,
  ExternalLink,
  Calendar,
  Clock,
  ArrowRight,
  Sparkles,
  BookOpen,
  Mail,
} from "lucide-react";

/* ─── Data ─────────────────────────────────────────────────── */
const planets = [
  {
    name: "Mercurio",
    distance: "57.9 M km",
    diameter: "4,879 km",
    moons: 0,
    color: "#b5b5b5",
    description:
      "El planeta más pequeño y cercano al Sol. Su superficie está cubierta de cráteres y experimenta temperaturas extremas de -180°C a 430°C.",
    fact: "Un año en Mercurio dura solo 88 días terrestres.",
    image: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=400&q=80",
  },
  {
    name: "Venus",
    distance: "108.2 M km",
    diameter: "12,104 km",
    moons: 0,
    color: "#e8c97e",
    description:
      "El planeta más caliente del sistema solar con 465°C en promedio. Su atmósfera densa de CO₂ crea un efecto invernadero extremo.",
    fact: "Venus gira en dirección opuesta a la mayoría de los planetas.",
    image: "https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?w=400&q=80",
  },
  {
    name: "Tierra",
    distance: "149.6 M km",
    diameter: "12,742 km",
    moons: 1,
    color: "#4fa3e0",
    description:
      "Nuestro hogar cósmico. El único planeta conocido con vida, agua líquida en superficie y una atmósfera que protege la vida.",
    fact: "La Tierra tiene 4.543 mil millones de años de antigüedad.",
    image: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=400&q=80",
  },
  {
    name: "Marte",
    distance: "227.9 M km",
    diameter: "6,779 km",
    moons: 2,
    color: "#c1440e",
    description:
      "El Planeta Rojo alberga el volcán más alto del sistema solar: el Monte Olimpo (21 km). Objetivo principal de exploración humana.",
    fact: "Un día en Marte dura 24 horas y 37 minutos.",
    image: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=400&q=80",
  },
  {
    name: "Júpiter",
    distance: "778.5 M km",
    diameter: "139,820 km",
    moons: 95,
    color: "#c88b3a",
    description:
      "El gigante gaseoso más grande del sistema solar. Su Gran Mancha Roja es una tormenta que lleva más de 350 años activa.",
    fact: "Júpiter tiene más de 2.5 veces la masa de todos los demás planetas juntos.",
    image: "https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?w=400&q=80",
  },
  {
    name: "Saturno",
    distance: "1,432 M km",
    diameter: "116,460 km",
    moons: 146,
    color: "#e4d191",
    description:
      "Famoso por sus espectaculares anillos de hielo y roca. Es tan poco denso que flotaría en agua si hubiera un océano suficientemente grande.",
    fact: "Los anillos de Saturno tienen 282,000 km de diámetro pero solo 1 km de grosor.",
    image: "/manus-storage/saturn-planet_839aca3e.jpg",
  },
  {
    name: "Urano",
    distance: "2,867 M km",
    diameter: "50,724 km",
    moons: 28,
    color: "#7de8e8",
    description:
      "El gigante de hielo que gira de lado. Su eje de rotación está inclinado 98° respecto a su órbita, causando estaciones extremas.",
    fact: "Urano tiene las temperaturas más frías del sistema solar: -224°C.",
    image: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=400&q=80",
  },
  {
    name: "Neptuno",
    distance: "4,515 M km",
    diameter: "49,244 km",
    moons: 16,
    color: "#4b70dd",
    description:
      "El planeta más lejano del sistema solar. Sus vientos son los más rápidos del sistema solar, alcanzando 2,100 km/h.",
    fact: "Neptuno tarda 165 años terrestres en completar una órbita alrededor del Sol.",
    image: "https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?w=400&q=80",
  },
];

const nebulae = [
  {
    name: "Nebulosa del Cangrejo",
    type: "Remanente de supernova",
    distance: "6,500 años luz",
    size: "11 años luz",
    color: "from-cyan-500 to-emerald-500",
    description:
      "Resultado de la supernova SN 1054 observada en 1054 d.C. En su centro hay un púlsar que gira 30 veces por segundo.",
    image: "/home/ubuntu/upload/search_images/LsTCLc9KdYvq.jpg",
    imageUrl: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=600&q=80",
  },
  {
    name: "Nebulosa del Águila",
    type: "Nebulosa de emisión",
    distance: "7,000 años luz",
    size: "70 años luz",
    color: "from-amber-500 to-red-500",
    description:
      'Famosa por los "Pilares de la Creación", columnas de gas y polvo donde se forman nuevas estrellas. Fotografiada por el Hubble en 1995.',
    imageUrl: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600&q=80",
  },
  {
    name: "Nebulosa de Orión",
    type: "Nebulosa de reflexión y emisión",
    distance: "1,344 años luz",
    size: "24 años luz",
    color: "from-violet-500 to-pink-500",
    description:
      "La nebulosa más estudiada del cielo. Visible a simple vista como una mancha difusa en la espada de Orión. Cuna de nuevas estrellas.",
    imageUrl: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=600&q=80",
  },
  {
    name: "Nebulosa de la Hélice",
    type: "Nebulosa planetaria",
    distance: "650 años luz",
    size: "2.87 años luz",
    color: "from-blue-500 to-cyan-400",
    description:
      "Apodada el \"Ojo de Dios\", es la nebulosa planetaria más cercana a la Tierra. Formada por una estrella moribunda similar al Sol.",
    imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80",
  },
];

const cosmicFacts = [
  {
    icon: <Star className="w-6 h-6" />,
    value: "2 × 10²³",
    label: "Estrellas en el universo observable",
    color: "oklch(0.82 0.16 75)",
    detail: "Más que todos los granos de arena en todas las playas de la Tierra",
  },
  {
    icon: <Globe className="w-6 h-6" />,
    value: "13,800",
    label: "Millones de años de edad del universo",
    color: "oklch(0.75 0.18 195)",
    detail: "El Big Bang ocurrió hace 13.8 mil millones de años",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    value: "299,792",
    label: "km/s — Velocidad de la luz",
    color: "oklch(0.55 0.22 295)",
    detail: "La luz tarda 8 minutos en llegar del Sol a la Tierra",
  },
  {
    icon: <Orbit className="w-6 h-6" />,
    value: "100,000",
    label: "Años luz de diámetro de la Vía Láctea",
    color: "oklch(0.72 0.18 160)",
    detail: "Nuestra galaxia contiene entre 100 y 400 mil millones de estrellas",
  },
  {
    icon: <Atom className="w-6 h-6" />,
    value: "4.9%",
    label: "Materia ordinaria en el universo",
    color: "oklch(0.82 0.16 75)",
    detail: "El 95% restante es materia oscura (27%) y energía oscura (68%)",
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    value: "2 × 10¹¹",
    label: "Galaxias en el universo observable",
    color: "oklch(0.75 0.18 195)",
    detail: "Cada galaxia contiene miles de millones de estrellas",
  },
];

const articles = [
  {
    title: "El Telescopio James Webb y sus Descubrimientos más Impactantes",
    excerpt:
      "Desde su lanzamiento en 2021, el JWST ha revolucionado nuestra comprensión del universo temprano, revelando galaxias que existían apenas 300 millones de años después del Big Bang.",
    category: "Tecnología Espacial",
    date: "15 Jun 2026",
    readTime: "8 min",
    image: "/manus-storage/jwst-deep-field_7adedad1.jpg",
    color: "oklch(0.75 0.18 195)",
  },
  {
    title: "¿Existe Vida en Europa, la Luna de Júpiter?",
    excerpt:
      "Bajo la corteza helada de Europa se esconde un océano de agua líquida más profundo que todos los océanos de la Tierra juntos. Las misiones futuras buscarán señales de vida.",
    category: "Astrobiología",
    date: "8 Jun 2026",
    readTime: "6 min",
    image: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=600&q=80",
    color: "oklch(0.82 0.16 75)",
  },
  {
    title: "Agujeros Negros: Los Monstruos que Doblan el Espacio-Tiempo",
    excerpt:
      "La primera imagen de un agujero negro, M87*, capturada en 2019 por el Event Horizon Telescope confirmó décadas de teoría relativista. Ahora sabemos que son más comunes de lo que creíamos.",
    category: "Astrofísica",
    date: "1 Jun 2026",
    readTime: "10 min",
    image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=600&q=80",
    color: "oklch(0.55 0.22 295)",
  },
];

/* ─── Intersection Observer Hook ───────────────────────────── */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

/* ─── Sub-components ────────────────────────────────────────── */
function SectionTitle({ label, title, subtitle, align = "center" }: { label: string; title: string; subtitle?: string; align?: "center" | "left" }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className={`mb-16 ${align === "center" ? "text-center" : "text-left"}`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(24px)",
        transition: "opacity 0.7s cubic-bezier(0.23,1,0.32,1), transform 0.7s cubic-bezier(0.23,1,0.32,1)",
      }}
    >
      <div
        className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono-space tracking-widest uppercase mb-4`}
        style={{
          background: "oklch(0.75 0.18 195 / 0.1)",
          border: "1px solid oklch(0.75 0.18 195 / 0.3)",
          color: "oklch(0.75 0.18 195)",
        }}
      >
        {/* Orbital ring motif */}
        <span className="relative w-3 h-3 flex items-center justify-center">
          <span className="w-1.5 h-1.5 rounded-full bg-current" />
          <span
            className="absolute inset-0 rounded-full border"
            style={{ borderColor: "oklch(0.75 0.18 195 / 0.5)", animation: "orbit-ring 6s linear infinite" }}
          />
        </span>
        {label}
      </div>
      <h2
        className="font-display font-bold text-4xl lg:text-6xl mb-4 leading-tight"
        style={{ color: "oklch(0.92 0.01 265)" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-lg leading-relaxed ${align === "center" ? "max-w-2xl mx-auto" : "max-w-xl"}`}
          style={{ color: "oklch(0.65 0.04 265)" }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

function PlanetCard({ planet, index }: { planet: (typeof planets)[0]; index: number }) {
  const { ref, inView } = useInView(0.1);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      className="relative rounded-xl overflow-hidden cursor-pointer"
      style={{
        opacity: inView ? 1 : 0,
        transform: hovered && inView ? "translateY(-4px) scale(1.02)" : inView ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.6s cubic-bezier(0.23,1,0.32,1) ${index * 60}ms, transform 0.4s cubic-bezier(0.23,1,0.32,1)`,
        background: "oklch(0.10 0.018 265)",
        border: hovered
          ? `1px solid ${planet.color}60`
          : "1px solid oklch(1 0 0 / 0.08)",
        boxShadow: hovered ? `0 0 30px ${planet.color}25, 0 8px 32px oklch(0 0 0 / 0.4)` : "0 4px 16px oklch(0 0 0 / 0.3)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Planet image */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={planet.image}
          alt={planet.name}
          className="w-full h-full object-cover transition-transform duration-500"
          style={{ transform: hovered ? "scale(1.08)" : "scale(1)" }}
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400&q=80`;
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, oklch(0.10 0.018 265) 0%, transparent 60%)`,
          }}
        />
        {/* Planet color dot */}
        <div
          className="absolute top-3 right-3 w-4 h-4 rounded-full"
          style={{ background: planet.color, boxShadow: `0 0 12px ${planet.color}80` }}
        />
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Coord header */}
        <div className="flex items-center justify-between mb-2">
          <h3
            className="font-display font-bold text-xl"
            style={{ color: "oklch(0.92 0.01 265)" }}
          >
            {planet.name}
          </h3>
          <span
            className="font-mono-space text-xs px-2 py-0.5 rounded"
            style={{
              background: `${planet.color}18`,
              color: planet.color,
              border: `1px solid ${planet.color}35`,
            }}
          >
            P-{String(planets.findIndex(p => p.name === planet.name) + 1).padStart(2, "0")}
          </span>
        </div>
        <p
          className="text-sm mb-3 leading-relaxed"
          style={{ color: "oklch(0.65 0.04 265)" }}
        >
          {planet.description}
        </p>

        {/* Stats — instrument readout */}
        <div className="grid grid-cols-3 gap-2 mb-3">
          {[
            { label: "Distancia", value: planet.distance },
            { label: "Diámetro", value: planet.diameter },
            { label: "Lunas", value: planet.moons.toString() },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-2 rounded-lg obs-panel"
              style={{
                background: "oklch(0.13 0.02 265)",
                border: `1px solid ${planet.color}20`,
              }}
            >
              <div
                className="font-mono-space text-xs font-bold"
                style={{ color: planet.color }}
              >
                {stat.value}
              </div>
              <div className="coord-label mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Fact */}
        <div
          className="text-xs px-3 py-2 rounded-lg flex items-start gap-2"
          style={{
            background: `${planet.color}10`,
            border: `1px solid ${planet.color}25`,
            color: "oklch(0.75 0.04 265)",
          }}
        >
          <span style={{ color: planet.color, flexShrink: 0 }}>◈</span>
          <span className="font-mono-space text-xs" style={{ color: "oklch(0.68 0.04 265)" }}>{planet.fact}</span>
        </div>
      </div>
    </div>
  );
}

function NebulaCard({ nebula, index }: { nebula: (typeof nebulae)[0]; index: number }) {
  const { ref, inView } = useInView(0.1);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      className="relative rounded-2xl overflow-hidden"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? (hovered ? "translateY(-6px)" : "translateY(0)") : "translateY(32px)",
        transition: `opacity 0.6s cubic-bezier(0.23,1,0.32,1) ${index * 80}ms, transform 0.4s cubic-bezier(0.23,1,0.32,1)`,
        border: "1px solid oklch(1 0 0 / 0.1)",
        boxShadow: hovered ? "0 16px 48px oklch(0 0 0 / 0.5)" : "0 4px 16px oklch(0 0 0 / 0.3)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={nebula.imageUrl}
          alt={nebula.name}
          className="w-full h-full object-cover transition-transform duration-700"
          style={{ transform: hovered ? "scale(1.1)" : "scale(1)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to top, oklch(0.08 0.015 265) 0%, oklch(0.08 0.015 265 / 0.3) 50%, transparent 100%)",
          }}
        />
        <div
          className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-mono-space"
          style={{
            background: "oklch(0.06 0.015 265 / 0.8)",
            border: "1px solid oklch(1 0 0 / 0.15)",
            color: "oklch(0.75 0.18 195)",
          }}
        >
          {nebula.type}
        </div>
      </div>
      <div
        className="p-6"
        style={{ background: "oklch(0.10 0.018 265)" }}
      >
        <h3
          className="font-display font-bold text-xl mb-2"
          style={{ color: "oklch(0.92 0.01 265)" }}
        >
          {nebula.name}
        </h3>
        <p
          className="text-sm mb-4 leading-relaxed"
          style={{ color: "oklch(0.65 0.04 265)" }}
        >
          {nebula.description}
        </p>
        <div className="flex gap-4">
          <div>
            <div
              className="font-mono-space text-xs"
              style={{ color: "oklch(0.55 0.04 265)" }}
            >
              Distancia
            </div>
            <div
              className="font-mono-space text-sm font-bold"
              style={{ color: "oklch(0.82 0.16 75)" }}
            >
              {nebula.distance}
            </div>
          </div>
          <div>
            <div
              className="font-mono-space text-xs"
              style={{ color: "oklch(0.55 0.04 265)" }}
            >
              Tamaño
            </div>
            <div
              className="font-mono-space text-sm font-bold"
              style={{ color: "oklch(0.82 0.16 75)" }}
            >
              {nebula.size}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ArticleCard({ article, index }: { article: (typeof articles)[0]; index: number }) {
  const { ref, inView } = useInView(0.1);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      className="rounded-2xl overflow-hidden cursor-pointer"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? (hovered ? "translateY(-4px)" : "translateY(0)") : "translateY(32px)",
        transition: `opacity 0.6s cubic-bezier(0.23,1,0.32,1) ${index * 80}ms, transform 0.3s cubic-bezier(0.23,1,0.32,1)`,
        background: "oklch(0.10 0.018 265)",
        border: hovered
          ? `1px solid ${article.color}50`
          : "1px solid oklch(1 0 0 / 0.08)",
        boxShadow: hovered ? `0 12px 40px oklch(0 0 0 / 0.4)` : "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500"
          style={{ transform: hovered ? "scale(1.06)" : "scale(1)" }}
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600&q=80";
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to top, oklch(0.10 0.018 265) 0%, transparent 60%)",
          }}
        />
        <div
          className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-mono-space font-bold"
          style={{
            background: `${article.color}20`,
            border: `1px solid ${article.color}50`,
            color: article.color,
          }}
        >
          {article.category}
        </div>
      </div>
      <div className="p-6">
        <h3
          className="font-display font-bold text-lg mb-2 leading-snug"
          style={{ color: "oklch(0.92 0.01 265)" }}
        >
          {article.title}
        </h3>
        <p
          className="text-sm mb-4 leading-relaxed line-clamp-3"
          style={{ color: "oklch(0.65 0.04 265)" }}
        >
          {article.excerpt}
        </p>
        <div className="flex items-center justify-between">
          <div
            className="flex items-center gap-3 text-xs font-mono-space"
            style={{ color: "oklch(0.55 0.04 265)" }}
          >
            <span className="flex items-center gap-1">
              <Calendar size={11} /> {article.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={11} /> {article.readTime}
            </span>
          </div>
          <div
            className="flex items-center gap-1 text-xs font-semibold transition-all duration-200"
            style={{ color: article.color }}
          >
            Leer <ArrowRight size={12} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Page ─────────────────────────────────────────────── */
export default function Home() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <div
      className="min-h-screen"
      style={{ background: "oklch(0.06 0.015 265)", color: "oklch(0.92 0.01 265)" }}
    >
      <Navbar />

      {/* ── HERO ──────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="/manus-storage/hero-nebula_e2282197.jpg"
            alt="Nebulosa del cosmos"
            className="w-full h-full object-cover"
            style={{ opacity: 0.55 }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, oklch(0.06 0.015 265 / 0.3) 0%, oklch(0.06 0.015 265 / 0.5) 60%, oklch(0.06 0.015 265) 100%)",
            }}
          />
        </div>

        {/* Starfield overlay */}
        <StarField count={180} className="z-10" />

        {/* Hero content */}
        <div className="relative z-20 container mx-auto px-4 text-center">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono-space tracking-widest uppercase mb-8"
            style={{
              background: "oklch(0.75 0.18 195 / 0.12)",
              border: "1px solid oklch(0.75 0.18 195 / 0.4)",
              color: "oklch(0.75 0.18 195)",
              animation: "fade-in-up 0.6s cubic-bezier(0.23,1,0.32,1) 0.2s both",
            }}
          >
            <Sparkles size={12} className="animate-pulse" />
            Divulgación Científica · Astronomía
          </div>

          {/* Main headline */}
          <h1
            className="font-display font-bold mb-6 leading-none"
            style={{
              fontSize: "clamp(2.5rem, 8vw, 6rem)",
              color: "oklch(0.96 0.01 265)",
              animation: "fade-in-up 0.7s cubic-bezier(0.23,1,0.32,1) 0.35s both",
            }}
          >
            A{" "}
            <span
              style={{
                color: "oklch(0.75 0.18 195)",
                textShadow:
                  "0 0 30px oklch(0.75 0.18 195 / 0.7), 0 0 60px oklch(0.75 0.18 195 / 0.3)",
              }}
            >
              13,800 millones
            </span>
            <br />
            de años de distancia,
            <br />
            <span style={{ color: "oklch(0.82 0.16 75)" }}>el universo te espera.</span>
          </h1>

          {/* Subtitle */}
          <p
            className="text-lg lg:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{
              color: "oklch(0.72 0.04 265)",
              animation: "fade-in-up 0.7s cubic-bezier(0.23,1,0.32,1) 0.5s both",
            }}
          >
            Explora planetas, nebulosas y galaxias con rigor científico y asombro genuino.
            Desde el Sistema Solar hasta los confines del cosmos observable.
          </p>

          {/* CTA buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            style={{ animation: "fade-in-up 0.7s cubic-bezier(0.23,1,0.32,1) 0.65s both" }}
          >
            <button
              onClick={() => document.querySelector("#sistema-solar")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-display font-semibold text-base transition-all duration-200 hover:scale-105 active:scale-95"
              style={{
                background: "oklch(0.75 0.18 195)",
                color: "oklch(0.06 0.015 265)",
                boxShadow: "0 0 30px oklch(0.75 0.18 195 / 0.5)",
              }}
            >
              <Telescope size={18} />
              Explorar el cosmos →
            </button>
            <button
              onClick={() => document.querySelector("#articulos")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-display font-semibold text-base transition-all duration-200 hover:scale-105 active:scale-95"
              style={{
                background: "oklch(1 0 0 / 0.06)",
                border: "1px solid oklch(1 0 0 / 0.2)",
                color: "oklch(0.92 0.01 265)",
              }}
            >
              <BookOpen size={18} />
              Leer artículos
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
          style={{ animation: "fade-in-up 0.7s cubic-bezier(0.23,1,0.32,1) 1s both" }}
        >
          <span
            className="font-mono-space text-xs tracking-widest uppercase"
            style={{ color: "oklch(0.55 0.04 265)" }}
          >
            Desplaza
          </span>
          <ChevronDown
            size={18}
            style={{ color: "oklch(0.75 0.18 195)", animation: "float-slow 2s ease-in-out infinite" }}
          />
        </div>
      </section>

      {/* ── ORBITAL DIVIDER ────────────────────────────────── */}
      <div className="relative py-4 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(90deg, transparent 0%, oklch(0.75 0.18 195 / 0.06) 50%, transparent 100%)",
          }}
        />
        <div className="container mx-auto px-4 flex items-center gap-4">
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, transparent, oklch(0.75 0.18 195 / 0.3))" }} />
          <div className="flex items-center gap-3">
            <span className="font-mono-space text-xs" style={{ color: "oklch(0.45 0.04 265)" }}>RA 05h 34m</span>
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center orbital-ring"
              style={{ background: "oklch(0.75 0.18 195 / 0.15)", border: "1px solid oklch(0.75 0.18 195 / 0.5)" }}
            >
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: "oklch(0.75 0.18 195)" }} />
            </div>
            <span className="font-mono-space text-xs" style={{ color: "oklch(0.45 0.04 265)" }}>Dec +22° 00'</span>
          </div>
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, oklch(0.75 0.18 195 / 0.3), transparent)" }} />
        </div>
      </div>

      {/* ── ADSENSE — Banner Superior ─────────────────────── */}
      <div className="container mx-auto px-4 py-6">
        <AdSense
          slot="1234567890"
          format="horizontal"
          className="max-w-4xl mx-auto"
          style={{ minHeight: "90px" }}
        />
      </div>

      {/* ── SISTEMA SOLAR ─────────────────────────────────── */}
      <section id="sistema-solar" className="py-24 relative">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 80% 20%, oklch(0.55 0.22 295 / 0.1) 0%, transparent 55%), radial-gradient(ellipse at 10% 80%, oklch(0.75 0.18 195 / 0.06) 0%, transparent 45%)",
          }}
        />
        <div className="container mx-auto px-4">
          {/* Asymmetric header */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-4">
            <div className="lg:max-w-lg">
              <SectionTitle
                label="Sistema Solar"
                title="Los 8 Planetas"
                align="left"
              />
            </div>
            <p
              className="text-base lg:text-lg max-w-sm leading-relaxed lg:mb-16 lg:text-right"
              style={{ color: "oklch(0.65 0.04 265)" }}
            >
              Desde el diminuto Mercurio hasta el lejano Neptuno, cada planeta es un mundo único con sus propias maravillas.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {planets.map((planet, i) => (
              <PlanetCard key={planet.name} planet={planet} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── ADSENSE — Cuadrado Medio ──────────────────────── */}
      <div className="container mx-auto px-4 py-4">
        <AdSense
          slot="0987654321"
          format="rectangle"
          className="max-w-sm mx-auto"
          style={{ minHeight: "250px" }}
        />
      </div>

      {/* ── NEBULOSAS ─────────────────────────────────────── */}
      <section id="nebulosas" className="py-24 bg-nebula-section relative">
        <div className="container mx-auto px-4">
          <SectionTitle
            label="Nebulosas"
            title="Nubes de Luz y Gas"
            subtitle="Las nebulosas son las incubadoras del universo: nubes de gas y polvo donde nacen nuevas estrellas, o los restos de estrellas que murieron."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {nebulae.map((nebula, i) => (
              <NebulaCard key={nebula.name} nebula={nebula} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── GALAXIAS — Milky Way Feature ──────────────────── */}
      <section id="galaxias" className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <SectionTitle
            label="Galaxias"
            title="Islas de Estrellas"
            subtitle="El universo observable contiene más de 200 mil millones de galaxias. Cada una, un cosmos en sí misma."
          />

          {/* Featured: Milky Way */}
          <div
            className="relative rounded-3xl overflow-hidden mb-12"
            style={{ minHeight: "420px" }}
          >
            <img
              src="/manus-storage/milky-way_385ddced.jpg"
              alt="Vía Láctea"
              className="w-full h-full object-cover absolute inset-0"
              style={{ minHeight: "420px" }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, oklch(0.06 0.015 265 / 0.9) 0%, oklch(0.06 0.015 265 / 0.5) 50%, transparent 100%)",
              }}
            />
            <div className="relative z-10 p-10 lg:p-16 max-w-xl">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono-space tracking-widest uppercase mb-6"
                style={{
                  background: "oklch(0.82 0.16 75 / 0.15)",
                  border: "1px solid oklch(0.82 0.16 75 / 0.4)",
                  color: "oklch(0.82 0.16 75)",
                }}
              >
                Nuestra Galaxia
              </div>
              <h3
                className="font-display font-bold text-4xl lg:text-5xl mb-4"
                style={{ color: "oklch(0.96 0.01 265)" }}
              >
                La Vía Láctea
              </h3>
              <p
                className="text-base lg:text-lg mb-6 leading-relaxed"
                style={{ color: "oklch(0.75 0.04 265)" }}
              >
                Nuestra galaxia espiral barrada tiene entre 100,000 y 200,000 años luz de diámetro
                y contiene entre 100 y 400 mil millones de estrellas. El Sol se encuentra a unos
                26,000 años luz del centro galáctico, en el Brazo de Orión.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Diámetro", value: "100,000 al" },
                  { label: "Estrellas", value: "~300 mil M" },
                  { label: "Edad", value: "13.6 Ga" },
                ].map((s) => (
                  <div key={s.label}>
                    <div
                      className="font-mono-space text-sm font-bold"
                      style={{ color: "oklch(0.82 0.16 75)" }}
                    >
                      {s.value}
                    </div>
                    <div
                      className="font-mono-space text-xs"
                      style={{ color: "oklch(0.55 0.04 265)" }}
                    >
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Galaxy types grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                type: "Galaxias Espirales",
                pct: "72%",
                desc: "Las más comunes. Tienen brazos espirales con regiones activas de formación estelar. La Vía Láctea y Andrómeda son ejemplos.",
                color: "oklch(0.75 0.18 195)",
                icon: "🌀",
              },
              {
                type: "Galaxias Elípticas",
                pct: "20%",
                desc: "Forma esférica o elipsoidal, con estrellas viejas y poca formación estelar activa. Pueden ser las más grandes del universo.",
                color: "oklch(0.82 0.16 75)",
                icon: "⭕",
              },
              {
                type: "Galaxias Irregulares",
                pct: "8%",
                desc: "Sin forma definida, generalmente resultado de colisiones galácticas. Las Nubes de Magallanes son ejemplos cercanos.",
                color: "oklch(0.55 0.22 295)",
                icon: "✨",
              },
            ].map((g, i) => {
              const { ref, inView } = useInView(0.1);
              return (
                <div
                  key={g.type}
                  ref={ref}
                  className="p-6 rounded-2xl"
                  style={{
                    background: "oklch(0.10 0.018 265)",
                    border: `1px solid ${g.color}25`,
                    opacity: inView ? 1 : 0,
                    transform: inView ? "translateY(0)" : "translateY(24px)",
                    transition: `opacity 0.6s cubic-bezier(0.23,1,0.32,1) ${i * 100}ms, transform 0.6s cubic-bezier(0.23,1,0.32,1) ${i * 100}ms`,
                  }}
                >
                  <div className="text-3xl mb-3">{g.icon}</div>
                  <div
                    className="font-mono-space text-2xl font-bold mb-1"
                    style={{ color: g.color }}
                  >
                    {g.pct}
                  </div>
                  <h4
                    className="font-display font-bold text-lg mb-2"
                    style={{ color: "oklch(0.92 0.01 265)" }}
                  >
                    {g.type}
                  </h4>
                  <p className="text-sm leading-relaxed" style={{ color: "oklch(0.65 0.04 265)" }}>
                    {g.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── DATOS CÓSMICOS ────────────────────────────────── */}
      <section id="datos" className="py-24 bg-nebula-alt relative overflow-hidden">
        {/* Background orbital rings motif */}
        <div
          className="absolute right-0 top-1/2 pointer-events-none"
          style={{
            width: "500px", height: "500px",
            border: "1px solid oklch(0.75 0.18 195 / 0.08)",
            borderRadius: "50%",
            transform: "translate(45%, -50%)",
          }}
        />
        <div
          className="absolute right-0 top-1/2 pointer-events-none"
          style={{
            width: "320px", height: "320px",
            border: "1px solid oklch(0.75 0.18 195 / 0.05)",
            borderRadius: "50%",
            transform: "translate(45%, -50%)",
          }}
        />
        <div className="container mx-auto px-4">
          {/* Asymmetric header */}
          <div className="flex flex-col lg:flex-row gap-12 mb-16 items-start">
            <div className="lg:w-2/5">
              <SectionTitle
                label="Datos Cósmicos"
                title="El Universo en Números"
                align="left"
              />
              <p className="text-base leading-relaxed" style={{ color: "oklch(0.65 0.04 265)" }}>
                Cifras que desafían la imaginación humana. El cosmos opera en escalas que nuestra mente apenas puede concebir.
              </p>
            </div>
            {/* Monument symbol */}
            <div className="lg:flex-1 flex items-center justify-center lg:justify-end">
              <div className="text-center select-none">
                <div
                  className="font-display font-bold leading-none"
                  style={{
                    fontSize: "clamp(6rem, 18vw, 12rem)",
                    color: "oklch(0.75 0.18 195 / 0.1)",
                    textShadow: "0 0 100px oklch(0.75 0.18 195 / 0.15)",
                    letterSpacing: "-0.04em",
                  }}
                >
                  ∞
                </div>
                <div className="font-mono-space text-xs tracking-widest" style={{ color: "oklch(0.4 0.04 265)" }}>
                  UNIVERSO OBSERVABLE
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cosmicFacts.map((fact, i) => {
              const { ref, inView } = useInView(0.1);
              return (
                <div
                  key={fact.label}
                  ref={ref}
                  className="p-6 rounded-2xl relative overflow-hidden obs-panel scan-hover"
                  style={{
                    background: "oklch(0.10 0.018 265)",
                    border: `1px solid ${fact.color}20`,
                    opacity: inView ? 1 : 0,
                    transform: inView ? "translateY(0)" : "translateY(24px)",
                    transition: `opacity 0.6s cubic-bezier(0.23,1,0.32,1) ${i * 70}ms, transform 0.6s cubic-bezier(0.23,1,0.32,1) ${i * 70}ms`,
                  }}
                >
                  <div
                    className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none"
                    style={{
                      background: `radial-gradient(circle, ${fact.color}12 0%, transparent 70%)`,
                      transform: "translate(30%, -30%)",
                    }}
                  />
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{
                        background: `${fact.color}15`,
                        border: `1px solid ${fact.color}30`,
                        color: fact.color,
                      }}
                    >
                      {fact.icon}
                    </div>
                    <span className="coord-label">OBS-{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div
                    className="font-mono-space font-bold mb-1"
                    style={{ color: fact.color, fontSize: "clamp(1.4rem, 2.5vw, 1.9rem)" }}
                  >
                    {fact.value}
                  </div>
                  <div
                    className="font-display font-semibold text-sm mb-2"
                    style={{ color: "oklch(0.85 0.01 265)" }}
                  >
                    {fact.label}
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: "oklch(0.55 0.04 265)" }}>
                    {fact.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── ADSENSE — Lateral / In-content ────────────────── */}
      <div className="container mx-auto px-4 py-6">
        <AdSense
          slot="1122334455"
          format="auto"
          className="max-w-3xl mx-auto"
          style={{ minHeight: "120px" }}
        />
      </div>

      {/* ── ARTÍCULOS ─────────────────────────────────────── */}
      <section id="articulos" className="py-24 relative">
        <div className="container mx-auto px-4">
          <SectionTitle
            label="Artículos"
            title="Últimas Noticias del Cosmos"
            subtitle="Los descubrimientos más recientes de la astronomía y la exploración espacial, explicados con claridad."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {articles.map((article, i) => (
              <ArticleCard key={article.title} article={article} index={i} />
            ))}
          </div>
          <div className="text-center mt-12">
            <button
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-display font-semibold text-sm transition-all duration-200 hover:scale-105 active:scale-95"
              style={{
                background: "oklch(1 0 0 / 0.06)",
                border: "1px solid oklch(1 0 0 / 0.15)",
                color: "oklch(0.85 0.04 265)",
              }}
            >
              Ver todos los artículos <ExternalLink size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* ── JWST FEATURE SECTION ──────────────────────────── */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div
            className="relative rounded-3xl overflow-hidden"
            style={{ minHeight: "500px" }}
          >
            <img
              src="/manus-storage/jwst-deep-field_7adedad1.jpg"
              alt="James Webb Deep Field"
              className="w-full h-full object-cover absolute inset-0"
              style={{ minHeight: "500px", opacity: 0.6 }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at center, oklch(0.06 0.015 265 / 0.4) 0%, oklch(0.06 0.015 265 / 0.85) 100%)",
              }}
            />
            <div className="relative z-10 flex flex-col items-center justify-center text-center p-10 lg:p-20 min-h-[500px]">
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono-space tracking-widest uppercase mb-6"
                style={{
                  background: "oklch(0.82 0.16 75 / 0.15)",
                  border: "1px solid oklch(0.82 0.16 75 / 0.4)",
                  color: "oklch(0.82 0.16 75)",
                }}
              >
                <Sparkles size={11} />
                Telescopio James Webb
              </div>
              <h2
                className="font-display font-bold text-4xl lg:text-6xl mb-6 max-w-3xl leading-tight"
                style={{ color: "oklch(0.96 0.01 265)" }}
              >
                Cada punto de luz es{" "}
                <span style={{ color: "oklch(0.82 0.16 75)" }}>una galaxia entera</span>
              </h2>
              <p
                className="text-lg max-w-2xl leading-relaxed mb-8"
                style={{ color: "oklch(0.72 0.04 265)" }}
              >
                El campo profundo del JWST captura miles de galaxias en una región del cielo del
                tamaño de un grano de arena sostenido a un brazo de distancia. Algunas de estas
                galaxias existieron cuando el universo tenía solo 300 millones de años.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                {[
                  { label: "Galaxias visibles", value: "~45,000" },
                  { label: "Distancia máxima", value: "13.5 Ga" },
                  { label: "Área del cielo", value: "0.001°²" },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <div
                      className="font-mono-space text-2xl font-bold"
                      style={{ color: "oklch(0.82 0.16 75)" }}
                    >
                      {s.value}
                    </div>
                    <div
                      className="font-mono-space text-xs"
                      style={{ color: "oklch(0.55 0.04 265)" }}
                    >
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ────────────────────────────────────── */}
      <section id="newsletter" className="py-24 bg-nebula-section relative">
        <div className="container mx-auto px-4">
          <div
            className="max-w-2xl mx-auto text-center p-10 lg:p-14 rounded-3xl"
            style={{
              background: "oklch(0.10 0.018 265)",
              border: "1px solid oklch(0.75 0.18 195 / 0.2)",
              boxShadow: "0 0 60px oklch(0.75 0.18 195 / 0.08)",
            }}
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
              style={{
                background: "oklch(0.75 0.18 195 / 0.15)",
                border: "1px solid oklch(0.75 0.18 195 / 0.4)",
                color: "oklch(0.75 0.18 195)",
                boxShadow: "0 0 24px oklch(0.75 0.18 195 / 0.3)",
              }}
            >
              <Mail size={28} />
            </div>
            <h2
              className="font-display font-bold text-3xl lg:text-4xl mb-3"
              style={{ color: "oklch(0.92 0.01 265)" }}
            >
              El universo en tu bandeja
            </h2>
            <p
              className="text-base mb-8 leading-relaxed"
              style={{ color: "oklch(0.65 0.04 265)" }}
            >
              Recibe cada semana los descubrimientos más fascinantes del cosmos, explicados
              con claridad y sin perder el asombro.
            </p>
            {subscribed ? (
              <div
                className="flex items-center justify-center gap-2 text-base font-display font-semibold"
                style={{ color: "oklch(0.75 0.18 195)" }}
              >
                <Sparkles size={18} />
                ¡Bienvenido al cosmos! Revisa tu correo.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  required
                  className="flex-1 px-5 py-3 rounded-full text-sm outline-none transition-all duration-200"
                  style={{
                    background: "oklch(0.13 0.02 265)",
                    border: "1px solid oklch(1 0 0 / 0.12)",
                    color: "oklch(0.92 0.01 265)",
                  }}
                  onFocus={(e) => {
                    (e.target as HTMLInputElement).style.borderColor = "oklch(0.75 0.18 195 / 0.5)";
                  }}
                  onBlur={(e) => {
                    (e.target as HTMLInputElement).style.borderColor = "oklch(1 0 0 / 0.12)";
                  }}
                />
                <button
                  type="submit"
                  className="px-8 py-3 rounded-full font-display font-semibold text-sm transition-all duration-200 hover:scale-105 active:scale-95 whitespace-nowrap"
                  style={{
                    background: "oklch(0.75 0.18 195)",
                    color: "oklch(0.06 0.015 265)",
                    boxShadow: "0 0 20px oklch(0.75 0.18 195 / 0.4)",
                  }}
                >
                  Suscribirme →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────── */}
      <footer
        className="py-12 relative"
        style={{
          background: "oklch(0.05 0.012 265)",
          borderTop: "1px solid oklch(1 0 0 / 0.08)",
        }}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-9 h-9 flex items-center justify-center rounded-full"
                  style={{
                    background: "oklch(0.75 0.18 195 / 0.15)",
                    border: "1px solid oklch(0.75 0.18 195 / 0.4)",
                  }}
                >
                  <Telescope size={16} style={{ color: "oklch(0.75 0.18 195)" }} />
                </div>
                <div>
                  <span
                    className="font-display font-bold text-lg leading-none block"
                    style={{ color: "oklch(0.92 0.01 265)" }}
                  >
                    Cosmos Explorer
                  </span>
                  <span
                    className="font-mono-space text-xs leading-none tracking-widest"
                    style={{ color: "oklch(0.75 0.18 195)" }}
                  >
                    DIVULGACIÓN CIENTÍFICA
                  </span>
                </div>
              </div>
              <p
                className="text-sm leading-relaxed max-w-xs"
                style={{ color: "oklch(0.55 0.04 265)" }}
              >
                Acercando el universo a todos. Ciencia rigurosa con asombro genuino, desde el
                Sistema Solar hasta los confines del cosmos observable.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4
                className="font-display font-semibold text-sm mb-4 uppercase tracking-wider"
                style={{ color: "oklch(0.75 0.18 195)" }}
              >
                Explorar
              </h4>
              <ul className="space-y-2">
                {["Sistema Solar", "Nebulosas", "Galaxias", "Datos Cósmicos", "Artículos"].map(
                  (item) => (
                    <li key={item}>
                      <button
                        className="text-sm transition-colors duration-200 hover:text-white"
                        style={{ color: "oklch(0.55 0.04 265)" }}
                        onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "oklch(0.92 0.01 265)")}
                        onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "oklch(0.55 0.04 265)")}
                      >
                        {item}
                      </button>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4
                className="font-display font-semibold text-sm mb-4 uppercase tracking-wider"
                style={{ color: "oklch(0.75 0.18 195)" }}
              >
                Recursos
              </h4>
              <ul className="space-y-2">
                {[
                  { label: "NASA.gov", href: "https://nasa.gov" },
                  { label: "ESA.int", href: "https://esa.int" },
                  { label: "Hubble Site", href: "https://hubblesite.org" },
                  { label: "JWST NASA", href: "https://webb.nasa.gov" },
                  { label: "Sky & Telescope", href: "https://skyandtelescope.org" },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm flex items-center gap-1 transition-colors duration-200"
                      style={{ color: "oklch(0.55 0.04 265)" }}
                      onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "oklch(0.92 0.01 265)")}
                      onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "oklch(0.55 0.04 265)")}
                    >
                      {link.label} <ExternalLink size={10} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div
            className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
            style={{ borderTop: "1px solid oklch(1 0 0 / 0.06)" }}
          >
            <p
              className="font-mono-space text-xs"
              style={{ color: "oklch(0.45 0.04 265)" }}
            >
              © 2026 Cosmos Explorer. Divulgación científica de astronomía.
            </p>
            <p
              className="font-mono-space text-xs"
              style={{ color: "oklch(0.45 0.04 265)" }}
            >
              Imágenes: NASA, ESA, Hubble, James Webb Space Telescope
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
