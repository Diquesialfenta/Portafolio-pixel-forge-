import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/site/ProjectCard";
import {
  Rocket,
  PenTool,
  FileText,
  Layout as LayoutIcon,
  Server,
  Database,
  ShieldCheck,
  BarChart3,
  Settings,
  Globe,
  CreditCard,
  Zap,
  MessageSquareQuote,
} from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/contact";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function Index() {
  return (
    <div className="relative" id="inicio">
      <Decorations />
      <Hero />
      <Stats />
      <Services />
      <FullStack />
      <Portfolio />
      <Testimonials />
      <Process />
      <Pricing />
      <FAQ />
      <AboutUs />
      <CTA />
      <ToolsMarquee />
    </div>
  );
}

function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`container ${className}`}>{children}</div>;
}

function SectionHeading({ overline, title, subtitle }: { overline?: string; title: string; subtitle?: string }) {
  return (
    <div className="text-center max-w-3xl mx-auto">
      {overline && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs tracking-wider uppercase text-primary mb-2 font-semibold"
        >
          {overline}
        </motion.p>
      )}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground via-foreground to-foreground/70">
          {title}
        </h2>
      </motion.div>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-3 text-muted-foreground"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

function Typewriter({ text, className = "" }: { text: string; className?: string }) {
  const [display, setDisplay] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [index, setIndex] = useState(0);
  const [effectiveText, setEffectiveText] = useState(text);

  useEffect(() => {
    // choose shorter variant on small screens for better mobile layout
    const shortVariant = text.includes("transform") ? "Transform your ideas into profit" : text;
    const setBasedOnWidth = () => {
      const w = typeof window !== "undefined" ? window.innerWidth : 1024;
      setEffectiveText(w < 640 ? shortVariant : text);
    };
    setBasedOnWidth();
    window.addEventListener("resize", setBasedOnWidth);
    return () => window.removeEventListener("resize", setBasedOnWidth);
  }, [text]);

  useEffect(() => {
    const typeSpeed = 45; // ms per char while typing
    const deleteSpeed = 28; // ms per char while deleting
    const holdEnd = 1200; // pause when full
    const holdStart = 500; // pause when empty

    let timeout: number;
    if (!deleting) {
      if (index < effectiveText.length) {
        timeout = window.setTimeout(() => {
          setDisplay((prev) => prev + effectiveText.charAt(index));
          setIndex(index + 1);
        }, typeSpeed);
      } else {
        timeout = window.setTimeout(() => setDeleting(true), holdEnd);
      }
    } else {
      if (index > 0) {
        timeout = window.setTimeout(() => {
          setDisplay(effectiveText.substring(0, index - 1));
          setIndex(index - 1);
        }, deleteSpeed);
      } else {
        timeout = window.setTimeout(() => setDeleting(false), holdStart);
      }
    }
    return () => window.clearTimeout(timeout);
  }, [deleting, index, effectiveText]);

  return (
    <p className={`font-mono inline-flex items-center ${className}`} aria-live="polite" aria-atomic>
      {display}
      <span className="ml-1 inline-block w-0.5 h-[1em] bg-current align-middle animate-pulse" />
    </p>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <Container className="pt-20 md:pt-28 pb-16 md:pb-28 grid md:grid-cols-12 gap-8 items-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="md:col-span-7">
          <motion.span
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground mb-4 bg-white/60 dark:bg-neutral-900/60 backdrop-blur">
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="size-2 rounded-full bg-gradient-to-r from-primary to-cyan-400"
            />
            Complete web solutions & dashboards in 24h
          </motion.span>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
            <span className="block mb-2">Welcome to</span>
            <span className="bg-clip-text text-transparent bg-[linear-gradient(90deg,hsl(var(--primary)),#22d3ee,hsl(var(--primary)))] bg-[length:200%_100%] animate-gradient">Pixel Forge Studio</span>
            <span className="block mt-2 text-xl md:text-2xl text-foreground">Your partner in crafting high-converting web experiences</span>
          </h1>
          <Typewriter
            text="Transform your ideas into profitable digital products"
            className="mt-3 text-base sm:text-lg text-primary/90 font-medium [font-variant-ligatures:none] tracking-tight"
          />
          <p className="mt-4 text-base text-muted-foreground max-w-2xl sm:hidden">
            Landing pages, integrations & dashboards built to convert: more leads, more sales.
          </p>

          <p className="mt-5 text-lg text-muted-foreground max-w-2xl hidden sm:block">
            We transform your online presence into a revenue machine: optimized landing pages, payment integrations, and analytics dashboards. Fast launches and measurable results.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <Button asChild size="lg" className="bg-gradient-to-r from-primary to-cyan-500 hover:shadow-lg hover:shadow-primary/50 transition-shadow">
              <a href="#portfolio">View Our Work</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="hover:border-primary hover:text-primary transition-colors">
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer noopener">Contact via WhatsApp</a>
            </Button>
          </div>
          <motion.ul
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-muted-foreground"
          >
            <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-primary"/>Modern Frontend</li>
            <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-primary"/>Scalable Backend</li>
            <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-primary"/>Admin Dashboards</li>
            <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-primary"/>SEO & Performance</li>
          </motion.ul>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }} className="md:col-span-5">
          <div className="relative">
            <motion.div
              animate={{ opacity: [0.3, 0.6, 0.3], scale: [0.95, 1.05, 0.95] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -inset-6 -z-10 bg-gradient-to-br from-primary/30 to-cyan-400/30 blur-3xl rounded-full"
            />
            <motion.div
              whileHover={{ scale: 1.05, y: -6 }}
              className="rounded-2xl border bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md p-6 shadow-xl hover:shadow-2xl hover:shadow-primary/20 transition-all border-white/20 hover:border-primary/50"
            >
              <div className="grid grid-cols-2 gap-3">
                <Feature icon={<Rocket className="size-5" />} title="24h Delivery" subtitle="Fast & professional" />
                <Feature icon={<PenTool className="size-5" />} title="Custom UI" subtitle="Design & branding" />
                <Feature icon={<Server className="size-5" />} title="Secure APIs" subtitle="Scalable backend" />
                <Feature icon={<BarChart3 className="size-5" />} title="Admin Dashboard" subtitle="Full control" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

function Feature({ icon, title, subtitle }: { icon: React.ReactNode; title: string; subtitle: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, scale: 1.03 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      viewport={{ once: true, amount: 0.3 }}
      className="relative rounded-xl border bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-md p-4 will-change-transform hover:border-primary/50 transition-colors shadow-lg hover:shadow-xl hover:shadow-primary/20 overflow-hidden"
    >
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 via-transparent to-cyan-400/5 opacity-0 hover:opacity-100 transition-opacity pointer-events-none" />
      <div className="flex items-start gap-3 relative z-10">
        <motion.div
          animate={{ y: [0, -6, 0], rotate: [0, 2, -2, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="size-9 grid place-items-center rounded-lg bg-gradient-to-tr from-primary to-cyan-400 text-white shadow-lg shadow-primary/50"
        >
          {icon}
        </motion.div>
        <div>
          <p className="font-semibold leading-tight">{title}</p>
          <p className="text-xs text-muted-foreground leading-snug">{subtitle}</p>
        </div>
      </div>
    </motion.div>
  );
}

function Stat({ to, label }: { to: number; label: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const duration = 900;
    const steps = 30;
    let frame = 0;
    const interval = setInterval(() => {
      frame++;
      const next = Math.round((to * frame) / steps);
      setValue(next);
      if (frame >= steps) clearInterval(interval);
    }, duration / steps);
    return () => clearInterval(interval);
  }, [inView, to]);
  return (
    <motion.div
      ref={ref}
      className="text-center rounded-lg p-4 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 hover:border-primary/30 transition-colors"
      whileHover={{ scale: 1.05 }}
    >
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-cyan-400"
      >
        {value}+
      </motion.div>
      <p className="text-sm text-muted-foreground mt-1">{label}</p>
    </motion.div>
  );
}

function Stats() {
  return (
    <section className="py-10">
      <Container>
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.1 }}
        >
          <Stat to={120} label="Web Projects" />
          <Stat to={40} label="Admin Dashboards" />
          <Stat to={24} label="Hours to Launch" />
          <Stat to={95} label="Happy Clients" />
        </motion.div>
      </Container>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-20">
      <Container>
        <SectionHeading
          overline="Services"
          title="Solutions That Drive Sales"
          subtitle="Landing pages, payment integrations & dashboards to convert visitors into customers."
        />
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <ServiceCard icon={<LayoutIcon className="size-5" />} title="Conversion Landing Pages" description="Clear designs with CTAs, speed optimization, and A/B testing to maximize sales." />
          <ServiceCard icon={<Server className="size-5" />} title="Payments & Integrations" description="Payment processing systems that convert visitors into customers from day one." />
          <ServiceCard icon={<BarChart3 className="size-5" />} title="Dashboards" description="Sales dashboards with actionable metrics and full control for data-driven decisions." />
          <ServiceCard icon={<Database className="size-5" />} title="Data & Analytics" description="Structured data architecture to measure conversions and scale strategies." />
          <ServiceCard icon={<Globe className="size-5" />} title="SEO & Performance" description="Improved visibility and load times to attract qualified traffic." />
          <ServiceCard icon={<Zap className="size-5" />} title="Automations" description="Email, CRM, and workflows that turn leads into recurring customers." />
        </div>
      </Container>
    </section>
  );
}

function ServiceCard({ title, description, icon }: { title: string; description: string; icon: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -10, scale: 1.04 }}
      className="group relative rounded-xl border bg-gradient-to-br from-white/8 to-white/[0.03] backdrop-blur-md p-5 overflow-hidden will-change-transform hover:border-primary/50 transition-all shadow-lg hover:shadow-xl hover:shadow-primary/20"
    >
      <motion.div
        className="absolute inset-0 pointer-events-none bg-gradient-to-br from-primary/10 via-transparent to-cyan-400/10"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <div className="flex items-start gap-3 relative z-10">
        <motion.div
          animate={{ rotate: [0, 5, -5, 0], y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="size-9 grid place-items-center rounded-lg bg-gradient-to-tr from-primary to-cyan-400 text-white shadow-lg shadow-primary/50 flex-shrink-0"
        >
          {icon}
        </motion.div>
        <div>
          <h3 className="font-semibold leading-tight">{title}</h3>
          <p className="mt-1.5 text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}

function FullStack() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          overline="Solutions"
          title="From Concept to Production: Complete Coverage"
          subtitle="Architecture, development, deployment, and support for your digital product."
        />
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          <FSCard icon={<ShieldCheck className="size-5" />} title="Secure Access" text="Protect data and revenue with clear roles and permissions." />
          <FSCard icon={<CreditCard className="size-5" />} title="Payments & Subscriptions" text="Payment implementation to monetize from launch." />
          <FSCard icon={<Settings className="size-5" />} title="Automations" text="Workflows that accelerate sales, onboarding, and retention." />
        </div>
      </Container>
    </section>
  );
}

function FSCard({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, scale: 1.04 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative rounded-2xl border bg-gradient-to-br from-white/10 to-white/[0.02] backdrop-blur-md p-6 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/20 transition-all will-change-transform overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-cyan-400/5 opacity-0 hover:opacity-100 transition-opacity pointer-events-none"
      />
      <motion.div
        animate={{ rotate: [0, -5, 5, 0], y: [0, -4, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="size-10 grid place-items-center rounded-lg bg-gradient-to-tr from-primary to-cyan-400 text-white shadow-lg shadow-primary/50 relative z-10"
      >
        {icon}
      </motion.div>
      <p className="mt-3 font-semibold relative z-10">{title}</p>
      <p className="text-sm text-muted-foreground mt-1 relative z-10">{text}</p>
    </motion.div>
  );
}

function Portfolio() {
  return (
    <section id="portfolio" className="py-20">
      <Container>
        <SectionHeading
          overline="Portfolio"
          title="High-Impact Projects"
          subtitle="Real cases of increased conversions, sales, and operational efficiency."
        />
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          <ProjectCard
            title="GastroLink — Fast & Effective Landing Page"
            description="https://paginawebgastrolink.netlify.app"
            href="https://paginawebgastrolink.netlify.app/"
          />
          <ProjectCard
            title="Maltero — Minimalist Branding & Web"
            description="https://maltero.eu"
            href="https://maltero.eu/"
          />
        </div>
      </Container>
    </section>
  );
}

function Testimonials() {
  const items = [
    { name: "Camila", role: "Founder", quote: "Within 48 hours the landing was live and we increased leads by 38%. I manage orders and customers independently now." },
    { name: "Jorge", role: "Entrepreneur", quote: "With payment integration and the dashboard, my conversions skyrocketed and I see daily results." },
    { name: "María", role: "Marketing", quote: "We improved visibility and conversions with technical SEO and continuous optimization." },
  ];
  return (
    <section className="py-20">
      <Container>
        <SectionHeading overline="Testimonials" title="Results That Speak For Themselves" />
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <motion.blockquote key={t.name} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -6, scale: 1.02 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }} className="relative rounded-2xl border bg-gradient-to-br from-white/10 to-white/[0.02] backdrop-blur-md p-6 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/20 transition-all will-change-transform overflow-hidden">
              <motion.div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-cyan-400/5 opacity-0 hover:opacity-100 transition-opacity pointer-events-none" />
              <motion.div animate={{ rotate: [0, 10, 0] }} transition={{ duration: 4, repeat: Infinity }} className="relative z-10">
                <MessageSquareQuote className="size-5 text-primary" />
              </motion.div>
              <p className="mt-3 text-base">“{t.quote}”</p>
              <footer className="mt-4 text-sm text-muted-foreground relative z-10">{t.name} — {t.role}</footer>
            </motion.blockquote>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Process() {
  const steps = [
    { title: "Brief & KPIs", desc: "We define conversion goals and the ideal sales funnel for your business." },
    { title: "Strategy & Proposal", desc: "Design, architecture, and technical plan focused on maximizing sales." },
    { title: "Launch & Optimize", desc: "Deployment, monitoring, and continuous A/B optimization to reduce CPA." },
  ];
  return (
    <section className="py-20">
      <Container>
        <SectionHeading overline="Process" title="Fast, Clear, and Straightforward" />
        <ol className="mt-10 grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <motion.li key={s.title} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -6, scale: 1.03 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }} className="relative rounded-xl border bg-gradient-to-br from-white/10 to-white/[0.02] backdrop-blur-md p-6 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/20 transition-all will-change-transform overflow-hidden">
              <motion.div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-cyan-400/5 opacity-0 hover:opacity-100 transition-opacity pointer-events-none" />
              <div className="relative z-10">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  className="size-8 grid place-items-center rounded-md bg-gradient-to-tr from-primary to-cyan-400 text-white font-bold mb-3 shadow-lg shadow-primary/50"
                >
                  {i + 1}
                </motion.div>
                <p className="font-semibold">{s.title}</p>
                <p className="text-sm text-muted-foreground mt-1">{s.desc}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function Pricing() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading overline="Pricing" title="Clear Plans to Start Selling" subtitle="ROI-focused pricing: launch fast, measure results quickly." />
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          <PriceCard title="Landing Express" price="$199" features={["Design 1-3 sections", "Optimized copy", "Basic SEO & analytics", "< 24h delivery"]} />

          <PriceCard
            title="Landing Pro"
            price="$249"
            featured
            features={["Premium design & pro copy", "Advanced SEO & performance", "Multiple sections for conversion", "Analytics & form integrations"]}
          />

          <PriceCard
            title="Full‑Stack Web"
            price="$499"
            features={["Frontend + Backend", "Authentication & roles", "Database & APIs", "Admin panel & dashboards"]}
          />
        </div>
        <div className="mt-6 text-center">
          <Button asChild size="lg" className="bg-gradient-to-r from-green-500 to-emerald-500 hover:shadow-lg hover:shadow-green-500/50 transition-shadow">
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer noopener">Get a Quote & Start Selling 🚀</a>
          </Button>
        </div>
      </Container>
    </section>
  );
}

function PriceCard({ title, price, features, featured }: { title: string; price: string; features: string[]; featured?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className={`relative rounded-2xl border p-6 ${featured ? "bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-md border-primary/50 shadow-xl hover:shadow-2xl hover:shadow-primary/30" : "bg-gradient-to-br from-white/10 to-white/[0.02] backdrop-blur-md border-white/20 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/20"} will-change-transform transition-all overflow-hidden`}
    >
      {featured && (
        <>
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-cyan-400/10 rounded-2xl opacity-40 pointer-events-none"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.span
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs rounded-full border bg-background px-3 py-1 font-semibold text-primary"
          >
            Most Popular
          </motion.span>
        </>
      )}
      <div className={`${featured ? "animate-bob" : ""} relative z-10`}>
        <h3 className="font-semibold text-lg">{title}</h3>
        <div className="mt-2 text-3xl font-extrabold">{price}</div>
      </div>
      <ul className="mt-4 space-y-2 text-sm">
        {features.map((f, idx) => (
          <motion.li
            key={f}
            initial={{ opacity: 0, x: -5 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
            className="flex items-center gap-2"
          >
            <ShieldCheck className="size-4 text-primary flex-shrink-0" />{f}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

function FAQ() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading overline="FAQ" title="Frequently Asked Questions" />
        <div className="mt-8 rounded-2xl border bg-card p-4 md:p-6">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="q1">
              <AccordionTrigger>How does your process work?</AccordionTrigger>
              <AccordionContent>We start by defining sales goals and KPIs via WhatsApp. I deliver a strategy and plan focused on maximizing your conversions.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="q2">
              <AccordionTrigger>Does it include an admin dashboard?</AccordionTrigger>
              <AccordionContent>Yes. I deliver a dashboard to manage content, sales, users, and metrics based on your roles.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="q3">
              <AccordionTrigger>How do you protect my information?</AccordionTrigger>
              <AccordionContent>Secure authentication, validation, and best security practices in backend and database.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="q4">
              <AccordionTrigger>Do you deploy the project?</AccordionTrigger>
              <AccordionContent>Yes, I handle the deployment and provide you access, domain setup, and basic monitoring.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="q5">
              <AccordionTrigger>Can I scale or add features later?</AccordionTrigger>
              <AccordionContent>Absolutely. I design with modular architecture to grow without friction.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </Container>
    </section>
  );
}

function AboutUs() {
  return (
    <section id="about" className="py-20">
      <Container>
        <SectionHeading title="About Pixel Forge Studio" subtitle="Strategy, design, and technology to grow your revenue." />
        <div className="mt-8 grid md:grid-cols-12 gap-8 items-center">
          <motion.div initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="md:col-span-7">
            <div className="prose prose-slate dark:prose-invert max-w-none">
              <p>
                We help businesses and entrepreneurs convert visitors into customers. We design and develop landing pages and systems that increase leads, automate sales, and streamline operations.
              </p>
              <p>
                Our approach combines conversion design, robust technology, and continuous optimization to ensure every investment delivers measurable returns.
              </p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="md:col-span-5">
            <div className="relative">
              <motion.div
                animate={{ opacity: [0.4, 0.7, 0.4] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -inset-8 -z-10 bg-gradient-to-br from-primary/15 to-cyan-400/15 blur-2xl rounded-full"
              />
              <motion.div
                whileHover={{ scale: 1.04 }}
                className="relative rounded-2xl border bg-gradient-to-br from-white/10 to-white/[0.02] backdrop-blur-md p-6 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/20 transition-all overflow-hidden"
              >
                <motion.div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-cyan-400/5 opacity-0 hover:opacity-100 transition-opacity pointer-events-none" />
                <ul className="space-y-3 text-sm relative z-10">
                  <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-primary"/>Clean, scalable code</li>
                  <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-primary"/>Simple, transparent process</li>
                  <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-primary"/>Fast, measurable results</li>
                </ul>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

function CTA() {
  return (
    <section id="contacto" className="py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.02 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-tr from-primary to-cyan-500 text-white p-10 shadow-xl hover:shadow-2xl hover:shadow-primary/50"
        >
          <motion.div
            className="absolute -inset-24 -z-10 opacity-40 bg-[radial-gradient(ellipse_at_center,white,transparent_60%)]"
            animate={{ opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">Ready to Build Your Web Presence?</h3>
              <p className="mt-2 text-white/90 max-w-2xl">From landing pages to complete full-stack systems with backend and dashboards. Ready to launch and scale.</p>
            </div>
            <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 400 }}>
              <Button asChild size="lg" variant="secondary" className="text-primary hover:shadow-lg">
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer noopener">Let's Get Started 🚀</a>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

function ToolsMarquee() {
  const items = ["React", "TypeScript", "APIs", "Auth", "Dashboards", "PostgreSQL", "Stripe", "SEO", "Deploy", "Monitoring"];
  return (
    <section className="py-10">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="overflow-hidden border-y"
      >
        <div className="flex gap-8 whitespace-nowrap animate-marquee text-sm py-3">
          {items.concat(items).map((i, idx) => (
            <motion.span
              key={idx}
              whileHover={{ scale: 1.1, y: -2 }}
              className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-secondary text-secondary-foreground border hover:bg-primary/10 hover:border-primary transition-colors"
            >
              <motion.div animate={{ rotate: [0, 20, 0] }} transition={{ duration: 3, repeat: Infinity }}>
                <Zap className="size-3 text-primary" />
              </motion.div>
              {i}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function Decorations() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-10">
        <motion.div
          className="absolute top-[-10%] left-[-10%] size-[40vmax] rounded-full bg-primary/15 blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-10%] right-[-10%] size-[35vmax] rounded-full bg-cyan-400/15 blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          className="absolute top-[20%] right-[-5%] size-[25vmax] rounded-full bg-cyan-400/10 blur-3xl"
          animate={{
            x: [0, -30, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </>
  );
}
