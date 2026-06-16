import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, ShieldCheck, MapPin, Clock } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  phone: z.string().min(10, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email"),
  location: z.string().min(2, "Location is required"),
  requirement: z.string().min(3, "Select or enter a requirement")
});
type Values = z.infer<typeof schema>;

export default function QuoteForm() {
  const [success, setSuccess] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema) });
  const submit = () => {
    setSuccess(true);
    reset();
  };

  return (
    <div className="relative rounded-[2rem] bg-gradient-to-br from-secondary to-[#0e1b36] p-8 shadow-premium-lg md:p-10">
      <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-primary/10 to-transparent" />
      
      <div className="relative">
        {success && (
          <div className="mb-6 rounded-2xl bg-green-50 p-5 text-sm font-bold text-green-800 shadow-soft">
            <div className="flex items-center gap-3">
              <div className="grid h-8 w-8 place-items-center rounded-full bg-green-100">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
              </div>
              Your consultation request has been received. Our advisor will contact you shortly.
            </div>
          </div>
        )}
        
        <div className="mb-6 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-full bg-primary/20">
            <span className="text-2xl">📋</span>
          </div>
          <div>
            <h3 className="text-xl font-display font-bold text-white">Get a Free Quote</h3>
            <p className="text-sm font-nav text-white/80">Share your requirement and we'll help you find suitable coverage</p>
          </div>
        </div>
        
        <form onSubmit={handleSubmit(submit)} className="grid gap-6 lg:grid-cols-2" noValidate>
          <Input label="Full Name" error={errors.fullName?.message}>
            <input 
              {...register("fullName")} 
              className="focus-ring w-full rounded-2xl border-0 bg-white px-5 py-4 text-base font-body text-ink" 
              placeholder="John Doe"
            />
          </Input>
          
          <Input label="Phone Number" error={errors.phone?.message}>
            <input 
              {...register("phone")} 
              className="focus-ring w-full rounded-2xl border-0 bg-white px-5 py-4 text-base font-body text-ink" 
              placeholder="+91 9128891988"
            />
          </Input>
          
          <Input label="Email Address" error={errors.email?.message}>
            <input 
              {...register("email")} 
              type="email"
              className="focus-ring w-full rounded-2xl border-0 bg-white px-5 py-4 text-base font-body text-ink" 
              placeholder="john@example.com"
            />
          </Input>
          
          <Input label="Location" error={errors.location?.message}>
            <div className="relative">
              <input 
                {...register("location")} 
                className="focus-ring w-full rounded-2xl border-0 bg-white px-5 py-4 text-base font-body text-ink" 
                placeholder="Village, District, State"
              />
              <MapPin className="absolute right-4 top-4 h-5 w-5 text-ink/40" />
            </div>
          </Input>
          
          <div className="lg:col-span-2">
            <Input label="Insurance Requirement" error={errors.requirement?.message}>
              <div className="relative">
                <select 
                  {...register("requirement")} 
                  className="focus-ring w-full appearance-none rounded-2xl border-0 bg-white px-5 py-4 text-base font-body text-ink"
                >
                  <option value="">Select requirement</option>
                  <option>Rural Health Insurance</option>
                  <option>Family Protection Plan</option>
                  <option>Individual Health Insurance</option>
                  <option>Claims Assistance</option>
                </select>
                <Clock className="absolute right-4 top-4 h-5 w-5 text-ink/40" />
              </div>
            </Input>
          </div>
          
          <div className="lg:col-span-2 mt-2">
            <div className="flex flex-wrap items-center gap-6 text-sm font-body text-white/80">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-green-400" />
                <span>Free consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-400" />
                <span>No commitment required</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-green-400" />
                <span>Response within 24 hours</span>
              </div>
            </div>
          </div>
          
          <button 
            className="focus-ring mt-4 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-primary px-8 text-base font-nav font-semibold text-secondary transition-all duration-300 hover:bg-[#e4a22c] hover:scale-105 shadow-premium hover:shadow-premium-lg lg:w-auto lg:self-end"
            type="submit"
          >
            Get Free Quote <CheckCircle2 className="h-5 w-5" />
          </button>
        </form>
      </div>
    </div>
  );
}

function Input({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="grid gap-2 text-sm font-nav font-semibold text-white">
      {label}
      <div className="relative">
        {children}
      </div>
      {error && <span className="text-xs font-semibold text-primary">{error}</span>}
    </label>
  );
}
