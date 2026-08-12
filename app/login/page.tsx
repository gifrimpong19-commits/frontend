"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [useOtp, setUseOtp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50">
        <div className="mb-8 space-y-3">
          <p className="text-sm uppercase tracking-[0.4em] text-slate-500">Returning user</p>
          <h1 className="text-3xl font-semibold text-slate-950">Login to your AduanePa account</h1>
          <p className="max-w-2xl text-slate-600">
            Use email and password, or choose passwordless login with OTP to access your university vendor marketplace.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="space-y-6 rounded-3xl border border-slate-200 p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Login options</h2>
                <p className="text-sm text-slate-600">Switch between password login or email OTP.</p>
              </div>
              <button
                onClick={() => setUseOtp((current) => !current)}
                className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                {useOtp ? "Use password" : "Use OTP"}
              </button>
            </div>

            <label className="space-y-2 text-sm text-slate-700">
              Email
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                type="email"
                className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-500"
                placeholder="you@example.com"
              />
            </label>

            {!useOtp ? (
              <label className="space-y-2 text-sm text-slate-700">
                Password
                <input
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  type="password"
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-500"
                  placeholder="Enter your password"
                />
              </label>
            ) : (
              <label className="space-y-2 text-sm text-slate-700">
                One-time code
                <input
                  value={otp}
                  onChange={(event) => setOtp(event.target.value)}
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-500"
                  placeholder="Enter OTP sent to your email"
                />
              </label>
            )}

            <button className="w-full rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500">
              {useOtp ? "Send OTP" : "Login"}
            </button>
          </section>

          <aside className="rounded-3xl bg-slate-950 p-6 text-white shadow-lg shadow-slate-950/10">
            <p className="text-sm uppercase tracking-[0.32em] text-slate-400">Why AduanePa?</p>
            <div className="mt-6 space-y-4 text-sm leading-7 text-slate-200">
              <p>Login fast and return directly to your campus vendor feeds without repetitive onboarding.</p>
              <p>Account access supports email/password and passwordless OTP for secure student convenience.</p>
            </div>
            <div className="mt-8 rounded-3xl bg-slate-800/90 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-emerald-300">Need help?</p>
              <p className="mt-3 text-sm text-slate-200">
                If you are a returning user, your profile retains your address and university so vendor discovery stays relevant.
              </p>
            </div>
          </aside>
        </div>
        <div className="mt-8 text-sm text-slate-600">
          New to AduanePa? <Link href="/signup" className="font-semibold text-slate-950 underline">Create an account.</Link>
        </div>
      </div>
    </div>
  );
}
