import { motion } from "framer-motion";
import { WHATSAPP_LINK } from "@/lib/contact";

export function SiteFooter() {
  return (
    <footer id="footer" className="relative border-t border-border/60 mt-24">
      <div className="container py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Pixel Forge Studio — Web design, development & high-converting landing pages.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="flex items-center gap-4">
          <a href={WHATSAPP_LINK} className="text-sm hover:text-primary transition-colors" target="_blank" rel="noreferrer noopener">WhatsApp</a>
          <a href="#services" className="text-sm hover:text-primary transition-colors">Services</a>
          <a href="#portfolio" className="text-sm hover:text-primary transition-colors">Portfolio</a>
        </motion.div>
      </div>
    </footer>
  );
}
