"use client";

import { useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { productTypes } from "@/lib/enquiry-schema";

type FormState = "idle" | "loading" | "success" | "error";

const initial = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  productType: "" as "" | (typeof productTypes)[number],
  quantity: "",
  message: "",
  consent: false,
  hp_field: "",
};

export function EnquiryForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<FormState>("idle");
  const [serverMessage, setServerMessage] = useState("");

  function update<K extends keyof typeof initial>(
    key: K,
    value: (typeof initial)[K],
  ) {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => {
      const next = { ...e };
      delete next[key];
      return next;
    });
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");
    setServerMessage("");
    setErrors({});

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        errors?: Record<string, string[]>;
      };

      if (!res.ok) {
        if (data.errors) {
          const flat: Record<string, string> = {};
          Object.entries(data.errors).forEach(([k, v]) => {
            flat[k] = v[0] ?? "Invalid value";
          });
          setErrors(flat);
        }
        setState("error");
        setServerMessage(
          data.message ?? "Something went wrong. Please try again or call us.",
        );
        return;
      }

      setState("success");
      setValues(initial);
      setServerMessage(
        data.message ??
          "Thank you. We received your enquiry and will reply within one business day.",
      );
    } catch {
      setState("error");
      setServerMessage(
        "Unable to send right now. Please email or call us directly.",
      );
    }
  }

  if (state === "success") {
    return (
      <div
        className="border-leaf bg-leaf/[0.06] border-l-2 p-6 md:p-8"
        role="status"
        aria-live="polite"
      >
        <p className="eyebrow">Received</p>
        <p className="font-display text-forest mt-4 text-xl font-semibold">
          Thank you — your enquiry is with our team
        </p>
        <p className="text-muted mt-2 text-sm leading-relaxed">
          {serverMessage}
        </p>
        <button
          type="button"
          className="link-sweep mt-6"
          onClick={() => {
            setState("idle");
            setServerMessage("");
          }}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="border-b border-[var(--line)] pb-5">
        <p className="eyebrow">Enquiry form</p>
        <p className="font-display text-forest mt-3 text-lg font-semibold">
          Request a manufacturing quote
        </p>
      </div>

      {/* Honeypot */}
      <div
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
        aria-hidden
      >
        <label htmlFor="hp_field">Leave this field empty</label>
        <input
          id="hp_field"
          name="hp_field"
          tabIndex={-1}
          autoComplete="off"
          data-lpignore="true"
          data-1p-ignore="true"
          value={values.hp_field}
          onChange={(e) => update("hp_field", e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="fullName" label="Full name" required error={errors.fullName}>
          <input
            id="fullName"
            name="fullName"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            className={inputClass(!!errors.fullName)}
          />
        </Field>
        <Field id="company" label="Company / Brand name" error={errors.company}>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => update("company", e.target.value)}
            className={inputClass(!!errors.company)}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="email" label="Email" required error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            className={inputClass(!!errors.email)}
          />
        </Field>
        <Field
          id="phone"
          label="Phone / WhatsApp"
          required
          error={errors.phone}
        >
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={inputClass(!!errors.phone)}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="productType"
          label="Product type"
          required
          error={errors.productType}
        >
          <select
            id="productType"
            name="productType"
            required
            value={values.productType}
            onChange={(e) =>
              update(
                "productType",
                e.target.value as (typeof productTypes)[number] | "",
              )
            }
            className={inputClass(!!errors.productType)}
          >
            <option value="">Select product type</option>
            {productTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
        <Field id="quantity" label="Estimated quantity" error={errors.quantity}>
          <input
            id="quantity"
            name="quantity"
            value={values.quantity}
            onChange={(e) => update("quantity", e.target.value)}
            className={inputClass(!!errors.quantity)}
            placeholder="e.g. 50,000 units / 200 kg"
          />
        </Field>
      </div>

      <Field
        id="message"
        label="Message"
        required
        hint="Formulation, packaging and labeling needs"
        error={errors.message}
      >
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          className={inputClass(!!errors.message)}
        />
      </Field>

      <div>
        <label className="text-charcoal flex items-start gap-3 text-sm">
          <input
            type="checkbox"
            name="consent"
            checked={values.consent}
            onChange={(e) => update("consent", e.target.checked)}
            className="border-border text-leaf focus:ring-leaf mt-1 h-4 w-4 rounded"
            required
          />
          <span>
            I agree to be contacted about this manufacturing enquiry.{" "}
            <span className="text-leaf" aria-hidden>
              *
            </span>
          </span>
        </label>
        {errors.consent ? (
          <p className="mt-1 text-sm text-red-700" role="alert">
            {errors.consent}
          </p>
        ) : null}
      </div>

      {state === "error" && serverMessage ? (
        <p className="text-sm text-red-700" role="alert">
          {serverMessage}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={state === "loading"}
        className="btn btn-forest w-full disabled:cursor-not-allowed disabled:opacity-70"
      >
        {state === "loading" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
            Sending…
          </>
        ) : (
          "Request a Quote"
        )}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="font-display text-charcoal block text-[0.8125rem] font-semibold tracking-[0.04em]"
      >
        {label}
        {required ? (
          <span className="text-leaf" aria-hidden>
            {" "}
            *
          </span>
        ) : null}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="text-muted mt-0.5 text-xs">
          {hint}
        </p>
      ) : null}
      <div className="mt-1.5">{children}</div>
      {error ? (
        <p className="mt-1 text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return ["field", hasError ? "field-error" : ""].join(" ").trim();
}
