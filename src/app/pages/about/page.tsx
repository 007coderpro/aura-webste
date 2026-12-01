import Link from "next/link";
import { pageMetadata } from "@/lib/pageMetadata";
import { storeUrls } from "@/lib/downloads";

export const metadata = pageMetadata(
  "/pages/about",
  "About Aura VPN and Our Editorial Standards",
  "Who publishes Aura VPN guides, how to interpret product recommendations, and how to report an error or outdated setup instruction.",
);

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 text-base leading-8 text-gray-300 sm:py-24 [&_a]:text-blue-200 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-white">
      <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">About Aura VPN</h1>
      <p className="mt-6 text-lg">This is the product and help website for Aura VPN: Fast &amp; Unlimited, published by VerticalRisers Oy. It brings together official downloads, connection help, and explanations of what a VPN can and cannot do.</p>
      <section className="mt-10">
        <h2>Find the right app and support</h2>
        <p className="mt-4">Check the app name and developer before installing. Our official listings are on the <a href={storeUrls.iphone}>Apple App Store</a> and <a href={storeUrls.android}>Google Play</a>. Store listings provide current compatibility, release notes, and purchase information for your device and region.</p>
        <p className="mt-4">Use the <Link href="/support">help center</Link> to narrow down a connection problem. For an account, purchase, or app-specific question, use our <Link href="/pages/contact">contact form</Link>. The <Link href="/pages/privacy">privacy policy</Link> and <Link href="/pages/terms">terms of service</Link> explain how the service operates.</p>
      </section>
      <section className="mt-10">
        <h2>How to read our guides</h2>
        <p className="mt-4">These guides are published on the Aura VPN product website. We have a commercial interest in Aura VPN downloads and subscriptions. Recommendations involving Aura VPN should be read with that relationship in mind.</p>
        <p className="mt-4">A byline identifies the credited writer or publishing team. “Aura VPN” is a team byline; it does not identify an independent security auditor. A publication or update date records the article’s history and does not, by itself, mean every device or product version was retested.</p>
      </section>
      <section className="mt-10">
        <h2>Our editorial standards</h2>
        <ul className="mt-4 list-disc space-y-3 pl-6">
          <li>Give readers a task they can complete, explain how to interpret the result, and describe the limits of the method.</li>
          <li>Use official documentation for product capabilities and distinguish general VPN advice from features confirmed for Aura VPN.</li>
          <li>Describe a result as a hands-on test only when the device, app version, method, and observations are available. An IP change alone does not establish that all traffic is protected.</li>
          <li>Avoid guarantees about anonymity, speed, streaming access, or security. Results depend on the device, network, selected server, and service being used.</li>
          <li>When revising a guide, correct the affected instructions and supporting links. Do not treat a newer date or a longer article as evidence of better information.</li>
        </ul>
      </section>
      <section id="corrections" className="mt-10 scroll-mt-24">
        <h2>Report an error or outdated instruction</h2>
        <p className="mt-4"><Link href="/pages/contact">Send a correction</Link> with the article URL, the sentence or step in question, and the expected behavior or an official source. For device instructions, include the OS and app versions and what happened when you tried the step. Please leave out passwords, payment details, and browsing history.</p>
        <p className="mt-4">If a feature is essential to your purchase decision and the guide does not establish whether your version supports it, ask support before subscribing.</p>
      </section>
    </article>
  );
}
