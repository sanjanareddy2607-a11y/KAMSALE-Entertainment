import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mic2,
  PenLine,
  Music2,
  CheckCircle2,
  ExternalLink,
  Loader2,
} from "lucide-react";
import { KARNATAKA_DISTRICTS } from "../data/districts";

/**
 * Existing Google Form used for heavy uploads (audio / video / photos / documents).
 * This is the SAME link already used by the site — no new form is created here.
 */
const EXISTING_UPLOAD_FORM_URL = "https://forms.gle/1HHiwMXbTDW1ap6C6";

/**
 * Vinothana Golden Singers is a MUSIC-ONLY event:
 * Singing, Music Composition and Lyrics / Songwriting.
 */
type InterestId = "singing" | "composition" | "lyrics";

const INTERESTS: { id: InterestId; label: string; icon: typeof Mic2 }[] = [
  { id: "singing", label: "Singing", icon: Mic2 },
  { id: "composition", label: "Music Composition", icon: Music2 },
  { id: "lyrics", label: "Lyrics / Songwriting", icon: PenLine },
];

type Question = {
  name: string;
  label: string;
  type?: "text" | "textarea";
  required?: boolean;
};

/** Only the questions relevant to the chosen interest are rendered. */
const CONDITIONAL_QUESTIONS: Record<InterestId, Question[]> = {
  singing: [
    {
      name: "singingStyle",
      label: "Which style do you sing? (Classical, Folk, Film, Devotional…)",
      required: true,
    },
    { name: "singingTraining", label: "Years of training / practice", required: true },
    { name: "singingLanguages", label: "Languages you can sing in", required: true },
  ],
  composition: [
    { name: "compositionStyle", label: "Composition style / genre", required: true },
    {
      name: "compositionTools",
      label: "Software or instruments you compose with",
      required: true,
    },
    { name: "compositionWorks", label: "Notable compositions", type: "textarea" },
  ],
  lyrics: [
    { name: "lyricsLanguages", label: "Languages you write in", required: true },
    {
      name: "lyricsCount",
      label: "How many songs have you written so far?",
      required: true,
    },
    {
      name: "lyricsSample",
      label: "Share a few lines of your writing",
      type: "textarea",
    },
  ],
};

