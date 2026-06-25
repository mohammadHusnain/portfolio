"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import { Check, Loader2, Mail, Send } from "lucide-react";
import {
  Bird,
  PaperPlane,
  RingedPlanet,
  SpherePlanet,
} from "@/components/space/CelestialDecor";
import { Magnetic } from "@/components/ui/Magnetic";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { profile } from "@/data/profile";
import { contactSchema } from "@/lib/contactSchema";
import type { ContactFormInput } from "@/lib/contactSchema";
import { useScrollReveal } from "@/lib/motion";

const contactFields = ["name", "email", "message"] as const;

type ContactField = (typeof contactFields)[number];

type ContactFormErrors = Partial<Record<ContactField, string>>;

type SubmitState = "idle" | "submitting" | "success" | "error";

const initialFormState: ContactFormInput = {
  email: "",
  message: "",
  name: "",
};

function isContactField(value: string): value is ContactField {
  return contactFields.includes(value as ContactField);
}

function getFirstError(errors: string[] | undefined): string | undefined {
  return errors?.[0];
}

export function Contact() {
  const sectionRef = useScrollReveal<HTMLElement>({
    itemSelector: "[data-reveal-item]",
    stagger: 0.08,
  });
  const [form, setForm] = useState<ContactFormInput>(initialFormState);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const shakeControls = useAnimationControls();

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const field = event.target.name;

    if (!isContactField(field)) {
      return;
    }

    setForm((current) => ({
      ...current,
      [field]: event.target.value,
    }));
    setErrors((current) => ({
      ...current,
      [field]: undefined,
    }));
    setSubmitState("idle");
    setStatusMessage("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = contactSchema.safeParse(form);

    if (!validation.success) {
      const fieldErrors = validation.error.flatten().fieldErrors;

      setErrors({
        email: getFirstError(fieldErrors.email),
        message: getFirstError(fieldErrors.message),
        name: getFirstError(fieldErrors.name),
      });
      setSubmitState("error");
      setStatusMessage("Please fix the highlighted fields.");
      void shakeControls.start({ x: [0, -8, 8, -5, 5, 0] });
      return;
    }

    setSubmitState("submitting");
    setErrors({});
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        body: JSON.stringify(validation.data),
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
      });
      const payload = (await response.json()) as {
        errors?: Partial<Record<ContactField, string[]>>;
        message?: string;
      };

      if (!response.ok) {
        setErrors({
          email: getFirstError(payload.errors?.email),
          message: getFirstError(payload.errors?.message),
          name: getFirstError(payload.errors?.name),
        });
        setSubmitState("error");
        setStatusMessage(payload.message ?? "Message could not be sent.");
        void shakeControls.start({ x: [0, -8, 8, -5, 5, 0] });
        return;
      }

      setSubmitState("success");
      setStatusMessage(payload.message ?? "Message sent successfully.");
      setForm(initialFormState);
    } catch {
      setSubmitState("error");
      setStatusMessage("Network error. Please email me directly.");
      void shakeControls.start({ x: [0, -8, 8, -5, 5, 0] });
    }
  }

  const inputClassName =
    "peer w-full rounded-full border border-cyan-200/20 bg-slate-950/60 px-4 pb-3 pt-8 text-white outline-none shadow-inset transition-[border-color,box-shadow,background-color] placeholder:text-transparent focus:border-cyan-200 focus:bg-slate-950/70 focus:shadow-[0_0_0_3px_rgba(103,232,249,0.14)] disabled:opacity-60 sm:px-5";
  const textAreaClassName = `${inputClassName} min-h-36 resize-y rounded-[1.5rem] sm:min-h-44`;
  const labelClassName =
    "pointer-events-none absolute left-4 top-3 text-[0.68rem] font-semibold uppercase text-cyan-100/70 transition-colors peer-focus:text-cyan-100 sm:left-5";
  const isSubmitting = submitState === "submitting";

  return (
    <section
      className="section-pad scroll-mt-18"
      data-section="contact"
      id="contact"
      ref={sectionRef}
    >
      <div className="celestial-layer">
        <PaperPlane
          className="celestial-hide-mobile"
          opacity={0.36}
          position={{ right: "18vw", top: "7%" }}
        />
        <RingedPlanet
          className="celestial-hide-mobile"
          opacity={0.34}
          position={{ right: "-5.5rem", top: "4%" }}
          size={190}
          tilt={-15}
        />
        <SpherePlanet
          className="celestial-hide-mobile"
          opacity={0.32}
          position={{ right: "9vw", top: "25%" }}
          size={96}
        />
        <Bird opacity={0.36} position={{ right: "34vw", top: "12%" }} />
      </div>

      <div className="portfolio-container relative z-10">
        <div className="mx-auto max-w-4xl text-center" data-reveal-item>
          <p className="section-kicker">CONTACT</p>
          <SplitHeading
            accent="something."
            accentStyle="gradient-teal"
            lead="Let's build"
          />
          <div className="mt-6 inline-flex max-w-full flex-wrap items-center justify-center rounded-panel border border-white/65 bg-white/80 px-4 py-3 text-center text-small font-semibold text-[#071528] shadow-[0_18px_48px_rgba(120,53,15,0.14)] backdrop-blur sm:mt-7 sm:rounded-full sm:px-5">
            <Mail aria-hidden="true" className="mr-2 h-4 w-4 shrink-0" />
            <span className="min-w-0 break-all">{profile.contact.email}</span>
          </div>
        </div>

        <motion.form
          animate={shakeControls}
          className="contact-panel glass-panel glass-dusk relative mx-auto mt-10 max-w-4xl overflow-hidden p-4 sm:mt-12 sm:p-7 lg:p-9"
          data-reveal-item
          noValidate
          onSubmit={handleSubmit}
          transition={{ duration: 0.42 }}
        >
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-cyan-200/10 blur-3xl" />
          <div className="relative z-10 grid gap-5">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="contact-field relative block">
                <input
                  aria-invalid={Boolean(errors.name)}
                  className={inputClassName}
                  disabled={isSubmitting}
                  name="name"
                  onChange={handleChange}
                  placeholder="Name"
                  suppressHydrationWarning
                  value={form.name}
                />
                <span className={labelClassName}>Your Name</span>
                <AnimatePresence>
                  {errors.name ? (
                    <motion.span
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2 block text-small normal-case text-coral"
                      exit={{ opacity: 0, y: -6 }}
                      initial={{ opacity: 0, y: -6 }}
                    >
                      {errors.name}
                    </motion.span>
                  ) : null}
                </AnimatePresence>
              </label>

              <label className="contact-field relative block">
                <input
                  aria-invalid={Boolean(errors.email)}
                  className={inputClassName}
                  disabled={isSubmitting}
                  name="email"
                  onChange={handleChange}
                  placeholder="Email"
                  suppressHydrationWarning
                  type="email"
                  value={form.email}
                />
                <span className={labelClassName}>Your Email</span>
                <AnimatePresence>
                  {errors.email ? (
                    <motion.span
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2 block text-small normal-case text-coral"
                      exit={{ opacity: 0, y: -6 }}
                      initial={{ opacity: 0, y: -6 }}
                    >
                      {errors.email}
                    </motion.span>
                  ) : null}
                </AnimatePresence>
              </label>
            </div>

            <label className="contact-field relative block">
              <textarea
                aria-invalid={Boolean(errors.message)}
                className={textAreaClassName}
                disabled={isSubmitting}
                name="message"
                onChange={handleChange}
                placeholder="Message"
                suppressHydrationWarning
                value={form.message}
              />
              <span className={labelClassName}>Your Message</span>
              <AnimatePresence>
                {errors.message ? (
                  <motion.span
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-2 block text-small normal-case text-coral"
                    exit={{ opacity: 0, y: -6 }}
                    initial={{ opacity: 0, y: -6 }}
                  >
                    {errors.message}
                  </motion.span>
                ) : null}
              </AnimatePresence>
            </label>

            <Magnetic className="contact-field w-full" strength={14}>
              <button
                className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full border border-cyan-200/45 bg-slate-950/70 px-5 py-4 text-small font-bold uppercase text-white shadow-[0_0_34px_rgba(103,232,249,0.16),inset_0_1px_0_rgba(255,255,255,0.12)] transition-[border-color,box-shadow,transform] hover:-translate-y-0.5 hover:border-cyan-100 hover:shadow-[0_0_48px_rgba(103,232,249,0.25),inset_0_1px_0_rgba(255,255,255,0.16)] focus-ring disabled:pointer-events-none disabled:opacity-60 sm:px-6"
                data-cursor="hover"
                disabled={isSubmitting}
                type="submit"
              >
                {isSubmitting ? (
                  <Loader2
                    aria-hidden="true"
                    className="h-4 w-4 animate-spin"
                  />
                ) : submitState === "success" ? (
                  <Check aria-hidden="true" className="h-4 w-4" />
                ) : (
                  <Send aria-hidden="true" className="h-4 w-4" />
                )}
                {isSubmitting
                  ? "Sending"
                  : submitState === "success"
                    ? "Sent"
                    : "Send Message"}
              </button>
            </Magnetic>
          </div>

          <AnimatePresence mode="wait">
            {statusMessage ? (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="relative z-10 mt-5 flex items-start gap-3 text-small text-muted"
                exit={{ opacity: 0, y: -8 }}
                initial={{ opacity: 0, y: 8 }}
                key={submitState}
              >
                {submitState === "success" ? (
                  <motion.svg
                    aria-hidden="true"
                    className="h-6 w-6 text-aqua"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <motion.path
                      d="M5 13l4 4L19 7"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.4"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.48, ease: "easeOut" }}
                    />
                  </motion.svg>
                ) : null}
                <span
                  className={
                    submitState === "success" ? "text-aqua" : "text-coral"
                  }
                >
                  {statusMessage}
                </span>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </motion.form>

        <div className="relative mt-10 h-24 sm:mt-14 sm:h-40" data-reveal-item>
          <RingedPlanet
            className="celestial-hide-mobile"
            opacity={0.38}
            position={{ left: "-4rem", top: "-1rem" }}
            size={180}
            tilt={14}
          />
          <PaperPlane
            className="celestial-hide-mobile"
            opacity={0.34}
            position={{ right: "10%", top: "2rem" }}
          />
        </div>

        <div className="glow-divider" data-reveal-item />
      </div>
    </section>
  );
}
