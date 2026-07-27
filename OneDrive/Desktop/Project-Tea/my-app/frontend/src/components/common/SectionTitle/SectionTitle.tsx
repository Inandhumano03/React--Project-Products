import { motion } from "framer-motion";
import type{ SectionTitleProps } from "./section-title";

const SectionTitle = ({
  badge,
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionTitleProps) => {
  const alignment =
    align === "left"
      ? "items-start text-left"
      : "items-center text-center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`flex flex-col ${alignment} ${className}`}
    >
      {badge && (
        <span
          className="
            mb-3
            rounded-full
            border
            border-amber-500/40
            bg-amber-500/10
            px-4
            py-1
            text-xs
            font-semibold
            uppercase
            tracking-[0.3em]
            text-amber-400
          "
        >
          {badge}
        </span>
      )}

      <h2
        className="
          max-w-3xl
          font-serif
          text-4xl
          font-bold
          leading-tight
          text-w

          md:text-5xl
          lg:text-6xl
        "
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className="
            mt-6
            max-w-2xl
            text-base
            leading-8
            text-zinc-400

            md:text-lg
          "
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionTitle;