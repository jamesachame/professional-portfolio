"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitContact, type ContactState } from "@/app/actions";
import { site } from "@/content/site";
import { buttonClass, cx } from "./ui";

const fieldClass =
  "mt-1.5 block w-full border border-line-strong bg-paper/60 px-3.5 py-2.5 text-fg placeholder:text-subtle focus:border-accent focus:outline-none aria-[invalid=true]:border-warn";

export function ContactForm({ connected }: { connected: boolean }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(
    submitContact,
    { status: "idle" },
  );
  const startedAt = useRef(0);
  const statusRef = useRef<HTMLDivElement>(null);

  // Record when the form became usable (for the minimum-fill-time spam check).
  // Kept in a ref, not a form field, because React resets form fields after each submit.
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const submit = (formData: FormData) => {
    formData.set("started_at", String(startedAt.current));
    action(formData);
  };

  // Move focus to the result so screen-reader and keyboard users hear it.
  useEffect(() => {
    if (state.status !== "idle" && state.status !== "invalid")
      statusRef.current?.focus();
  }, [state]);

  if (state.status === "sent" || state.status === "demo") {
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Automation project")}`;
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="tone-paper self-start bg-paper p-7"
      >
        {state.status === "sent" ? (
          <>
            <p className="font-display text-4xl text-ok">
              Message sent. Thank you.
            </p>
            <p className="mt-2 text-muted">I&apos;ll reply by email.</p>
          </>
        ) : (
          <>
            <p className="font-display text-4xl text-warn">
              Demo mode: nothing was sent.
            </p>
            <p className="mt-2 text-muted">
              Your message passed validation, but this form isn&apos;t connected
              to a delivery service yet. Please{" "}
              <a
                href={mailto}
                className="text-accent underline underline-offset-4"
              >
                email me directly
              </a>
              .
            </p>
          </>
        )}
      </div>
    );
  }

  const errors = state.status === "invalid" ? state.errors : {};
  const values =
    state.status === "invalid"
      ? state.values
      : { name: "", email: "", message: "" };

  return (
    <form
      action={submit}
      noValidate
      className="tone-paper relative self-start bg-paper p-6 sm:p-8"
    >
      {!connected && (
        <p className="mb-5 border border-dashed border-warn px-3.5 py-2.5 text-sm text-warn">
          Demo mode: this form validates input but doesn&apos;t send messages
          yet. Email is the reliable way to reach me.
        </p>
      )}

      {/* Honeypot: hidden from people and assistive tech, often filled by bots. */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label>
          Company website
          <input
            type="text"
            name="company_website"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name}>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            defaultValue={values.name}
            className={fieldClass}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={values.email}
            className={fieldClass}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
        </Field>
      </div>
      <div className="mt-5">
        <Field
          id="message"
          label="What would you like to automate?"
          error={errors.message}
        >
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            defaultValue={values.message}
            placeholder="The process, the tools involved, and what slows your team down."
            className={fieldClass}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
        </Field>
      </div>

      {state.status === "error" && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="mt-5 border border-warn px-3.5 py-2.5 text-sm text-warn"
        >
          {state.message}{" "}
          <a
            href={`mailto:${site.email}`}
            className="underline underline-offset-4"
          >
            {site.email}
          </a>
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className={cx(
            buttonClass("primary"),
            "disabled:cursor-wait disabled:opacity-70",
          )}
        >
          {pending
            ? "Sending…"
            : connected
              ? "Send message"
              : "Check & preview (demo)"}
        </button>
        <p className="text-xs text-subtle">
          Your details are used only to reply to you.
        </p>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="font-mono text-xs font-bold tracking-[0.15em] text-fg uppercase"
      >
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-warn">
          {error}
        </p>
      )}
    </div>
  );
}
