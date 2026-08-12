"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { universities } from "@/data";

type Step = "registration" | "verification" | "createPassword" | "complete";

export default function SignUpPage() {
  const [step, setStep] = useState<Step>("registration");
  const [form, setForm] = useState({ name: "", email: "", phone: "", university: "ug", landmark: "" });
  const [otp, setOtp] = useState("");
  const selectedUniversity = useMemo(
    () => universities.find((item) => item.id === form.university),
    [form.university]
  );

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="mx-auto max-w-5xl rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50">
        <div className="mb-8 space-y-3">
          <p className="text-sm uppercase tracking-[0.4em] text-slate-500">New user signup</p>
          <h1 className="text-3xl font-semibold text-slate-950">Create your AduanePa account</h1>
          <p className="max-w-2xl text-slate-600">
            Register with your university, verify your email, and unlock a local vendor marketplace tailored to your campus.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            {step === "registration" && (
              <section className="space-y-5 rounded-3xl border border-slate-200 p-6">
                <h2 className="text-xl font-semibold text-slate-900">1. Registration</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-2 text-sm text-slate-700">
                    Name
                    <input
                      value={form.name}
                      onChange={(event) => setForm({ ...form, name: event.target.value })}
                      className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-500"
                      placeholder="Your full name"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-slate-700">
                    Phone number
                    <input
                      value={form.phone}
                      onChange={(event) => setForm({ ...form, phone: event.target.value })}
                      className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-500"
                      placeholder="054 123 4567"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-slate-700">
                    Email
                    <input
                      value={form.email}
                      onChange={(event) => setForm({ ...form, email: event.target.value })}
                      type="email"
                      className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-500"
                      placeholder="you@example.com"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-slate-700">
                    University
                    <select
                      value={form.university}
                      onChange={(event) => setForm({ ...form, university: event.target.value })}
                      className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-500"
                    >
                      {universities.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <label className="space-y-2 text-sm text-slate-700">
                  Landmark or pickup note
                  <input
                    value={form.landmark}
                    onChange={(event) => setForm({ ...form, landmark: event.target.value })}
                    className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-500"
                    placeholder="e.g. Main gate, Mens’ Hall, West end"
                  />
                </label>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm text-slate-500">
                    Region: <span className="font-medium text-slate-900">{selectedUniversity?.region}</span>
                  </p>
                  <button
                    onClick={() => setStep("verification")}
                    className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    Send OTP
                  </button>
                </div>
              </section>
            )}

            {step === "verification" && (
              <section className="space-y-5 rounded-3xl border border-slate-200 p-6">
                <h2 className="text-xl font-semibold text-slate-900">2. Email verification</h2>
                <p className="text-sm text-slate-600">Enter the OTP sent to your email to verify this account.</p>
                <label className="space-y-2 text-sm text-slate-700">
                  Verification code
                  <input
                    value={otp}
                    onChange={(event) => setOtp(event.target.value)}
                    className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-500"
                    placeholder="123456"
                  />
                </label>
                <div className="flex items-center justify-between gap-3">
                  <button
                    onClick={() => setStep("registration")}
                    className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep("createPassword")}
                    className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    Verify OTP
                  </button>
                </div>
              </section>
            )}

            {step === "createPassword" && (
              <section className="space-y-5 rounded-3xl border border-slate-200 p-6">
                <h2 className="text-xl font-semibold text-slate-900">3. Create password</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-2 text-sm text-slate-700">
                    Password
                    <input
                      type="password"
                      className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-500"
                      placeholder="Enter a password"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-slate-700">
                    Confirm password
                    <input
                      type="password"
                      className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-500"
                      placeholder="Confirm password"
                    />
                  </label>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <button
                    onClick={() => setStep("verification")}
                    className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep("complete")}
                    className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    Save profile & continue
                  </button>
                </div>
              </section>
            )}

            {step === "complete" && (
              <section className="space-y-5 rounded-3xl border border-slate-200 p-6">
                <h2 className="text-xl font-semibold text-slate-900">4. Ready to explore</h2>
                <p className="text-slate-600">
                  Your account is set up. Browse vendors near <strong>{selectedUniversity?.name}</strong> and start ordering today.
                </p>
                <Link href="/vendors" className="inline-flex rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500">
                  View vendors
                </Link>
              </section>
            )}
          </div>

          <aside className="rounded-3xl bg-slate-950 p-6 text-white shadow-lg shadow-slate-950/10">
            <p className="text-sm uppercase tracking-[0.32em] text-slate-400">Signup checklist</p>
            <ul className="mt-6 space-y-4 text-sm text-slate-200">
              <li>1. Register with your name, email, phone and university.</li>
              <li>2. Verify your email with OTP.</li>
              <li>3. Set a secure password.</li>
              <li>4. Add a delivery landmark and enable location access.</li>
            </ul>
            <div className="mt-8 rounded-3xl bg-slate-800/90 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-emerald-300">Tip</p>
              <p className="mt-3 text-sm text-slate-200">
                The platform limits vendors by university, region, and city — so choose the correct campus to see local menus.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
