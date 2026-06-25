import { useEffect, useRef, useState } from "react";
import {
  Bot,
  MessageSquare,
  FileText,
  Receipt,
  ArrowRight,
  Zap,
  ChevronDown,
  Instagram,
  Facebook,
  Send,
  Sparkles,
  CircuitBoard,
  CheckCircle2,
  ExternalLink,
  Star,
  Mic,
  Car,
  MessageCircle,
} from "lucide-react";

// ─── Animated counter hook ───────────────────────────────────────────────────
function useCountUp(target: number, duration = 1800, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setValue(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return value;
}

// ─── Intersection observer hook ─────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── Stat card ───────────────────────────────────────────────────────────────
function StatCard({ value, suffix, label, start }: { value: number; suffix: string; label: string; start: boolean }) {
  const count = useCountUp(value, 1600, start);
  return (
    <div className="stat-card">
      <div className="stat-value">{count}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

// ─── Automation cards data ────────────────────────────────────────────────────
const automations = [
  {
    icon: <Bot size={28} />,
    tag: "Social Media AI",
    title: "ChatBot Instagram & Facebook",
    description:
      "Sistema de IA que responde automaticamente às mensagens dos clientes no Instagram e Facebook — 24/7, sem intervenção humana. Treina com o teu negócio, responde como tu.",
    features: ["Respostas 24/7", "IA treinada no teu negócio", "Instagram + Facebook", "Escalada para humano"],
    color: "#7C3AED",
    glow: "rgba(124,58,237,0.2)",
    platforms: [<Instagram size={14} key="ig" />, <Facebook size={14} key="fb" />],
  },
  {
    icon: <MessageSquare size={28} />,
    tag: "Engagement Automático",
    title: "Respostas a Comentários + Follow-up DM",
    description:
      "Responde automaticamente a comentários nas publicações e envia follow-up personalizado por DM. Aumenta o engagement e converte mais leads sem esforço.",
    features: ["Resposta a comentários", "Follow-up nas DMs", "Personalização dinâmica", "Segmentação por palavra-chave"],
    color: "#06B6D4",
    glow: "rgba(6,182,212,0.2)",
    platforms: [<Instagram size={14} key="ig" />, <Facebook size={14} key="fb" />],
  },
  {
    icon: <FileText size={28} />,
    tag: "Geração de Conteúdo",
    title: "HTML de Produto a partir de Link",
    description:
      "Cola o link do produto — a automação extrai todas as informações, gera uma descrição profissional em HTML pronta a usar no teu site ou loja online.",
    features: ["Extração automática de dados", "HTML pronto a usar", "SEO optimizado", "Qualquer e-commerce"],
    color: "#10B981",
    glow: "rgba(16,185,129,0.2)",
    platforms: [],
  },
  {
    icon: <Receipt size={28} />,
    tag: "Processamento de Faturas",
    title: "Análise de Faturas por Fotografia",
    description:
      "Fotografa a fatura, envia para o sistema — a IA extrai todos os dados relevantes e insere automaticamente no spreadsheet. Fim do trabalho manual.",
    features: ["OCR com IA", "Extração de dados", "Google Sheets / Excel", "Histórico automático"],
    color: "#F59E0B",
    glow: "rgba(245,158,11,0.2)",
    platforms: [],
  },
  {
    icon: <Star size={28} />,
    tag: "Gestão de Reputação",
    title: "Respostas Automáticas ao Google Reviews",
    description:
      "A IA analisa o sentimento de cada review do Google, elabora uma resposta personalizada e envia-te para aprovação antes de publicar. Reputação sob controlo, sem esforço.",
    features: ["Análise de sentimento", "Resposta personalizada por IA", "Fluxo de aprovação", "Google Business Profile"],
    color: "#EC4899",
    glow: "rgba(236,72,153,0.2)",
    platforms: [],
  },
  {
    icon: <Mic size={28} />,
    tag: "Controlo por Voz",
    title: "Registo de Gastos por Áudio",
    description:
      "Envia um áudio — a IA transcreve, categoriza o gasto e insere no Excel automaticamente. Pergunta o total de despesas por voz e recebe a resposta em segundos.",
    features: ["Transcrição por IA", "Categorização automática", "Inserção no Excel", "Consulta por voz"],
    color: "#F97316",
    glow: "rgba(249,115,22,0.2)",
    platforms: [],
  },
  {
    icon: <Car size={28} />,
    tag: "Importação Auto + IA",
    title: "Scraping de Carros & Análise de Investimento",
    description:
      "Para stands que importam carros do estrangeiro: a automação faz scraping do StandVirtual e de sites internacionais, a IA analisa valores e características de cada viatura e sinaliza por WhatsApp os melhores negócios de investimento.",
    features: ["Scraping StandVirtual + sites estrangeiros", "Análise de valor e características por IA", "Deteção de oportunidades de investimento", "Sinalização via WhatsApp"],
    color: "#3B82F6",
    glow: "rgba(59,130,246,0.2)",
    platforms: [<MessageCircle size={14} key="wa" />],
  },
];

// ─── Nav ──────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <nav className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="nav-inner">
        <div className="nav-logo">
          <CircuitBoard size={20} className="logo-icon" />
          <span>AutoFlow</span>
        </div>
        <div className="nav-links">
          <a href="#automacoes">Automações</a>
          <a href="#como-funciona">Processo</a>
          <a href="#contacto">Contacto</a>
        </div>
        <a href="https://t.me/dmytriytalks" target="_blank" rel="noreferrer" className="btn-nav">
          <Send size={14} /> Fala comigo
        </a>
      </div>
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg">
        <div className="glow-orb glow-orb--purple" />
        <div className="glow-orb glow-orb--cyan" />
        <div className="dot-grid" />
      </div>
      <div className="hero-content">
        <div className="hero-badge">
          <Zap size={13} /> Powered by n8n
        </div>
        <h1 className="hero-title">
          Automatizo o teu<br />
          negócio <em>enquanto</em><br />
          <em>dormes.</em>
        </h1>
        <p className="hero-sub">
          Fluxos de automação inteligentes que trabalham 24/7 —<br />
          respostas automáticas, geração de conteúdo, processamento de dados.
        </p>
        <div className="hero-actions">
          <a href="https://t.me/dmytriytalks" target="_blank" rel="noreferrer" className="btn-primary">
            <Send size={16} /> Contactar no Telegram
          </a>
          <a href="#automacoes" className="btn-ghost">
            Ver automações <ArrowRight size={15} />
          </a>
        </div>
      </div>
      <a href="#automacoes" className="scroll-hint">
        <ChevronDown size={20} />
      </a>
    </section>
  );
}

// ─── Stats ────────────────────────────────────────────────────────────────────
function Stats() {
  const { ref, inView } = useInView();
  return (
    <section className="stats-section" ref={ref}>
      <div className="stats-grid">
        <StatCard value={7} suffix="+" label="Automações Ativas" start={inView} />
        <StatCard value={24} suffix="/7" label="Funcionam Sempre" start={inView} />
        <StatCard value={95} suffix="%" label="Redução de Tarefas Manuais" start={inView} />
        <StatCard value={100} suffix="%" label="Personalizável" start={inView} />
      </div>
    </section>
  );
}

// ─── Automations ──────────────────────────────────────────────────────────────
function Automations() {
  return (
    <section className="automations" id="automacoes">
      <div className="section-header">
        <span className="section-tag"><Sparkles size={12} /> O que já construí</span>
        <h2 className="section-title">
          Automações<br /><em>prontas a usar</em>
        </h2>
        <p className="section-sub">
          Cada sistema foi construído para um problema real. Plug & play no teu negócio.
        </p>
      </div>
      <div className="cards-grid">
        {automations.map((a, i) => (
          <AutoCard key={i} {...a} index={i} />
        ))}
      </div>
    </section>
  );
}

function AutoCard({ icon, tag, title, description, features, color, glow, platforms, index }: any) {
  const { ref, inView } = useInView(0.1);
  return (
    <div
      ref={ref}
      className="auto-card"
      style={{
        "--card-color": color,
        "--card-glow": glow,
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.6s ease ${index * 0.12}s, transform 0.6s ease ${index * 0.12}s`,
      } as any}
    >
      <div className="card-glow-bg" />
      <div className="card-top">
        <div className="card-icon" style={{ color }}>{icon}</div>
        <div className="card-tag-row">
          <span className="card-tag" style={{ color, borderColor: `${color}40`, background: `${color}12` }}>{tag}</span>
          {platforms.length > 0 && (
            <div className="card-platforms">{platforms}</div>
          )}
        </div>
      </div>
      <h3 className="card-title">{title}</h3>
      <p className="card-desc">{description}</p>
      <ul className="card-features">
        {features.map((f: string, i: number) => (
          <li key={i}><CheckCircle2 size={13} style={{ color }} /> {f}</li>
        ))}
      </ul>
    </div>
  );
}

// ─── How it works ────────────────────────────────────────────────────────────
const steps = [
  { num: "01", title: "Análise", desc: "Mapeamos os teus processos manuais e identificamos o que pode ser automatizado." },
  { num: "02", title: "Desenho", desc: "Construo o fluxo n8n personalizado para o teu caso de uso específico." },
  { num: "03", title: "Integração", desc: "Conectamos com as tuas ferramentas existentes — CRM, sheets, redes sociais." },
  { num: "04", title: "Activação", desc: "A automação entra em produção. Monitorização e ajustes incluídos." },
];

function StepCard({ s, i }: { s: typeof steps[0]; i: number }) {
  const { ref, inView } = useInView(0.15);
  return (
    <div
      ref={ref}
      className="step-card"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s`,
      }}
    >
      <div className="step-num">{s.num}</div>
      <h4 className="step-title">{s.title}</h4>
      <p className="step-desc">{s.desc}</p>
    </div>
  );
}

function HowItWorks() {
  return (
    <section className="how-it-works" id="como-funciona">
      <div className="section-header">
        <span className="section-tag"><CircuitBoard size={12} /> O processo</span>
        <h2 className="section-title">
          Da ideia à<br /><em>automação</em>
        </h2>
      </div>
      <div className="steps-grid">
        {steps.map((s, i) => (
          <StepCard key={i} s={s} i={i} />
        ))}
      </div>
    </section>
  );
}

// ─── CTA section ──────────────────────────────────────────────────────────────
function CTA() {
  return (
    <section className="cta-section" id="contacto">
      <div className="cta-bg">
        <div className="glow-orb glow-orb--purple cta-glow" />
      </div>
      <div className="cta-content">
        <span className="section-tag"><Send size={12} /> Vamos falar</span>
        <h2 className="cta-title">
          Pronto para automatizar<br /><em>o teu negócio?</em>
        </h2>
        <p className="cta-sub">
          Fala comigo no Telegram. Explica o teu problema,<br />
          e eu digo-te se consigo automatizar — normalmente consigo.
        </p>
        <a
          href="https://t.me/dmytriytalks"
          target="_blank"
          rel="noreferrer"
          className="btn-cta"
        >
          <Send size={18} />
          Abrir Telegram
          <ExternalLink size={14} className="btn-ext" />
        </a>
        <p className="cta-note">Resposta em menos de 24h · Primeira conversa gratuita</p>
        <a href="https://t.me/dmytriy_talks" target="_blank" rel="noreferrer" className="cta-channel">
          <Send size={13} /> Segue o canal <strong>@dmytriy_talks</strong> para conteúdo sobre automações
        </a>
      </div>
    </section>
  );
}

// ─── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-logo">
          <CircuitBoard size={16} className="logo-icon" />
          <span>AutoFlow</span>
        </div>
        <p className="footer-copy">© 2025 · Automações n8n · Portugal</p>
        <div className="footer-links">
          <a href="https://t.me/dmytriytalks" target="_blank" rel="noreferrer" className="footer-tg">
            <Send size={14} /> @dmytriytalks
          </a>
          <a href="https://t.me/dmytriy_talks" target="_blank" rel="noreferrer" className="footer-tg">
            <Send size={14} /> Canal
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Index() {
  return (
    <div className="page">
      <Nav />
      <Hero />
      <Stats />
      <Automations />
      <HowItWorks />
      <CTA />
      <Footer />
    </div>
  );
}
