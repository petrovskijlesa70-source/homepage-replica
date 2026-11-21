import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import waveBg from "@/assets/wave-bg.jpg";
import preview from "@/assets/course-preview.jpg";
import { Search, Bell, ChevronDown, BarChart3, HelpCircle, Code2, Moon, ArrowRight, Minus, Plus } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Кодспэйс — Мой прогресс" },
      { name: "description", content: "Карта обучения программированию: курсы, прогресс и путь до Junior Developer." },
      { property: "og:title", content: "Кодспэйс — Мой прогресс" },
      { property: "og:description", content: "Карта обучения программированию в Кодспэйс." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const courses = [
  ["Веб-разработка", 75], ["Python: Старт", 56], ["Основы C#", 28], ["Роботы & Схемы", 23],
  ["3D-Моделирование", 55], ["Олимпийский код", 5], ["Алгоритмы", 5], ["Игровые миры (Roblox)", 49],
] as const;

function Node({ x, y, w, children, active }: { x: number; y: number; w: number; children: React.ReactNode; active?: boolean }) {
  return (
    <div style={{ left: x, top: y, width: w }}
      className={`absolute rounded-md border px-3 py-2.5 text-[13px] leading-snug ${active ? "border-line-active bg-accent text-accent-foreground" : "border-border bg-card text-card-foreground"}`}>
      {children}
    </div>
  );
}

function Index() {
  const [zoom, setZoom] = useState(100);
  const [fit, setFit] = useState(1);
  const [h, setH] = useState(626);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    const f = () => { const k = window.innerWidth / 1016; setFit(k); setH(Math.max(626, window.innerHeight / k)); };
    f(); window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  return (
    <div className="h-screen w-screen overflow-hidden bg-background">
    <div style={{ width: 1016, height: h, transform: `scale(${fit})` }} className="flex origin-top-left shrink-0 overflow-hidden bg-background text-foreground">
      <aside className="flex w-[172px] text-[11px] shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
        <div className="flex items-center gap-2 px-4 py-4">
          <div className="grid h-8 w-8 place-items-center rounded-lg border-2 border-line-active bg-accent/40 text-sm font-bold text-primary">S</div>
          <div className="flex-1"><div className="text-sm font-bold text-foreground">Кодспэйс</div><div className="whitespace-nowrap text-[6px] text-muted-foreground">Код. Проекты. Развитие</div></div>
          <Moon className="h-3.5 w-3.5 text-line-active" />
        </div>
        <div className="px-4 pt-3 text-[9px] text-muted-foreground">МЕНЮ</div>
        <nav className="space-y-1 px-3 pt-2 text-[11px]">
          <a className="flex items-center gap-2 rounded-md bg-sidebar-accent px-2 py-2 text-foreground"><BarChart3 className="h-3.5 w-3.5 text-primary" />Мой прогресс</a>
          <a className="flex items-center gap-2 px-2 py-2"><HelpCircle className="h-3.5 w-3.5" />Помощь</a>
        </nav>
        <div className="px-4 pt-5 text-[9px] text-muted-foreground">КУРСЫ (7)</div>
        <div className="mx-3 mt-2 flex items-center gap-2 rounded-md bg-muted px-2 py-1.5 text-[9px] text-muted-foreground"><Search className="h-3 w-3" />Поиск курса или урока</div>
        <ul className="space-y-0.5 px-3 pt-2 text-[10px]">
          {courses.map(([n, c], i) => (
            <li key={n} className={`flex items-center gap-2 rounded-md px-2 py-[9px] ${i === 0 ? "bg-sidebar-accent text-foreground" : ""}`}>
              <Code2 className="h-3 w-3 shrink-0 text-primary" /><span className="flex-1 whitespace-nowrap text-[9px]">{n}</span><span className="text-[9px] text-primary">{c}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center gap-2 border-t border-sidebar-border px-4 py-4">
          <div className="grid h-7 w-7 place-items-center rounded-full bg-primary text-xs text-primary-foreground">Л</div>
          <div><div className="text-[11px] text-foreground">Алексей</div><div className="text-[9px] text-muted-foreground">Мой профиль</div></div>
        </div>
      </aside>

      <main className="relative flex flex-1 flex-col overflow-hidden">
        <header className="flex items-center gap-4 border-b border-border px-5 py-2">
          <div className="flex w-[310px] items-center gap-2 rounded-md bg-muted px-3 py-2 text-xs text-muted-foreground"><Search className="h-3.5 w-3.5" />Поиск курсов и задач...</div>
          <div className="flex-1" />
          <Bell className="h-4 w-4 text-muted-foreground" />
          <div className="grid h-6 w-6 place-items-center rounded-full bg-primary text-[10px] text-primary-foreground">А</div>
          <span className="text-xs">Алексей Л.</span><ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
        </header>

        <div className="relative flex-1 cursor-grab touch-none overflow-hidden bg-background active:cursor-grabbing"
          onPointerDown={(e) => { drag.current = { x: e.clientX - pan.x * fit, y: e.clientY - pan.y * fit }; e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerMove={(e) => { if (drag.current) setPan({ x: (e.clientX - drag.current.x) / fit, y: (e.clientY - drag.current.y) / fit }); }}
          onPointerUp={() => { drag.current = null; }}>
          <img src={waveBg} alt="" className="pointer-events-none absolute inset-x-0 top-[170px] bottom-0 h-[calc(100%-170px)] w-full object-cover object-top opacity-30 saturate-50" />
          <div className="absolute left-[48%] top-[40%] h-40 w-40 -translate-x-1/2 rounded-full bg-line-active/40 blur-3xl" />
          <div className="absolute left-6 top-5 z-10"><h1 className="text-lg font-semibold">Мой прогресс</h1><p className="text-[10px] text-muted-foreground">Карта обучения</p></div>
          <div className="absolute inset-0 origin-top-left" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom / 100})` }}>
            <svg className="absolute inset-0 h-[600px] w-[850px]" fill="none" strokeWidth="1.5">
              <g className="stroke-line-active" strokeWidth="2">
                <path d="M63 113 C55 150 120 170 135 185" />
                <path d="M230 210 C270 210 260 290 300 292" />
                <path d="M455 292 L495 292" />
              </g>
              <g className="stroke-line" opacity="0.7">
                <path d="M140 235 C140 300 120 380 120 433" />
                <path d="M380 292 C390 250 380 210 390 190" />
                <path d="M458 165 C480 160 490 120 508 120" />
                <path d="M715 120 C725 110 730 90 732 87" />
                <path d="M378 318 C410 380 460 420 490 452" />
                <path d="M400 318 C420 380 690 360 718 452" />
              </g>
              <circle cx="63" cy="113" r="3" className="fill-line-active" />
              <circle cx="732" cy="87" r="3" className="fill-line" />
            </svg>
            <span className="absolute left-[46px] top-[90px] text-sm">Старт</span>
            <span className="absolute left-[700px] top-[62px] text-xs">Junior Developer</span>
            <Node x={64} y={185} w={166}>Основы программирования</Node>
            <Node x={330} y={155} w={128}>Python basics</Node>
            <Node x={508} y={95} w={208}>Объектно-ориентированное программирование</Node>
            <Node x={300} y={270} w={155} active>Веб-разработка</Node>
            <Node x={87} y={436} w={120}>Алгоритмы</Node>
            <Node x={412} y={455} w={170}>Frontend frameworks</Node>
            <Node x={635} y={455} w={158}>Backend services</Node>
            <div className="absolute left-[495px] top-[235px] flex w-[303px] gap-3 rounded-lg border border-border bg-card p-3">
              <img src={preview} alt="Веб-разработка" className="h-24 w-[74px] rounded object-cover object-top" />
              <div className="flex-1">
                <div className="font-semibold text-[15px]">Веб-разработка</div>
                <div className="mt-3 text-right text-xs">78%</div>
                <div className="mt-1 h-1 rounded bg-muted"><div className="h-1 w-[78%] rounded bg-primary" /></div>
                <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-md bg-primary py-2 text-xs text-primary-foreground">Продолжить <ArrowRight className="h-3.5 w-3.5" /></button>
              </div>
            </div>
          </div>
          <p className="absolute bottom-6 left-6 text-[10px] text-muted-foreground">Перемещайте карту, чтобы изучать связи</p>
          <div className="absolute bottom-4 right-6 flex w-[134px] items-center justify-between rounded-md border border-border bg-card px-3 py-2 text-xs">
            <button onPointerDown={(e) => e.stopPropagation()} onClick={() => setZoom((z) => Math.max(50, z - 10))}><Minus className="h-3.5 w-3.5" /></button>{zoom}%
            <button onPointerDown={(e) => e.stopPropagation()} onClick={() => setZoom((z) => Math.min(150, z + 10))}><Plus className="h-3.5 w-3.5" /></button>
          </div>
        </div>
      </main>
    </div>
    </div>
  );
}
