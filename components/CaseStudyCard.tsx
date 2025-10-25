import { motion } from "framer-motion";

type Props = {
  title: string;
  metric: string;
  summary: string;
  tags: string[];
};

export default function CaseStudyCard({ title, metric, summary, tags }: Props) {
  return (
    <motion.article
      className="glass-panel flex h-full flex-col justify-between rounded-[30px] p-8"
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      <div>
        <p className="text-sm uppercase tracking-widest text-brand-200">{metric}</p>
        <h3 className="mt-4 text-2xl font-semibold text-white">{title}</h3>
        <p className="mt-4 text-base text-white/70">{summary}</p>
      </div>
      <div className="mt-8 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60">
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
