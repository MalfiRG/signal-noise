import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import LetterReveal from "@/components/LetterReveal";
import { useItemVariant, useMotionPolicy } from "@/lib/motion";
import { PANEL_CLASS } from "@/lib/panel";
import { rangeAreas, rangeHeader, type RangeArea } from "./data";

const GRID_CLASS = "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6";

const panelStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const RangePanel = ({ area }: { area: RangeArea }) => (
  <article
    data-testid={`range-panel-${area.id}`}
    className={`${PANEL_CLASS} h-full flex flex-col gap-4`}
  >
    <div className="flex flex-col gap-2">
      <h3 className="font-heading text-2xl font-bold tracking-widest text-primary">{area.label}</h3>
      {area.tag && (
        <span
          data-testid="range-tag"
          className="self-start border border-accent/50 px-2 py-0.5 text-[10px] tracking-[0.2em] text-accent"
        >
          {area.tag}
        </span>
      )}
    </div>
    <p className="text-foreground/80 text-base leading-relaxed">{area.evidence}</p>
    <ul className="flex flex-wrap gap-2">
      {area.chips.map((chip) => (
        <li key={chip} className="border border-border px-2 py-0.5 text-xs text-muted-foreground">
          {chip}
        </li>
      ))}
    </ul>
    <Link
      to={area.link.to}
      data-testid={`range-link-${area.id}`}
      data-text={area.link.label}
      className="mt-auto self-start border border-primary/50 px-4 py-2 text-sm tracking-widest text-primary hover:bg-primary/10 hover:border-primary transition-all btn-interactive glitch-hover"
    >
      {area.link.label}
    </Link>
  </article>
);

const RangeSection = () => {
  const { animationsDisabled } = useMotionPolicy();
  const itemVariant = useItemVariant();

  return (
    <section data-testid="range-section" className="pt-16 pb-8 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-12">
          <LetterReveal
            text={rangeHeader.terminal}
            tag="p"
            className="text-muted-foreground text-xs tracking-[0.3em] mb-2"
            delayPerLetter={40}
            skipAnimation={animationsDisabled}
          />
          <h2 className="font-display text-4xl font-bold text-foreground text-glow">
            {rangeHeader.headline}
          </h2>
        </div>

        {animationsDisabled ? (
          <div className={GRID_CLASS}>
            {rangeAreas.map((area) => (
              <div key={area.id}>
                <RangePanel area={area} />
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            className={GRID_CLASS}
            variants={panelStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {rangeAreas.map((area) => (
              <motion.div key={area.id} variants={itemVariant}>
                <RangePanel area={area} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default RangeSection;
