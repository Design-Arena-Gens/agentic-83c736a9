import { motion } from "framer-motion";

type Props = {
  quote: string;
  name: string;
  role: string;
  image?: string;
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function TestimonialCard({ quote, name, role }: Props) {
  const initials = getInitials(name);

  return (
    <motion.figure
      className="glass-panel flex h-full flex-col justify-between rounded-[28px] p-8"
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      <p className="text-lg text-white/80">&ldquo;{quote}&rdquo;</p>
      <div className="mt-8 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-orange-400 text-sm font-semibold text-slate-950">
          {initials}
        </div>
        <div>
          <figcaption className="text-base font-semibold text-white">{name}</figcaption>
          <p className="text-sm text-white/50">{role}</p>
        </div>
      </div>
    </motion.figure>
  );
}
