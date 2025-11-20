import { MessageCircle } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/contact";

export function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noreferrer noopener"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-5 right-5 z-[70] group"
    >
      <span className="absolute inset-0 -z-10 rounded-full bg-cyan-500/20 blur-md opacity-0 group-hover:opacity-100 transition" />
      <span className="absolute -inset-2 rounded-full border border-cyan-500/40 animate-ping" />
      <div className="size-14 rounded-full grid place-items-center text-white shadow-xl bg-gradient-to-br from-green-500 to-emerald-500 hover:scale-105 active:scale-95 transition">
        <MessageCircle className="size-6" />
      </div>
    </a>
  );
}