export function VinothanaMusicEnquiry() {
  const [interest, setInterest] = useState<InterestId | null>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const set = (name: string, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const validate = (): Record<string, string> => {
    const next: Record<string, string> = {};
    if (!values.fullName?.trim()) next.fullName = "Please enter your full name";
    if (!values.phone?.trim()) {
      next.phone = "Please enter your phone number";
    } else if (!/^[0-9+\s-]{10,15}$/.test(values.phone.trim())) {
      next.phone = "Please enter a valid phone number";
    }
    if (!values.district?.trim()) next.district = "Please select your district";
    if (interest) {
      for (const q of CONDITIONAL_QUESTIONS[interest]) {
        if (q.required && !values[q.name]?.trim()) {
          next[q.name] = "This field is required";
        }
      }
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!interest) return;

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    // Enquiry payload — keep or wire to your existing enquiry endpoint.
    console.log("vinothana:music-enquiry", { interest, ...values });
    await new Promise((r) => setTimeout(r, 600));
    setSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-3xl bg-cream p-8 md:p-10 card-border premium-shadow text-center">
        <CheckCircle2 size={40} className="text-gold-500 mx-auto" aria-hidden="true" />
        <h3 className="font-display text-2xl font-semibold text-charcoal mt-4">
          Thank you — your enquiry has been received
        </h3>
        <p className="mt-3 text-warm-gray leading-relaxed max-w-xl mx-auto">
          Our team will contact you shortly. To share audio, video, photographs or
          documents, please use our upload form.
        </p>
        <a
          href={EXISTING_UPLOAD_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-white font-medium transition-colors hover:bg-gold-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
        >
          Upload your files
          <ExternalLink size={16} aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      <fieldset>
        <legend className="font-display text-xl font-semibold text-charcoal mb-4">
          What is your music interest?
        </legend>
        <div className="grid sm:grid-cols-3 gap-4">
          {INTERESTS.map(({ id, label, icon: Icon }) => {
            const active = interest === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setInterest(id);
                  setErrors({});
                }}
                aria-pressed={active}
                className={`rounded-2xl p-5 text-left card-border transition-all duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 ${
                  active
                    ? "bg-gold-50 premium-shadow glow-gold"
                    : "bg-white hover:glow-gold"
                }`}
              >
                <Icon size={22} className="text-gold-500" aria-hidden="true" />
                <span className="mt-3 block font-medium text-charcoal text-sm leading-snug">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {interest && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl bg-cream p-6 md:p-8 card-border premium-shadow space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field
              label="Full name"
              name="fullName"
              value={values.fullName ?? ""}
              onChange={set}
              error={errors.fullName}
              required
            />
            <Field
              label="Phone number"
              name="phone"
              value={values.phone ?? ""}
              onChange={set}
              error={errors.phone}
              required
            />
            <Field
              label="Email"
              name="email"
              value={values.email ?? ""}
              onChange={set}
            />
            <SelectField
              label="District"
              name="district"
              value={values.district ?? ""}
              onChange={set}
              error={errors.district}
              options={KARNATAKA_DISTRICTS}
              required
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {CONDITIONAL_QUESTIONS[interest].map((q) => (
              <Field
                key={q.name}
                label={q.label}
                name={q.name}
                value={values[q.name] ?? ""}
                onChange={set}
                error={errors[q.name]}
                required={q.required}
                textarea={q.type === "textarea"}
                full={q.type === "textarea"}
              />
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-8 py-3 text-white font-medium transition-colors hover:bg-gold-600 disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
            >
              {submitting && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
              Submit enquiry
            </button>
            <a
              href={EXISTING_UPLOAD_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-warm-gray hover:text-gold-600 transition-colors"
            >
              Have audio / video to share? Use the upload form
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      )}
    </form>
  );
}

const FIELD_CLASSES =
  "mt-2 w-full rounded-xl bg-white px-4 py-3 text-charcoal card-border placeholder:text-warm-gray/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500";

function RequiredMark() {
  return (
    <span className="text-red-500" aria-hidden="true">
      {" "}
      *
    </span>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  required,
  textarea,
  full,
  error,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (name: string, value: string) => void;
  required?: boolean;
  textarea?: boolean;
  full?: boolean;
  error?: string;
}) {
  const errorId = error ? `${name}-error` : undefined;
  return (
    <label className={`block ${full ? "sm:col-span-2" : ""}`}>
      <span className="text-sm font-medium text-charcoal">
        {label}
        {required && <RequiredMark />}
      </span>
      {textarea ? (
        <textarea
          name={name}
          rows={3}
          value={value}
          onChange={(e) => onChange(name, e.target.value)}
          aria-required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          className={FIELD_CLASSES}
        />
      ) : (
        <input
          type="text"
          name={name}
          value={value}
          onChange={(e) => onChange(name, e.target.value)}
          aria-required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          className={FIELD_CLASSES}
        />
      )}
      {error && (
        <span id={errorId} className="mt-1.5 block text-sm text-red-500">
          {error}
        </span>
      )}
    </label>
  );
}

function SelectField({
  label,
  name,
  value,
  onChange,
  options,
  required,
  error,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (name: string, value: string) => void;
  options: readonly string[];
  required?: boolean;
  error?: string;
}) {
  const errorId = error ? `${name}-error` : undefined;
  return (
    <label className="block">
      <span className="text-sm font-medium text-charcoal">
        {label}
        {required && <RequiredMark />}
      </span>
      <select
        name={name}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={errorId}
        className={FIELD_CLASSES}
      >
        <option value="">Select your district</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && (
        <span id={errorId} className="mt-1.5 block text-sm text-red-500">
          {error}
        </span>
      )}
    </label>
  );
}
