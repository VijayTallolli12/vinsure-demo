import { zodResolver } from "@hookform/resolvers/zod";
import { Send, ShieldCheck, Lock, Users } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z.object({ email: z.string().email("Enter a valid email address") });
type FormValues = z.infer<typeof schema>;

export default function NewsletterForm({ dark = false }: { dark?: boolean }) {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const submit = () => {
    setSent(true);
    reset();
  };

  return (
    <div className="relative rounded-2xl bg-white/95 shadow-premium-lg md:rounded-[1.75rem]">
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/[0.06] to-transparent md:rounded-[1.75rem]" />
      <div className="absolute -top-3 -right-3 h-20 w-20 rounded-full bg-primary/10 blur-2xl" />
      <div className="absolute -bottom-4 -left-4 h-16 w-16 rounded-full bg-secondary/[0.06] blur-xl" />
      
      <div className="relative p-4 md:p-8">
        <div className="mb-3 flex items-center gap-3 md:mb-5">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-secondary md:h-12 md:w-12">
            <ShieldCheck className="h-5 w-5 text-primary md:h-6 md:w-6" />
          </div>
          <div>
            <h3 className="text-base font-display font-bold text-secondary leading-tight md:text-xl">
              Health Insurance Tips For Your Family
            </h3>
          </div>
        </div>
        
        <p className="mb-4 text-sm font-body leading-5 text-ink/75 md:mb-5 md:text-base md:leading-6">
          Get health insurance tips, claim guidance, and updates designed for rural families.
        </p>
        
        <form onSubmit={handleSubmit(submit)} className="mb-3 grid gap-2 md:mb-5 md:grid-cols-[1fr_auto] md:gap-3">
          <label className="sr-only" htmlFor="newsletter-email">Email address</label>
          <div className="relative">
            <input
              id="newsletter-email"
              className="focus-ring h-11 w-full rounded-xl border-0 bg-surface px-4 text-sm font-body text-ink ring-1 ring-secondary/10 placeholder:text-ink/40 transition-all focus:ring-2 focus:ring-primary/30 md:h-12 md:rounded-2xl md:px-5 md:text-base"
              placeholder="Enter your email"
              {...register("email")}
            />
          </div>
          <button 
            className="focus-ring inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-nav font-semibold text-secondary transition-all duration-300 hover:bg-[#e4a22c] active:scale-[0.97] md:h-12 md:rounded-2xl md:px-8 md:text-base"
            type="submit"
          >
            Subscribe Now <Send className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
          </button>
        </form>
        
        <div className="flex flex-wrap items-center gap-3 text-xs font-body text-ink/60 md:gap-5 md:text-sm">
          <span className="inline-flex items-center gap-1.5 md:gap-2">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-primary md:h-4 md:w-4" />
            No Spam
          </span>
          <span className="inline-flex items-center gap-1.5 md:gap-2">
            <Lock className="h-3.5 w-3.5 shrink-0 text-primary md:h-4 md:w-4" />
            Privacy Protected
          </span>
          <span className="inline-flex items-center gap-1.5 md:gap-2">
            <Users className="h-3.5 w-3.5 shrink-0 text-primary md:h-4 md:w-4" />
            10,000+ Families Guided
          </span>
        </div>
        
        {(errors.email || sent) && (
          <div className={`mt-4 rounded-xl border p-3 text-xs font-nav font-semibold md:mt-5 md:rounded-2xl md:p-4 md:text-sm ${
            errors.email
              ? "border-red-200 bg-red-50 text-red-700"
              : "border-primary/20 bg-primary/[0.06] text-secondary"
          }`}>
            {errors.email?.message ?? "You're subscribed! We'll send health protection updates to your inbox."}
          </div>
        )}
      </div>
    </div>
  );
}
