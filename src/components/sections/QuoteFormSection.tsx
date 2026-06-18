import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Button from "../Button";

const schema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Enter a valid email"),
  mobile: z.string().min(10, "Enter a valid mobile number"),
  consent: z.literal(true, { errorMap: () => ({ message: "You must agree to proceed" }) }),
});

type Values = z.infer<typeof schema>;

export default function QuoteFormSection() {
  const [success, setSuccess] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema) });

  const submit = () => {
    setSuccess(true);
    reset();
  };

  return (
    <section className="relative overflow-hidden py-24 bg-primary">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,185,66,0.08),transparent_60%)]" />

      <div className="container-pad relative">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-semibold tracking-tight text-white">
            Get A Free Quote Now
          </h2>
          <p className="mt-4 text-base leading-7 text-white/70">
            Share your details and our team will help you find suitable coverage for your family.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-xl rounded-2xl bg-white/10 backdrop-blur-sm p-8 shadow-[0_8px_32px_rgba(0,0,0,0.2)] md:p-10">
          {success && (
            <div className="mb-6 flex items-center gap-3 rounded-xl bg-green-50 p-4 text-sm font-semibold text-green-800">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
              Your request has been received. We&rsquo;ll contact you shortly.
            </div>
          )}

          <form onSubmit={handleSubmit(submit)} className="grid gap-5" noValidate>
            <div>
              <input
                {...register("fullName")}
                className="focus-ring w-full rounded-xl border-0 bg-white px-5 py-4 text-base text-ink placeholder:text-ink-muted"
                placeholder="Full Name"
              />
              {errors.fullName && <p className="mt-1 text-xs text-secondary">{errors.fullName.message}</p>}
            </div>
            <div>
              <input
                {...register("email")}
                type="email"
                className="focus-ring w-full rounded-xl border-0 bg-white px-5 py-4 text-base text-ink placeholder:text-ink-muted"
                placeholder="Email Address"
              />
              {errors.email && <p className="mt-1 text-xs text-secondary">{errors.email.message}</p>}
            </div>
            <div>
              <input
                {...register("mobile")}
                className="focus-ring w-full rounded-xl border-0 bg-white px-5 py-4 text-base text-ink placeholder:text-ink-muted"
                placeholder="Mobile Number"
              />
              {errors.mobile && <p className="mt-1 text-xs text-secondary">{errors.mobile.message}</p>}
            </div>

            <label className="flex items-start gap-3 text-sm text-white/80">
              <input
                type="checkbox"
                {...register("consent")}
                className="mt-1 h-4 w-4 rounded border-white/30 bg-white/10 text-secondary focus:ring-secondary"
              />
              I agree to be contacted regarding insurance plans.
            </label>
            {errors.consent && <p className="text-xs text-secondary -mt-2">{errors.consent.message}</p>}

            <Button type="submit" variant="primary" glow className="w-full">
              Get A Free Quote Now <ShieldCheck className="h-5 w-5" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
