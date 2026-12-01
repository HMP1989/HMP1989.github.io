"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { EASE } from "@/components/motion/tokens";
import { Button } from "@/components/ui/Button";
import type { UiText } from "@/data/ui.types";

type Labels = UiText["contact"]["form"];

const ENDPOINT = "https://api.web3forms.com/submit";
/** Public by design: Web3Forms access keys are meant to be used from the browser. */
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_MESSAGE = 10;
/** Persian (۰-۹) and Arabic-Indic (٠-٩) digits → 0-9, so either can be typed. */
const latinDigits = (value: string) =>
  value.replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0)).replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));

/** Optional; when given: digits with spaces, dashes, dots or brackets, an optional leading +. */
const PHONE_PATTERN = /^\+?[\d\s\-().]{7,20}$/;

type Values = { name: string; email: string; phone: string; company: string; subject: string; message: string };
type Field = keyof Values;
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "success" | "error";

const EMPTY: Values = { name: "", email: "", phone: "", company: "", subject: "", message: "" };

function validate(values: Values, t: Labels): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = t.errors.nameRequired;
  if (!values.email.trim()) errors.email = t.errors.emailRequired;
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = t.errors.emailInvalid;
  const phone = latinDigits(values.phone.trim());
  if (phone && (!PHONE_PATTERN.test(phone) || phone.replace(/\D/g, "").length < 7)) errors.phone = t.errors.phoneInvalid;
  if (values.message.trim().length < MIN_MESSAGE) errors.message = t.errors.messageShort;
  return errors;
}

/**
 * Contact form delivered by Web3Forms. Name, email and message are required;
 * a hidden `botcheck` checkbox catches bots (filled → nothing is sent). After
 * a successful send the form is cleared and a thank-you note fades in.
 */
