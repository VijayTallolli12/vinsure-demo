import { ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

type Props = {
  title: string;
  text: string;
  image?: string;
  label?: string;
};

export default function PageBanner({ title, text, image, label = "VInsure" }: Props) {
  return (
    <section className="relative flex min-h-[400px] items-center overflow-hidden bg-gradient-to-br from-[#102A56] to-[#183B75] text-white">
      {image && (
        <div className="absolute inset-0">
          <img
            className="h-full w-full object-cover object-[center_25%]"
            src={image}
            alt=""
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/75 to-primary/65" />
        </div>
      )}
      <ShieldCheck className="absolute top-8 right-[8%] h-28 w-28 text-white/[0.04] hidden sm:block" />
      <ShieldCheck className="absolute bottom-8 left-[6%] h-20 w-20 text-white/[0.03] hidden sm:block" />
      <div className="absolute top-1/4 right-[35%] h-40 w-40 rounded-full bg-secondary/5 blur-[80px]" />
      <div className="absolute bottom-1/4 left-[20%] h-24 w-24 rounded-full bg-secondary/[0.03] blur-[60px]" />

      <div className="container-pad relative w-full py-10 sm:py-8">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {label && (
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
              {label}
            </p>
          )}
          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-white/80 sm:text-base sm:leading-7">
            {text}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
