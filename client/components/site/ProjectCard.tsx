import { motion } from "framer-motion";

interface ProjectCardProps {
  title: string;
  description: string;
  href: string;
}

export function ProjectCard({ title, description, href }: ProjectCardProps) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="group relative rounded-xl border bg-card text-card-foreground overflow-hidden hover:shadow-xl transition-shadow"
    >
      <div className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-primary/10 via-transparent to-cyan-400/10" />
      <div className="aspect-video w-full relative overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 dark:from-neutral-800 dark:to-neutral-900 grid place-items-center">
        <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent,rgba(255,255,255,.2),transparent)] translate-x-[-100%] group-hover:animate-shine" />
        {/* Use an external thumbnail service to show a screenshot of the provided href. Falls back to the original placeholder text if the image fails to load. */}
        <img
          src={`https://s.wordpress.com/mshots/v1/${encodeURIComponent(href)}?w=1280`}
          alt={`${title} — screenshot`}
          className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            // hide broken image and keep fallback text
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
        <span className="relative text-sm text-muted-foreground">View Site</span>
      </div>
      <div className="p-5">
        <h3 className="font-semibold leading-tight">
          {title}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      </div>
    </motion.a>
  );
}