export function ContactForm({ t }: { t: Labels }) {
  const id = useId();
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const botcheck = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement | null>(null);
  // Stable callback ref: runs once when the thank-you title mounts, not on every render.
  const focusOnMount = useCallback((el: HTMLElement | null) => el?.focus(), []);
  // After "Send another message" the form mounts again (once the note has
  // faded out); keyboard focus then goes to its first field.
  const focusNameNext = useRef(false);
  const setFormRef = useCallback((el: HTMLFormElement | null) => {
    formRef.current = el;
    if (el && focusNameNext.current) {
      focusNameNext.current = false;
      el.querySelector<HTMLElement>('[name="name"]')?.focus();
    }
  }, []);

  useEffect(() => {
    if (!ACCESS_KEY && process.env.NODE_ENV === "development") {
      console.warn("NEXT_PUBLIC_WEB3FORMS_KEY is not set: the contact form cannot send messages.");
    }
  }, []);

  const update = (field: Field, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    // Once a field has been left (or a send attempted), keep its error live.
    if (touched[field]) setErrors(validate(next, t));
  };

  const blur = (field: Field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate(values, t));
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (status === "sending") return;

    const found = validate(values, t);
    setErrors(found);
    setTouched({ name: true, email: true, phone: true, company: true, subject: true, message: true });
    const firstInvalid = (Object.keys(found) as Field[])[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    // Honeypot ticked: a bot. Pretend all is well and send nothing.
    if (botcheck.current?.checked) {
      setValues(EMPTY);
      setStatus("success");
      return;
    }

    setStatus("sending");
    try {
      if (!ACCESS_KEY) throw new Error("Missing Web3Forms access key");
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: "New message from resume website",
          from_name: "Resume Website",
          name: values.name.trim(),
          email: values.email.trim(),
          phone: latinDigits(values.phone.trim()),
          company: values.company.trim(),
          topic: values.subject.trim(),
          message: values.message.trim(),
          botcheck: false,
        }),
      });
      const result = (await response.json().catch(() => null)) as { success?: boolean } | null;
      if (!response.ok || !result?.success) throw new Error("Web3Forms rejected the message");
      setValues(EMPTY);
      setTouched({});
      setErrors({});
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    focusNameNext.current = true;
    setStatus("idle");
  };
  const sending = status === "sending";

  return (
    <div>
      {/* Announces failures to screen readers. Success is announced by moving
          focus to the thank-you title (with its text as the description), so
          it is not read twice. */}
      <div aria-live="polite" className="sr-only">
        {status === "error" ? t.errorText : ""}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="py-6 text-center"
          >
            {/* The form is gone, so keyboard focus moves to the thank-you title. */}
            <p
              ref={focusOnMount}
              tabIndex={-1}
              aria-describedby={`${id}-success-text`}
              className="text-[22px] font-semibold outline-none"
            >
              {t.successTitle}
            </p>
            <p id={`${id}-success-text`} className="type-body mx-auto mt-3 max-w-[36ch]">
              {t.successText}
            </p>
            <Button variant="ghost" className="mt-7" onClick={reset}>
              {t.sendAnother}
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={setFormRef}
            noValidate
            onSubmit={submit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="grid gap-5"
          >
            {/* Honeypot (Web3Forms botcheck): hidden from people and assistive tech. */}
            <input
              ref={botcheck}
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <Input
                id={`${id}-name`}
                name="name"
                label={t.name.label}
                placeholder={t.name.placeholder}
                value={values.name}
                error={touched.name ? errors.name : undefined}
                onChange={(v) => update("name", v)}
                onBlur={() => blur("name")}
                autoComplete="name"
                required
              />
              <Input
                id={`${id}-email`}
                name="email"
                type="email"
                dir="ltr"
                label={t.email.label}
                placeholder={t.email.placeholder}
                value={values.email}
                error={touched.email ? errors.email : undefined}
                onChange={(v) => update("email", v)}
                onBlur={() => blur("email")}
                autoComplete="email"
                required
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Input
                id={`${id}-phone`}
                name="phone"
                type="tel"
                dir="ltr"
                label={t.phone.label}
                hint={t.optional}
                placeholder={t.phone.placeholder}
                value={values.phone}
                error={touched.phone ? errors.phone : undefined}
                onChange={(v) => update("phone", v)}
                onBlur={() => blur("phone")}
                autoComplete="tel"
              />
              <Input
                id={`${id}-company`}
                name="company"
                label={t.company.label}
                hint={t.optional}
                placeholder={t.company.placeholder}
                value={values.company}
                onChange={(v) => update("company", v)}
                autoComplete="organization"
              />
            </div>

            <Input
              id={`${id}-subject`}
              name="subject"
              label={t.subject.label}
              hint={t.optional}
              placeholder={t.subject.placeholder}
              value={values.subject}
              onChange={(v) => update("subject", v)}
            />

            <Input
              id={`${id}-message`}
              name="message"
              multiline
              label={t.message.label}
              placeholder={t.message.placeholder}
              value={values.message}
              error={touched.message ? errors.message : undefined}
              onChange={(v) => update("message", v)}
              onBlur={() => blur("message")}
              required
            />

            {status === "error" && (
              <p className="form-alert" role="alert">
                {t.errorText}
              </p>
            )}

            <div>
              <Button
                type="submit"
                disabled={sending}
                aria-busy={sending || undefined}
                icon={sending ? <Spinner /> : undefined}
              >
                {sending ? t.sending : status === "error" ? t.retry : t.submit}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

type InputProps = {
  id: string;
  name: Field;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  /** Small note after the label, e.g. "optional". */
  hint?: string;
  type?: string;
  dir?: "ltr" | "rtl";
  autoComplete?: string;
  required?: boolean;
  multiline?: boolean;
};

function Input({ id, name, label, error, hint, multiline, onChange, required, ...rest }: InputProps) {
  const errorId = `${id}-error`;
  const shared = {
    id,
    name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    "aria-required": required || undefined,
    className: "form-field",
  };

  let control: ReactNode;
  if (multiline) {
    control = (
      <textarea
        {...shared}
        rows={5}
        value={rest.value}
        placeholder={rest.placeholder}
        onChange={(e) => onChange(e.target.value)}
        onBlur={rest.onBlur}
      />
    );
  } else {
    control = (
      <input
        {...shared}
        type={rest.type ?? "text"}
        dir={rest.dir}
        value={rest.value}
        placeholder={rest.placeholder}
        autoComplete={rest.autoComplete}
        onChange={(e) => onChange(e.target.value)}
        onBlur={rest.onBlur}
      />
    );
  }

  return (
    <div className="grid content-start gap-2">
      <label htmlFor={id} className="text-[14px] font-medium text-ink/80">
        {label}
        {hint && (
          <>
            {" "}
            <span className="text-[12px] font-normal text-muted">({hint})</span>
          </>
        )}
      </label>
      {control}
      {error && (
        <p id={errorId} className="form-error">
          {error}
        </p>
      )}
    </div>
  );
}

function Spinner() {
  return <span aria-hidden="true" className="form-spinner" />;
}
