"use client";

import { FormEvent, useState } from "react";

type DemoFormProps = {
  compact?: boolean;
  id?: string;
};

export default function DemoForm({ compact = false, id }: DemoFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("ok");
    setEmail("");
  }

  return (
    <div className={`w-full ${compact ? "max-w-[470px]" : "max-w-lg"}`}>
      <form id={id} onSubmit={onSubmit} className="field mx-auto" noValidate>
        <label className="sr-only" htmlFor={id ? `${id}-email` : "demo-email"}>
          Work email
        </label>
        <input
          id={id ? `${id}-email` : "demo-email"}
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="What’s your work email?"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          aria-invalid={status === "error"}
        />
        <button type="submit" className="btn-primary">
          Book a Demo <span className="ar" aria-hidden>↗</span>
        </button>
      </form>
      {status === "ok" && (
        <p className="mt-3 text-center text-sm text-ok" role="status">
          Thanks — we’ll reach out shortly to schedule your demo.
        </p>
      )}
      {status === "error" && (
        <p className="mt-3 text-center text-sm text-accent" role="alert">
          Enter a valid work email to continue.
        </p>
      )}
    </div>
  );
}
