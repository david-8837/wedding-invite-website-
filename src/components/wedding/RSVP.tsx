import { useState } from "react";
import { z } from "zod";
import { motion, AnimatePresence } from "motion/react";
import { Heart, ChevronDown } from "lucide-react";
import floral from "@/assets/wedding/floral-border.png";

const schema = z.object({
  full_name: z.string().trim().min(2, "Please enter your full name").max(80),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  attending: z.enum(["yes", "no"]),
  relation: z.string().optional().or(z.literal("")),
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
    
    // Combine relation into the message to avoid needing a database schema change
    let finalMessage = parsed.data.message || "";
    if (parsed.data.relation) {
      finalMessage = `[Relation: ${parsed.data.relation}]\n\n${finalMessage}`;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "c57e738d-9c88-4aa7-b447-265eda3eb001",
          subject: "New Wedding RSVP",
          "Full Name": parsed.data.full_name,
          "Phone Number": parsed.data.phone || "Not provided",
          "Attending": parsed.data.attending === "yes" ? "Yes, I will attend" : "Sadly cannot",
          "Relation": parsed.data.relation || "Not provided",
          "Message": parsed.data.message || "No message",
        }),
      });

      const result = await response.json();
      setSubmitting(false);

      if (result.success) {
        setDone(true);
      } else {
        setError(result.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setSubmitting(false);
      setError("Network error. Please try again later.");
    }
  }

  return (
    <section id="rsvp" className="relative bg-burgundy text-ivory">
      <div className="absolute top-0 left-0 right-0 z-20 -translate-y-[40%] pointer-events-none">
        <img
          src={floral}
          alt=""
          className="w-[120%] -ml-[10%] max-w-none h-auto select-none sm:w-full sm:ml-0"
          loading="lazy"
        />
      </div>
      <div className="relative z-30 mx-auto max-w-xl px-6 pb-24 pt-12 text-center sm:pb-32 sm:pt-20">
        <h2 className="text-5xl sm:text-6xl leading-tight" style={{ fontFamily: "Great Vibes, cursive" }}>
          Blessings &amp; Wishes
        </h2>
        <div className="gold-divider mx-auto mt-6 w-32" />
        <p
          className="mx-auto mt-8 max-w-md text-lg text-balance text-ivory/85"
          style={{ fontFamily: "Cormorant Garamond, serif" }}
        >
          We warmly request the honor of your presence to bless our union. Please let us know if you will be joining our joyous celebration.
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
                  Your warm response has been received. We eagerly look forward to celebrating with you.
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
                <div className="grid grid-cols-1 gap-4">
                  <Select
                    label="Will You Attend?"
                    name="attending"
                    options={[
                      { value: "yes", label: "Yes, I will attend" },
                      { value: "no", label: "Sadly cannot" },
                    ]}
                    required
                  />
                </div>

                <Field
                  label="Your Relationship to the Couple"
                  name="relation"
                  placeholder="e.g., Friend, Cousin, Uncle, Colleague, Family Friend"
                />
                <Field label="Special Message or Blessings for the Couple" name="message" textarea />

                {error && (
                  <p className="text-sm text-rose-200">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 w-full rounded-full bg-ivory px-8 py-4 text-sm tracking-[0.4em] uppercase text-burgundy transition hover:bg-cream disabled:opacity-60"
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  {submitting ? "Sending…" : "SEND"}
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
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  defaultValue?: string;
  textarea?: boolean;
  min?: number;
  max?: number;
  placeholder?: string;
}) {
  const baseClass =
    "w-full rounded-sm border border-ivory/30 bg-ivory/5 px-4 py-3 text-ivory placeholder:text-ivory/40 outline-none focus:border-gold focus:bg-ivory/10";
  return (
    <label className="block">
      <span className="mb-1 block text-xs tracking-[0.3em] uppercase text-ivory/70" style={{ fontFamily: "Playfair Display, serif" }}>
        {label}{required && " *"}
      </span>
      {textarea ? (
        <textarea name={name} rows={3} placeholder={placeholder} className={baseClass} />
      ) : (
        <input
          name={name}
          type={type}
          required={required}
          defaultValue={defaultValue}
          min={min}
          max={max}
          placeholder={placeholder}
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
  const [isOpen, setIsOpen] = useState(false);
  const [value, setValue] = useState("");

  const selectedOption = options.find((o) => o.value === value);

  return (
    <div className="relative block text-left">
      <span className="mb-1 block text-xs tracking-[0.3em] uppercase text-ivory/70" style={{ fontFamily: "Playfair Display, serif" }}>
        {label}{required && " *"}
      </span>
      <input type="hidden" name={name} value={value} required={required} />
      
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between rounded-sm border border-ivory/30 bg-ivory/5 px-4 py-3 text-ivory outline-none focus:border-gold focus:bg-ivory/10 transition-colors"
      >
        <span className={value ? "text-ivory" : "text-ivory/40"}>
          {selectedOption ? selectedOption.label : "Select an option..."}
        </span>
        <ChevronDown className={`w-4 h-4 text-gold transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <motion.ul
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute z-50 mt-2 w-full overflow-hidden rounded-sm border border-gold/40 bg-burgundy shadow-2xl"
            >
              {options.map((o) => (
                <li
                  key={o.value}
                  onClick={() => {
                    setValue(o.value);
                    setIsOpen(false);
                  }}
                  className={`cursor-pointer px-4 py-3 text-ivory transition-colors hover:bg-gold/20 hover:text-gold ${value === o.value ? "bg-gold/10 text-gold" : ""}`}
                >
                  {o.label}
                </li>
              ))}
            </motion.ul>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
