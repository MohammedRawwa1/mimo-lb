"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  applicationSchema,
  investmentOptions,
  timingOptions,
  type ApplicationValues,
} from "@/lib/validation";

const defaultValues: ApplicationValues = {
  fullName: "",
  email: "",
  phone: "",
  profession: "",
  website: "",
  currentOffer: "",
  targetAudience: "",
  biggestChallenge: "",
  desiredResult: "",
  timing: "Within 30 days",
  investmentRange: "$5,000–$10,000",
  consent: false,
  websiteTrap: "",
};

export function ApplicationForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [serverMessage, setServerMessage] = useState("");
  const [calendlyUrl, setCalendlyUrl] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ApplicationValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues,
  });

  async function onSubmit(values: ApplicationValues) {
    setStatus("submitting");
    setServerMessage("");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 30_000);

    try {
      const response = await fetch("/api/application", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
        signal: controller.signal,
      });

      const payload: { message?: string; calendlyUrl?: string } = await response.json();

      if (!response.ok) {
        setStatus("error");
        setServerMessage(
          payload.message || "Please check your details and try again.",
        );
        return;
      }

      if (!payload.calendlyUrl) {
        setStatus("error");
        setServerMessage("Your application was received, but booking is temporarily unavailable.");
        return;
      }

      setCalendlyUrl(payload.calendlyUrl);
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setServerMessage(
        error instanceof DOMException && error.name === "AbortError"
          ? "The request took too long. Please check your connection and try again."
          : "Something went wrong. Please try again or contact us directly.",
      );
    } finally {
      window.clearTimeout(timeout);
    }
  }

  if (status === "success") {
    return (
      <div className="success-panel">
        <CheckCircle2 size={42} />
        <p className="eyebrow">Application received</p>
        <h2>Your next step is to choose a time.</h2>
        <p>
          Your application has been received and forwarded. Use Calendly to
          choose a suitable time for your strategy call.
        </p>
        <a className="button button-primary" href={calendlyUrl} target="_blank" rel="noopener noreferrer">
          Open Calendly
        </a>
        <Link className="text-link" href="/">Return to the homepage</Link>
      </div>
    );
  }

  return (
    <form className="application-form" onSubmit={handleSubmit(onSubmit)}>
      <div className="form-intro">
        <p className="eyebrow">Application</p>
        <h2>Let&apos;s understand where you are and what you want to build.</h2>
        <p>
          Complete the form with enough detail to make the first conversation
          useful.
        </p>
      </div>

      <div className="form-grid">
        <Field
          label="Full name"
          error={errors.fullName?.message}
          input={<input {...register("fullName")} placeholder="Your full name" />}
        />

        <Field
          label="Email"
          error={errors.email?.message}
          input={
            <input
              {...register("email")}
              type="email"
              placeholder="you@example.com"
            />
          }
        />

        <Field
          label="Phone"
          error={errors.phone?.message}
          input={
            <input {...register("phone")} placeholder="+961 XX XXX XXX" />
          }
        />

        <Field
          label="Profession or business"
          error={errors.profession?.message}
          input={
            <input
              {...register("profession")}
              placeholder="Consultant, agency owner, coach..."
            />
          }
        />

        <Field
          label="Website or social profile"
          error={errors.website?.message}
          input={
            <input
              {...register("website")}
              placeholder="https://yourwebsite.com"
            />
          }
        />

        <Field
          label="When would you like to move?"
          error={errors.timing?.message}
          input={
            <select {...register("timing")}>
              {timingOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          }
        />

        <Field
          wide
          label="What is your current offer?"
          error={errors.currentOffer?.message}
          input={
            <textarea
              {...register("currentOffer")}
              placeholder="What do you currently sell or want to sell?"
              rows={4}
            />
          }
        />

        <Field
          wide
          label="Who is your target audience?"
          error={errors.targetAudience?.message}
          input={
            <textarea
              {...register("targetAudience")}
              placeholder="Who do you want to work with?"
              rows={4}
            />
          }
        />

        <Field
          wide
          label="What is your biggest challenge right now?"
          error={errors.biggestChallenge?.message}
          input={
            <textarea
              {...register("biggestChallenge")}
              placeholder="What is currently stopping you?"
              rows={4}
            />
          }
        />

        <Field
          wide
          label="What result do you want?"
          error={errors.desiredResult?.message}
          input={
            <textarea
              {...register("desiredResult")}
              placeholder="What would make this work valuable for you?"
              rows={4}
            />
          }
        />

        <Field
          wide
          label="Potential investment range"
          error={errors.investmentRange?.message}
          input={
            <select {...register("investmentRange")}>
              {investmentOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          }
        />
      </div>

      <input
        {...register("websiteTrap")}
        className="honeypot"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <label className="consent-row">
        <input type="checkbox" {...register("consent")} />
        <span>
          I consent to Mimo lb storing and using this information to review my
          application and contact me about the strategy call.
        </span>
      </label>

      {errors.consent && (
        <p className="field-error">{errors.consent.message}</p>
      )}

      {serverMessage && <p className="form-error" role="alert">{serverMessage}</p>}

      <button
        type="submit"
        className="button button-primary form-submit"
        disabled={status === "submitting"}
        aria-busy={status === "submitting"}
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="spin" size={17} />
            Sending application
          </>
        ) : (
          "Submit application"
        )}
      </button>

      <p className="form-footnote">
        Your information is handled privately and is not sold to third parties.
      </p>
    </form>
  );
}

function Field({
  label,
  input,
  error,
  wide = false,
}: {
  label: string;
  input: React.ReactNode;
  error?: string;
  wide?: boolean;
}) {
  return (
    <label className={`form-field ${wide ? "form-field-wide" : ""}`}>
      <span>{label}</span>
      {input}
      {error && <small className="field-error" role="alert">{error}</small>}
    </label>
  );
}
