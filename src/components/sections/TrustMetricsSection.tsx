import { motion } from "framer-motion";
import { ShieldCheck, MapPin, BadgeCheck, Heart } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";

const metrics = [
  { value: "10,000+", label: "Families Protected", icon: ShieldCheck },
  { value: "500+", label: "Villages Reached", icon: MapPin },
  { value: "98%", label: "Satisfaction", icon: BadgeCheck },
  { value: "Cashless", label: "Treatment Support", icon: Heart },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function TrustMetricsSection() {
  return (
    <section className="bg-surface py-24">
      <div className="container-pad">
        <SectionHeader
          centered
          label="Trust metrics"
          title="Trusted by Families Across Rural India"
          description="Our numbers reflect the trust families place in VInsure for their health protection needs."
        />
        <motion.div
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {metrics.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                variants={cardVariants}
                className="group relative overflow-hidden rounded-[1.5rem] bg-white p-8 text-center shadow-card transition-all duration-500 hover:shadow-card-hover hover:-translate-y-1"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute -right-8 -top-8 h-20 w-20 rounded-full bg-primary/[0.03] blur-2xl" />
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-primary/15 transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <p className="mt-5 text-3xl font-bold tracking-tight text-secondary">
                  {item.value}
                </p>
                <p className="mt-2 text-sm leading-6 text-ink/70">{item.label}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
