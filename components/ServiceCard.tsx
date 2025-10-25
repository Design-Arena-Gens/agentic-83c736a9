import { motion } from "framer-motion";

type Props = {
  title: string;
  description: string;
  bullets: string[];
};

export default function ServiceCard({ title, description, bullets }: Props) {
  return (
    <motion.article
      className="glass-panel flex flex-col justify-between rounded-[30px] p-8"
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div>
        <h3 className="text-2xl font-semibold text-white">{title}</h3>
        <p className="mt-4 text-base text-white/70">{description}</p>
      </div>
      <ul className="mt-6 space-y-3 text-sm text-white/60">
        {bullets.map((bullet) => (
          <li key={bullet} className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-brand-400" />
            {bullet}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}
