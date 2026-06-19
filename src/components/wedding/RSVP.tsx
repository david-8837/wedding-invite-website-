import { useState } from "react";
import { z } from "zod";
import { motion, AnimatePresence } from "motion/react";
import { Heart } from "lucide-react";
import floral from "@/assets/wedding/floral-border.png";
import { supabase } from "@/integrations/supabase/client";

const schema = z.object({
  full_name: z.string().trim().min(2, "Please enter your full name").max(80),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  guests: z.coerce.number().int().min(1).max(10),
  attending: z.enum(["yes", "no"]),
  meal: z.string().trim().max(40).optional().or(z.literal("")),
  message: z.string().trim().max(500).optional().or(z.literal("")),
});

export function RSVP() {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setSubmitting(true);
    const { error } = await (supabase.from("rsvps") as any).insert(parsed.data);
    setSubmitting(false);
    if (error) {
      setError("Something went wrong. Please try again.");
      return;
    }
    setDone(true);
  }

  return (
    <section id="rsvp" className="relative bg-burgundy text-ivory">
      <img
        src={floral}
        alt=""
        className="pointer-events-none -mt-12 w-full -scale-y-100 select-none"
        loading="lazy"
      />
      <div className="mx-auto max-w-xl px-6 pb-24 pt-4 text-center sm:pb-32">
        <h2 className="text-5xl sm:text-6xl" style={{ fontFamily: "Great Vibes, cursive" }}>
          Confirm Your Attendance
        </h2>
        <div className="gold-divider mx-auto mt-6 w-32" />
        <p
          className="mx-auto mt-8 max-w-md text-lg text-ivory/85"
          style={{ fontFamily: "Cormorant Garamond, serif" }}
        >
          To help us prepare for a joyful celebration, kindly confirm your
          attendance.
        </p>

        <div className="mt-10">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-sm border border-gold/40 bg-ivory/10 p-10 backdrop-blur"
              >
                <Heart className="mx-auto h-10 w-10 fill-gold text-gold" />
                <p
                  className="mt-4 text-3xl text-ivory"
                  style={{ fontFamily: "Great Vibes, cursive" }}
                >
                  Thank you!
                </p>
                <p className="mt-2 text-ivory/85" style={{ fontFamily: "Cormorant Garamond, serif" }}>
                  Your response has been received. We can't wait to celebrate with
                  you.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={onSubmit}
                className="space-y-4 text-left"
              >
                <Field label="Full Name" name="full_name" required />
                <Field label="Phone Number" name="phone" type="tel" />
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Number of Guests" name="guests" type="number" defaultValue="1" min={1} max={10} required />
                  <Select
                    label="Attending?"
                    name="attending"
                    options={[
                      { value: "yes", label: "Yes, joyfully" },
                      { value: "no", label: "Sadly cannot" },
                    ]}
                    required
                  />
                </div>
                <Select
                  label="Meal Preference"
                  name="meal"
                  options={[
                    { value: "", label: "—" },
                    { value: "regular", label: "Regular" },
                    { value: "vegetarian", label: "Vegetarian" },
                    { value: "vegan", label: "Vegan" },
                    { value: "gluten_free", label: "Gluten-free" },
                  ]}
                />
                <Field label="Message for the Couple" name="message" textarea />

                {error && (
                  <p className="text-sm text-rose-200">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 w-full rounded-full bg-ivory px-8 py-4 text-sm tracking-[0.4em] uppercase text-burgundy transition hover:bg-cream disabled:opacity-60"
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  {submitting ? "Sending…" : "RSVP"}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  defaultValue,
  textarea,
  min,
  max,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  defaultValue?: string;
  textarea?: boolean;
  min?: number;
  max?: number;
}) {
  const baseClass =
    "w-full rounded-sm border border-ivory/30 bg-ivory/5 px-4 py-3 text-ivory placeholder:text-ivory/40 outline-none focus:border-gold focus:bg-ivory/10";
  return (
    <label className="block">
      <span className="mb-1 block text-xs tracking-[0.3em] uppercase text-ivory/70" style={{ fontFamily: "Playfair Display, serif" }}>
        {label}{required && " *"}
      </span>
      {textarea ? (
        <textarea name={name} rows={3} className={baseClass} />
      ) : (
        <input
          name={name}
          type={type}
          required={required}
          defaultValue={defaultValue}
          min={min}
          max={max}
          className={baseClass}
        />
      )}
    </label>
  );
}

function Select({
  label,
  name,
  options,
  required,
}: {
  label: string;
  name: string;
  options: { value: string; label: string }[];
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs tracking-[0.3em] uppercase text-ivory/70" style={{ fontFamily: "Playfair Display, serif" }}>
        {label}{required && " *"}
      </span>
      <select
        name={name}
        required={required}
        defaultValue=""
        className="w-full rounded-sm border border-ivory/30 bg-ivory/5 px-4 py-3 text-ivory outline-none focus:border-gold focus:bg-ivory/10"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-burgundy text-ivory">
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
