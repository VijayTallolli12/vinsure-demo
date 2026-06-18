import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { processStepsSpec } from "../../data/site";
import SectionHeader from "../SectionHeader";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } },
};

export default function ProcessSteps() {
  return (
    <section className="py-24 bg-surface">
      <div className="container-pad">
        <SectionHeader
          centered
          badge="How it works"
          title="Simple Steps To Stay Protected"
        />
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 flex items-start justify-center gap-0 md:gap-4"
        >
          {processStepsSpec.map((step, i) => (
            <motion.div key={step.number} variants={item} className="flex items-center gap-0 md:gap-4">
              <div className="group relative w-full max-w-[240px] text-center">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-primary text-white text-2xl font-bold shadow-card transition-transform duration-300 group-hover:scale-110 group-hover:shadow-card-hover">
                  {step.number}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-body">{step.description}</p>
              </div>
              {i < processStepsSpec.length - 1 && (
                <div className="hidden md:flex items-center mx-4">
                  <ArrowRight className="h-6 w-6 text-primary/30" />
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10 flex items-center justify-center gap-2 md:hidden">
          {processStepsSpec.map((step, i) => (
            <div key={step.number} className="flex items-center">
              <div className={`h-2 w-2 rounded-full ${i < processStepsSpec.length - 1 ? "bg-primary" : "bg-primary/30"}`} />
              {i < processStepsSpec.length - 1 && <div className="h-0.5 w-8 bg-primary/20" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
