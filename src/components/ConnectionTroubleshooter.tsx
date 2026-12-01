"use client";

import Link from "next/link";
import { useState } from "react";
import {
  baselineResults,
  connectionIssues,
  getTroubleshootingPlan,
  networkTypes,
  type TroubleshootingAnswers,
} from "@/lib/vpnTroubleshooting";

export default function ConnectionTroubleshooter() {
  const [answers, setAnswers] = useState<TroubleshootingAnswers>({ issue: "connect", network: "wifi", baseline: "unknown" });
  const [copyStatus, setCopyStatus] = useState("");
  const plan = getTroubleshootingPlan(answers);

  function updateAnswer<K extends keyof TroubleshootingAnswers>(key: K, value: TroubleshootingAnswers[K]) {
    setAnswers((current) => ({ ...current, [key]: value }));
    setCopyStatus("");
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(plan.summary);
      setCopyStatus("Copied. Add your device details and observations before sending to support.");
    } catch {
      setCopyStatus("Copy is unavailable. Select and copy the support template below.");
    }
  }

  const selectClass = "mt-2 min-h-12 w-full rounded-lg border border-white/25 bg-[#17104a] px-3 py-2 text-base text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300";

  return (
    <section id="troubleshooter" aria-labelledby="troubleshooter-title" className="my-10 scroll-mt-24 rounded-xl border border-blue-300/25 bg-blue-500/10 p-5 sm:p-8">
      <h2 id="troubleshooter-title" className="text-2xl font-semibold text-white">Find your next connection check</h2>
      <p className="mt-3 leading-7 text-gray-300">Choose what you are seeing to get a troubleshooting plan. This guide uses your answers; it does not inspect your device, test the VPN, or send these choices to support. Your choices reset when you leave or reload the page.</p>
      <div className="mt-6 grid gap-5">
        <label className="text-base font-medium text-white">
          What is going wrong?
          <select className={selectClass} value={answers.issue} onChange={(event) => updateAnswer("issue", event.target.value as TroubleshootingAnswers["issue"])}>
            {Object.entries(connectionIssues).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <label className="text-base font-medium text-white">
          Which network are you using?
          <select className={selectClass} value={answers.network} onChange={(event) => updateAnswer("network", event.target.value as TroubleshootingAnswers["network"])}>
            {Object.entries(networkTypes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <label className="text-base font-medium text-white">
          Does the same task work with the VPN disconnected?
          <select className={selectClass} value={answers.baseline} onChange={(event) => updateAnswer("baseline", event.target.value as TroubleshootingAnswers["baseline"])}>
            {Object.entries(baselineResults).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
      </div>
      <div className="mt-8 border-t border-white/15 pt-6" aria-live="polite" aria-atomic="true">
        <h3 className="text-xl font-semibold text-white">{plan.heading}</h3>
        <ol className="mt-4 list-decimal space-y-4 pl-6 leading-7 text-gray-200">
          {plan.steps.map((step) => <li key={step}>{step}</li>)}
        </ol>
      </div>
      <details className="mt-6 rounded-lg border border-white/15 p-4">
        <summary className="cursor-pointer font-semibold text-white">Support message template</summary>
        <pre className="mt-4 whitespace-pre-wrap break-words font-sans text-base leading-7 text-gray-300">{plan.summary}</pre>
      </details>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button type="button" onClick={copySummary} className="min-h-12 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Copy support template</button>
        <Link href="/pages/contact" className="text-blue-200 underline underline-offset-4">Contact support</Link>
      </div>
      <p role="status" className="mt-3 text-sm leading-6 text-blue-100">{copyStatus}</p>
      <p className="mt-5 text-sm leading-7 text-gray-300">Platform references: <a className="text-blue-200 underline" href="https://support.apple.com/en-us/102281">Apple network and VPN troubleshooting</a> and <a className="text-blue-200 underline" href="https://support.google.com/android/answer/9089766?hl=en">Android VPN settings</a>. Menu names and available controls vary by OS and app version.</p>
      <noscript><p className="mt-4 text-gray-200">Enable JavaScript to tailor this plan. The initial steps above and the help topics below remain available without it.</p></noscript>
    </section>
  );
}
