import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { highlights } from "../../data/site";
import { iconFor } from "../IconMap";
import SectionHeader from "../SectionHeader";
import Button from "../Button";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function HighlightCards() {
  return (
    <section className="py-24 bg-surface">
      <div className="container-pad">
        <SectionHeader
          centered
          badge="Protection made simple"
          title="Built Around Real Family Needs"
          description="Insurance solutions designed specifically for rural and semi-urban families."
        />
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 grid gap-6 md:grid-cols-3"
        >
          {highlights.map((h) => {
            const Icon = iconFor(h.icon);
            return (
              <motion.div
                key={h.title}
                variants={item}
                className="group rounded-2xl bg-white p-8 shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1"
              >
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-ink">{h.title}</h3>
                <p className="mt-3 leading-7 text-ink-body">{h.description}</p>
                <div className="mt-6">
                  <Button to="/services" variant="ghost" className="px-0 py-0 text-sm shadow-none hover:shadow-none hover:translate-x-1">
                    Learn More <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
