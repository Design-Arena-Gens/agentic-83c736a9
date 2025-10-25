import { motion } from "framer-motion";

type Props = {
  index: number;
  title: string;
  content: string;
};

export default function ProcessStep({ index, title, content }: Props) {
  return (
    <motion.div
      className="glass-panel rounded-[28px] p-6"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <div className="mb-3 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 text-lg font-semibold text-white">
          {index}
        </span>
        <h3 className="text-xl font-semibold text-white">{title}</h3>
      </div>
      <p className="text-base text-white/70">{content}</p>
    </motion.div>
  );
}
