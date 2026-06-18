import { images } from "../../data/site";
import SectionHeader from "../SectionHeader";
import Button from "../Button";
import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container-pad">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: "easeOut" as const }}
          >
            <div className="relative overflow-hidden rounded-2xl shadow-card">
              <img
                className="aspect-[4/3] w-full object-cover"
                src={images.rural}
                alt="Indian rural family protected by healthcare insurance"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: "easeOut" as const, delay: 0.1 }}
          >
            <SectionHeader
              badge="About VInsure"
              title="Protecting Rural India's Health & Future"
              description="VInsure is committed to helping families secure quality healthcare through affordable insurance solutions and awareness initiatives."
              action={<Button to="/about">Learn More About Us</Button>}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
