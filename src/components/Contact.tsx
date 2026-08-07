import { useState } from "react";
import type { FormEvent } from "react";
import { BUSINESS, SERVICES, WEEKLY_HOURS, formatTime } from "../lib/business";
import { submitServiceRequest } from "../lib/server-actions";
import { Icon } from "./Icon";

type FormStatus = "idle" | "summary";

const initialForm = { name: "", phone: "", email: "", service: "", message: "" };

// Plain-text, word-form version of the request. Every submitted field and its
// submitted value is included; optional fields are omitted when left empty.
function buildRequestSummary(f: typeof initialForm): string {
  const lines = [
    "Service request for JR's Auto Repair",
    "",
    `Name: ${f.name.trim()}`,
    `Phone: ${f.phone.trim()}`,
  ];
  if (f.email.trim()) lines.push(`Email: ${f.email.trim()}`);
  lines.push(`Service needed: ${f.service}`);
  if (f.message.trim()) lines.push(`Vehicle details: ${f.message.trim()}`);
  lines.push(
    "",
    "This request is not confirmed until JR's Auto Repair responds.",
    "JR's Auto Repair - 704 S Dillard St, Winter Garden, FL 34787 - (407) 347-8844",
  );
  return lines.join("\n");
}

export function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<FormStatus>("idle");
  // Whether the optional server delivery path (FORM_WEBHOOK_URL) accepted the
  // request. The summary is shown either way; this only adds an honest note.
  const [delivered, setDelivered] = useState(false);

  const set = (field: keyof typeof initialForm) => (value: string) =>
    setForm((f) => ({ ...f, [field]: value }));

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Show the written-out request immediately — everything stays on the
    // visitor's device. The server delivery path (if configured) runs in the
    // background so it never blocks or delays the summary.
    setStatus("summary");
    submitServiceRequest({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim() || undefined,
      service: form.service,
      message: form.message.trim() || undefined,
    })
      .then((result) => setDelivered(result.delivered))
      .catch(() => setDelivered(false));
  }

  const summary = buildRequestSummary(form);
  const smsHref = `sms:${BUSINESS.phoneTel}?&body=${encodeURIComponent(summary)}`;
  const mailHref = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
    `Service request from ${form.name.trim()} - ${form.service}`,
  )}&body=${encodeURIComponent(summary)}`;

  const fields: { label: string; value: string }[] = [
    { label: "Name", value: form.name },
    { label: "Phone", value: form.phone },
  ];
  if (form.email.trim()) fields.push({ label: "Email", value: form.email });
  fields.push({ label: "Service needed", value: form.service });
  if (form.message.trim())
    fields.push({ label: "Vehicle details", value: form.message });

  return (
    <section id="contact" className="bg-white py-16 sm:py-20">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Contact &amp; directions</span>
          <h2 className="h-display mt-4">Get in touch with the shop</h2>
          <p className="mt-4 text-navy-700">
            Call us for the fastest answer, or send a service request and
            we&rsquo;ll get back to you.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Contact info */}
          <div className="space-y-4">
            <div className="card flex gap-4 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-600 text-white">
                <Icon name="phone" size={20} />
              </span>
              <div>
                <h3 className="font-display text-sm font-bold text-navy-950">Call or text</h3>
                <a
                  href={`tel:${BUSINESS.phoneTel}`}
                  className="mt-1 block text-lg font-bold text-navy-900 hover:text-accent-600"
                >
                  {BUSINESS.phoneDisplay}
                </a>
                <p className="mt-1 text-sm text-navy-600">Fastest way to reach the team.</p>
              </div>
            </div>

            <div className="card flex gap-4 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-600 text-white">
                <Icon name="mail" size={20} />
              </span>
              <div>
                <h3 className="font-display text-sm font-bold text-navy-950">Email</h3>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="mt-1 block text-lg font-bold break-all text-navy-900 hover:text-accent-600"
                >
                  {BUSINESS.email}
                </a>
                <p className="mt-1 text-sm text-navy-600">
                  Prefer writing? We read email too.
                </p>
              </div>
            </div>

            <div className="card flex gap-4 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-accent-400">
                <Icon name="map-pin" size={20} />
              </span>
              <div>
                <h3 className="font-display text-sm font-bold text-navy-950">Visit the shop</h3>
                <p className="mt-1 text-navy-900">{BUSINESS.fullAddress}</p>
                <a
                  href={BUSINESS.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-600 hover:underline"
                >
                  Get directions
                  <Icon name="external-link" size={13} />
                </a>
              </div>
            </div>

            <div className="card flex gap-4 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-accent-400">
                <Icon name="clock" size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-sm font-bold text-navy-950">Hours</h3>
                <p className="mt-1 font-semibold text-navy-900">{BUSINESS.hoursNote}</p>
                <ul className="mt-2 space-y-1">
                  {WEEKLY_HOURS.map((h) => (
                    <li
                      key={h.day}
                      className="flex items-baseline justify-between gap-3 text-sm"
                    >
                      <span className="text-navy-600">{h.day}</span>
                      <span className="font-medium text-navy-900">
                        {formatTime(h.opens)} – {formatTime(h.closes)}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs leading-relaxed text-navy-500">
                  Appointment availability is confirmed by the shop — call{" "}
                  <a
                    href={`tel:${BUSINESS.phoneTel}`}
                    className="font-semibold text-navy-700 underline underline-offset-2"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>{" "}
                  and we&rsquo;ll find a time that works.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-navy-100 shadow-card">
              <iframe
                title="Map showing JR's Auto Repair at 704 S Dillard St, Winter Garden, FL"
                src={BUSINESS.mapsEmbedUrl}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          {/* Service request form */}
          <div className="card p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-navy-950">Request service</h3>
            <p className="mt-2 text-sm leading-relaxed text-navy-600">
              Tell us what your vehicle needs and we&rsquo;ll get back to you. This
              sends a request — it doesn&rsquo;t book an appointment or confirm a
              price.
            </p>

            {status === "summary" ? (
              <div
                className="mt-6 animate-pop rounded-xl border border-accent-100 bg-accent-50/50 p-5 sm:p-6"
                role="status"
                aria-live="polite"
              >
                <p className="font-display text-lg font-bold text-navy-950">
                  Your request, written out
                </p>
                <p className="mt-1 text-sm leading-relaxed text-navy-600">
                  Here&rsquo;s everything you submitted. Nothing has been sent yet —
                  tap a button below to open your phone&rsquo;s messaging or email
                  app with the request already filled in.
                </p>

                <dl className="mt-4 space-y-2.5 rounded-xl border border-navy-100 bg-white p-4 text-sm shadow-sm">
                  {fields.map((f) => (
                    <div
                      key={f.label}
                      className="flex flex-col gap-0.5 sm:flex-row sm:gap-3"
                    >
                      <dt className="shrink-0 font-semibold text-navy-500 sm:w-36">
                        {f.label}
                      </dt>
                      <dd className="font-medium break-words text-navy-900">
                        {f.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm leading-relaxed text-amber-900">
                  <Icon name="clock" size={16} className="mt-0.5 shrink-0" />
                  <span>
                    <strong className="font-display font-bold">
                      This request is not confirmed yet.
                    </strong>{" "}
                    It&rsquo;s only sent when you hit send in your messaging or
                    email app, and it isn&rsquo;t a confirmed appointment until
                    the shop responds.
                  </span>
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <a href={smsHref} className="btn-primary">
                    <Icon name="chat" size={16} />
                    Text this request
                  </a>
                  <a
                    href={mailHref}
                    className="btn-primary !bg-navy-900 hover:!bg-navy-800"
                  >
                    <Icon name="mail" size={16} />
                    Email this request
                  </a>
                </div>

                {delivered ? (
                  <p className="mt-3 text-xs leading-relaxed text-emerald-700">
                    A copy was also delivered to the shop&rsquo;s inbox.
                  </p>
                ) : (
                  <p className="mt-3 text-xs leading-relaxed text-navy-500">
                    These buttons open your own apps — nothing is sent
                    automatically. Your request reaches us when you send it.
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-4 text-sm font-semibold text-navy-700 underline underline-offset-2 hover:text-accent-600"
                >
                  Edit this request
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate={false}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="req-name" className="field-label">
                      Your name <span className="text-accent-600">*</span>
                    </label>
                    <input
                      id="req-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Jane Driver"
                      value={form.name}
                      onChange={(e) => set("name")(e.target.value)}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label htmlFor="req-phone" className="field-label">
                      Phone <span className="text-accent-600">*</span>
                    </label>
                    <input
                      id="req-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="(407) 555-0123"
                      value={form.phone}
                      onChange={(e) => set("phone")(e.target.value)}
                      className="input-field"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="req-service" className="field-label">
                      Service needed <span className="text-accent-600">*</span>
                    </label>
                    <select
                      id="req-service"
                      name="service"
                      required
                      value={form.service}
                      onChange={(e) => set("service")(e.target.value)}
                      className="input-field"
                    >
                      <option value="" disabled>
                        Select a service…
                      </option>
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Other">Something else</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="req-email" className="field-label">
                      Email <span className="font-normal text-navy-400">(optional)</span>
                    </label>
                    <input
                      id="req-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => set("email")(e.target.value)}
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="req-message" className="field-label">
                    What&rsquo;s going on with your vehicle?{" "}
                    <span className="font-normal text-navy-400">(optional)</span>
                  </label>
                  <textarea
                    id="req-message"
                    name="message"
                    rows={4}
                    placeholder="Example: check-engine light came on yesterday, and it idles rough at stoplights…"
                    value={form.message}
                    onChange={(e) => set("message")(e.target.value)}
                    className="input-field resize-y"
                  />
                </div>

                <button type="submit" className="btn-primary w-full">
                  <Icon name="send" size={16} />
                  Review my request
                </button>

                <p className="text-center text-xs leading-relaxed text-navy-500">
                  Prefer to talk or write? Call{" "}
                  <a
                    href={`tel:${BUSINESS.phoneTel}`}
                    className="font-semibold text-navy-700 underline underline-offset-2"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>{" "}
                  or email{" "}
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="font-semibold text-navy-700 underline underline-offset-2"
                  >
                    {BUSINESS.email}
                  </a>{" "}
                  — we&rsquo;re open daily, 8:00 AM to 5:00 PM.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
