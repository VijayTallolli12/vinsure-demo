import { zodResolver } from "@hookform/resolvers/zod";
import { Send, ShieldCheck, Lock } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  mobile: z.string().min(10, "Enter a valid mobile number"),
  email: z.string().email("Enter a valid email address"),
  subject: z.string().min(3, "Subject is required"),
  message: z.string().min(10, "Message should be at least 10 characters")
});

type Values = z.infer<typeof schema>;

export default function ContactForm() {
  const [success, setSuccess] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema) });
  const submit = () => {
    setSuccess(true);
    reset();
  };

  return (
    <div className="relative rounded-[1.75rem] bg-white p-8 shadow-card md:p-10">
      <div className="absolute inset-0 rounded-[1.75rem] bg-gradient-to-br from-primary/5 to-transparent" />
      
      <div className="relative">
        {success && (
          <div className="mb-6 rounded-2xl bg-green-50 p-5 text-sm font-semibold text-green-800 shadow-soft">
            <div className="flex items-center gap-3">
              <div className="grid h-8 w-8 place-items-center rounded-full bg-green-100">
                <Send className="h-4 w-4 text-green-600" />
              </div>
              Thank you for contacting VInsure. Our team will get back to you shortly.
            </div>
          </div>
        )}
        
        <form onSubmit={handleSubmit(submit)} className="grid gap-6" noValidate>
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Full Name" error={errors.fullName?.message}>
              <input 
                {...register("fullName")} 
                className="focus-ring w-full rounded-2xl border-0 bg-surface px-5 py-4 text-base font-body text-ink" 
                placeholder="John Doe"
              />
            </Field>
            <Field label="Mobile Number" error={errors.mobile?.message}>
              <input 
                {...register("mobile")} 
                className="focus-ring w-full rounded-2xl border-0 bg-surface px-5 py-4 text-base font-body text-ink" 
                placeholder="+91 9128891988"
              />
            </Field>
          </div>
          
          <Field label="Email Address" error={errors.email?.message}>
            <input 
              {...register("email")} 
              type="email"
              className="focus-ring w-full rounded-2xl border-0 bg-surface px-5 py-4 text-base font-body text-ink" 
              placeholder="john@example.com"
            />
          </Field>
          
          <Field label="Subject" error={errors.subject?.message}>
            <input 
              {...register("subject")} 
              className="focus-ring w-full rounded-2xl border-0 bg-surface px-5 py-4 text-base font-body text-ink" 
              placeholder="Inquiry about health insurance"
            />
          </Field>
          
          <Field label="Message" error={errors.message?.message}>
            <textarea 
              {...register("message")} 
              rows={5}
              className="focus-ring w-full rounded-2xl border-0 bg-surface px-5 py-4 text-base font-body text-ink resize-none" 
              placeholder="I need help choosing the right insurance plan for my family..."
            />
          </Field>
          
          <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm font-body text-ink/70">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <span>Your data is secure and private</span>
            </div>
            <div className="flex items-center gap-2 text-sm font-body text-ink/70">
              <Lock className="h-4 w-4 text-primary" />
              <span>Encrypted connection</span>
            </div>
          </div>
          
          <button 
            className="focus-ring mt-4 inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-primary px-8 text-base font-nav font-semibold text-secondary transition-all duration-300 hover:bg-[#e4a22c] hover:scale-[1.03] shadow-card hover:shadow-card-hover"
            type="submit"
          >
            Send Message <Send className="h-5 w-5" />
          </button>
        </form>
      </div>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="grid gap-2 text-sm font-nav font-semibold text-secondary">
      {label}
      <div className="relative">
        {children}
      </div>
      {error && <span className="text-xs font-semibold text-red-600">{error}</span>}
    </label>
  );
}
