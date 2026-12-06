"use client";

import { useRef, useState } from "react";
import siteData from "@/data/site.json";

type FieldName = "name" | "email" | "number" | "state" | "services";

type FieldRule = "alphabet" | "email" | "digits" | "services";

type FieldConfig = {
  name: FieldName;
  label: string;
  rule: FieldRule;
  max: number;
  min?: number;
  type: string;
  autoComplete: string;
  inputMode?: "email" | "numeric" | "text";
  placeholder: string;
  colSpan?: boolean;
};

const copy = siteData.forms;

const FIELDS: FieldConfig[] = [
  {
    name: "name",
    label: copy.name,
    rule: "alphabet",
    max: 50,
    type: "text",
    autoComplete: "name",
    placeholder: copy.namePlaceholder,
  },
  {
    name: "email",
    label: copy.email,
    rule: "email",
    max: 100,
    type: "email",
    autoComplete: "email",
    inputMode: "email",
    placeholder: copy.emailPlaceholder,
  },
  {
    name: "number",
    label: copy.number,
    rule: "digits",
    max: 13,
    min: 7,
    type: "tel",
    autoComplete: "tel",
    inputMode: "numeric",
    placeholder: copy.numberPlaceholder,
  },
  {
    name: "state",
    label: copy.state,
    rule: "alphabet",
    max: 20,
    type: "text",
    autoComplete: "address-level1",
    placeholder: copy.statePlaceholder,
  },
  {
    name: "services",
    label: copy.service,
    rule: "services",
    max: 100,
    type: "text",
    autoComplete: "off",
    placeholder: copy.servicePlaceholder,
    colSpan: true,
  },
];

