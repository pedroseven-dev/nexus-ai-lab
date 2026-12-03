import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Command as CmdIcon, Menu, Moon, Sun, Sparkles, Search, FlaskConical, GitCompare, TrendingUp, Home } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { TOOLS } from "@/lib/data";

export const NAV = [
  { to: "/", label: "Início", icon: Home },
  { to: "/explorar", label: "Explorar", icon: Search },
  { to: "/laboratorio", label: "Laboratório", icon: FlaskConical },
  { to: "/comparador", label: "Comparador", icon: GitCompare },
  { to: "/tendencias", label: "Tendências", icon: TrendingUp },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [light, setLight] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem("nexus-theme") === "light";
    setLight(saved);
    document.documentElement.classList.toggle("light", saved);
    const k = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const toggleTheme = () => {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle("light", next);
    localStorage.setItem("nexus-theme", next ? "light" : "dark");
    toast(next ? "Tema claro ativado" : "Tema escuro ativado");
  };

  const go = (to: string, search?: Record<string, string>) => { setOpen(false); setMenu(false); navigate({ to, search } as never); };

  return (
    <header className="sticky top-0 z-40 border-b glass">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="grid size-8 place-items-center rounded-lg bg-gradient-brand text-primary-foreground shadow-glow"><Sparkles className="size-4" /></span>
          NEXUS<span className="text-primary">AI</span>
        </Link>
        <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="Principal">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }} className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-secondary data-[status=active]:text-primary">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setOpen(true)} className="hidden gap-2 text-muted-foreground sm:flex" aria-label="Abrir paleta de comandos">
            <Search className="size-4" /> Buscar <kbd className="rounded border px-1.5 font-mono text-[10px]">Ctrl K</kbd>
          </Button>
          <Button variant="ghost" size="icon" className="sm:hidden" onClick={() => setOpen(true)} aria-label="Abrir paleta de comandos"><CmdIcon className="size-4" /></Button>
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={light ? "Ativar tema escuro" : "Ativar tema claro"}>
            {light ? <Moon className="size-4" /> : <Sun className="size-4" />}
          </Button>
          <Sheet open={menu} onOpenChange={setMenu}>
            <SheetTrigger asChild><Button variant="ghost" size="icon" className="lg:hidden" aria-label="Abrir menu"><Menu className="size-5" /></Button></SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetTitle className="px-2 pt-2">Navegação</SheetTitle>
              <nav className="mt-6 flex flex-col gap-1 px-2" aria-label="Mobile">
                {NAV.map((n) => (
                  <Link key={n.to} to={n.to} onClick={() => setMenu(false)} activeOptions={{ exact: n.to === "/" }} className="flex items-center gap-3 rounded-lg px-3 py-3 text-muted-foreground hover:bg-secondary data-[status=active]:text-primary">
                    <n.icon className="size-4" /> {n.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Digite um comando ou ferramenta..." />
        <CommandList>
          <CommandEmpty>Nada encontrado.</CommandEmpty>
          <CommandGroup heading="Páginas">
            {NAV.map((n) => <CommandItem key={n.to} onSelect={() => go(n.to)}><n.icon className="size-4" />{n.label}</CommandItem>)}
            <CommandItem onSelect={() => { setOpen(false); navigate({ to: "/", hash: "quiz" }); }}><Sparkles className="size-4" />Quiz de IA</CommandItem>
          </CommandGroup>
          <CommandGroup heading="Ações">
            <CommandItem onSelect={() => { setOpen(false); toggleTheme(); }}>{light ? <Moon className="size-4" /> : <Sun className="size-4" />}Alternar tema</CommandItem>
          </CommandGroup>
          <CommandGroup heading="Ferramentas">
            {TOOLS.map((t) => <CommandItem key={t.id} value={`${t.name} ${t.category}`} onSelect={() => go("/explorar", { tool: t.id })}>{t.name}<span className="ml-auto text-xs text-muted-foreground">{t.category}</span></CommandItem>)}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:justify-between sm:px-6">
        <p>NEXUS AI — laboratório educativo. Simulações rodam localmente no seu navegador.</p>
        <p>Nenhum dado ao vivo ou benchmark é exibido.</p>
      </div>
    </footer>
  );
}

export function PageIntro({ kicker, title, children }: { kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="animate-rise mb-10">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{kicker}</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
      {children && <p className="mt-4 max-w-2xl text-muted-foreground">{children}</p>}
    </div>
  );
}
