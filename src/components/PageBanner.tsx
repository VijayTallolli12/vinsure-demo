import { motion } from "framer-motion";

type Props = {
  title: string;
  text: string;
  image?: string;
};

export default function PageBanner({ title, text, image }: Props) {
  return (
    <section className="relative overflow-hidden bg-secondary py-24 text-white sm:py-32">
      {image && (
        <div className="absolute inset-0">
          <img 
            className="h-full w-full object-cover" 
            src={image} 
            alt="" 
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 via-secondary/60 to-secondary/90" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(245,179,53,0.2),transparent_50%)]" />
        </div>
      )}
      <motion.div className="container-pad relative text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <p className="mb-4 text-sm font-nav uppercase tracking-wide text-primary">VInsure</p>
        <h1 className="text-5xl font-display font-bold leading-tight sm:text-6xl lg:text-7xl">{title}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg font-body leading-8 text-white/85 sm:text-xl">{text}</p>
      </motion.div>
    </section>
  );
}