const RULES: Record<FieldRule, RegExp> = {
  alphabet: /^[A-Za-z][A-Za-z .'-]*$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  digits: /^[0-9]+$/,
  services: /^[A-Za-z0-9 ,&/.\-]+$/,
};

const emptyValues: Record<FieldName, string> = {
  name: "",
  email: "",
  number: "",
  state: "",
  services: "",
};

function sanitize(field: FieldConfig, value: string): string {
  if (field.rule === "alphabet") {
    return value.replace(/[^A-Za-z .'-]/g, "");
  }
  if (field.rule === "digits") {
    return value.replace(/\D/g, "").slice(0, field.max);
  }
  if (field.rule === "services") {
    return value.replace(/[^A-Za-z0-9 ,&/.\-]/g, "");
  }
  return value;
}

function errorFor(field: FieldConfig, rawValue: string): string {
  const value = rawValue.trim();
  if (value === "") return `${field.label} is required.`;
  if (value.length > field.max) {
    return `${field.label} must be at most ${field.max} characters.`;
  }

  switch (field.rule) {
    case "alphabet":
      return `${field.label} must contain letters only (max ${field.max}).`;
    case "email":
      return `Enter a valid email ID (max ${field.max} characters).`;
    case "digits":
      return `Enter ${field.min ?? 0} to ${field.max} digits only.`;
    case "services":
      return `Service must be at most ${field.max} characters (letters, numbers and basic punctuation).`;
    default:
      return "Please check this field.";
  }
}

function isValid(field: FieldConfig, rawValue: string): boolean {
  const value = rawValue.trim();
  if (value === "" || value.length > field.max) return false;
  if (!RULES[field.rule].test(value)) return false;
  if (field.rule === "digits" && value.length < (field.min ?? 0)) return false;
  return true;
}

const inputBase =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emeraldbrand/40 focus:border-emeraldbrand";

export default function InquiryForm({
  formId,
  mode = "page",
}: {
  formId: string;
  mode?: "page" | "popup";
}) {
  const [values, setValues] = useState<Record<FieldName, string>>(emptyValues);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const isPopup = mode === "popup";
  const inputClass = `${inputBase} ${isPopup ? "py-2.5" : "py-3"}`;

  function setField(field: FieldConfig, rawValue: string) {
    const value = sanitize(field, rawValue);
    setValues((current) => ({ ...current, [field.name]: value }));

    if (errors[field.name]) {
      setErrors((current) => ({
        ...current,
        [field.name]: isValid(field, value)
          ? undefined
          : errorFor(field, value),
      }));
    }
  }

  function validateField(field: FieldConfig): boolean {
    const ok = isValid(field, values[field.name]);
    setErrors((current) => ({
      ...current,
      [field.name]: ok ? undefined : errorFor(field, values[field.name]),
    }));
    return ok;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    let firstBad: FieldName | null = null;
    const nextErrors: Partial<Record<FieldName, string>> = {};

    FIELDS.forEach((field) => {
      if (!isValid(field, values[field.name])) {
        nextErrors[field.name] = errorFor(field, values[field.name]);
        if (!firstBad) firstBad = field.name;
      }
    });

    setErrors(nextErrors);

    if (firstBad) {
      setStatus("error");
      setMessage(copy.requiredError);
      const input = formRef.current?.querySelector<HTMLInputElement>(
        `[name="${firstBad}"]`,
      );
      input?.focus();
      return;
    }

    setStatus("submitting");

    try {
      const body = new FormData();
      (Object.keys(values) as FieldName[]).forEach((key) => {
        body.append(key, values[key].trim());
      });

      const response = await fetch("/api/inquiry", {
        method: "POST",
        body,
        headers: {
          "X-Requested-With": "XMLHttpRequest",
          Accept: "application/json",
        },
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
      };

      if (data.ok) {
        setStatus("success");
        setValues(emptyValues);
        setErrors({});
      } else {
        setStatus("error");
        setMessage(data.message || copy.genericError);
      }
    } catch {
      setStatus("error");
      setMessage(copy.networkError);
    }
  }

  if (status === "success") {
    return (
      <div className="text-center py-3">
        <div className="w-14 h-14 mx-auto rounded-full bg-orange-100 text-accentdark flex items-center justify-center text-2xl">
          <i className="fa-solid fa-check" aria-hidden="true" />
        </div>
        <h3 className="mt-3 text-lg font-bold text-navy">{copy.successTitle}</h3>
        <p className="mt-1 text-sm text-slate-600">{copy.successText}</p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setMessage("");
            setTimeout(() => {
              formRef.current
                ?.querySelector<HTMLInputElement>('[name="name"]')
                ?.focus();
            }, 50);
          }}
          className="mt-4 px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-navy hover:bg-slate-50 transition"
        >
          {copy.again}
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      id={formId}
      action="/api/inquiry"
      method="POST"
      className={isPopup ? "mt-4 space-y-4" : "mt-7 space-y-5"}
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        {FIELDS.map((field) => {
          const fieldId = `${formId}-${field.name}`;
          const error = errors[field.name];
          return (
            <div
              className={`field${field.colSpan ? " sm:col-span-2" : ""}`}
              key={field.name}
            >
              <label
                htmlFor={fieldId}
                className="block text-xs font-bold text-slate-800 mb-1.5"
              >
                {field.label} <span className="text-accent">*</span>
              </label>
              <input
                type={field.type}
                id={fieldId}
                name={field.name}
                required
                maxLength={field.max}
                minLength={field.min}
                autoComplete={field.autoComplete}
                inputMode={field.inputMode}
                className={`${inputClass}${error ? " invalid" : ""}`}
                placeholder={field.placeholder}
                value={values[field.name]}
                aria-invalid={error ? "true" : undefined}
                onChange={(event) => setField(field, event.target.value)}
                onBlur={() => validateField(field)}
              />
              <p className={`field-error mt-1 text-xs text-red-600${error ? "" : " hidden"}`}>
                {error || ""}
              </p>
            </div>
          );
        })}
      </div>

      {status === "error" && message ? (
        <div
          data-form-message
          role="alert"
          className="rounded-lg px-4 py-3 text-sm border bg-red-50 text-red-700 border-red-200"
        >
          {message}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-lg bg-accent text-navy font-bold py-3.5 hover:brightness-105 transition shadow-md btn-shine hover-lift disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {status === "submitting" ? (
          <>
            <i className="fa-solid fa-spinner fa-spin mr-2" aria-hidden="true" />
            {copy.sending}
          </>
        ) : (
          copy.submit
        )}
      </button>
    </form>
  );
}
