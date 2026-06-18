import { motion } from "framer-motion";
import { coverages } from "../../data/site";
import { iconFor } from "../IconMap";
import SectionHeader from "../SectionHeader";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } },
};

export default function CoverageSection() {
  return (
    <section className="relative overflow-hidden py-24 bg-primary">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(245,185,66,0.08),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(245,185,66,0.05),transparent_50%)]" />

      <div className="container-pad relative">
        <SectionHeader
          centered
          light
          badge="Coverage"
          title="Complete Health Insurance Support"
          description="Everything you need to secure your family's future."
        />
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {coverages.map((c) => {
            const Icon = iconFor(c.icon);
            return (
              <motion.div
                key={c.title}
                variants={item}
                className="group rounded-2xl bg-white/10 backdrop-blur-sm p-8 shadow-[0_8px_32px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(0,0,0,0.3)]"
              >
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-secondary/20 text-secondary transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{c.title}</h3>
                <p className="mt-3 leading-7 text-white/70">{c.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
