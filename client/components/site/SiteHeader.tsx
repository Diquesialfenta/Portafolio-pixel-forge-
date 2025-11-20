import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { WHATSAPP_LINK } from "@/lib/contact";

const NAV_ITEMS = [
  { href: "#inicio", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#about", label: "About" },
  { href: "#contacto", label: "Contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn(
        "fixed top-0 inset-x-0 z-50",
        scrolled ? "backdrop-blur-md/80 bg-white/70 dark:bg-neutral-900/60 border-b border-border/60" : "bg-transparent",
      )}
    >
      <div className="container flex items-center justify-between py-4">
        <a href="#inicio" className="flex items-center gap-3">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="w-11 h-11 md:w-13 md:h-13 rounded-full overflow-hidden ring-2 ring-primary shadow-lg hover:shadow-xl hover:shadow-primary/50 transition-shadow"
          >
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2Ff85317dc46b648dbaa4216ab9989a51b%2Fe8b23e2bfb61490f91a9e71562d3f3a4?format=webp&width=800"
              alt="Pixel Forge Studio"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </motion.div>
          <div>
            <span className="font-extrabold tracking-tight text-sm md:text-base block">Pixel Forge</span>
            <span className="text-xs text-muted-foreground">Studio</span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <motion.a
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </motion.a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button asChild className="shadow-sm bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600">
            <a href={WHATSAPP_LINK} aria-label="Contactar por WhatsApp" target="_blank" rel="noreferrer noopener">
              WhatsApp
            </a>
          </Button>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="md:hidden inline-flex items-center justify-center rounded-md border px-3 py-2 text-sm hover:border-primary transition-colors"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          Menu
        </motion.button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-border/60 bg-background/95 backdrop-blur-sm"
          >
            <div className="container py-3 flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
              <Button asChild className="w-full bg-gradient-to-r from-green-500 to-emerald-500">
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer noopener">WhatsApp</a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
