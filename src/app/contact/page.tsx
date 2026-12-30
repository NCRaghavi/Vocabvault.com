import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact VerbalVaultPrep",
  description: "How to reach VerbalVaultPrep: report a mistake, ask a question about the quizzes, or request your data to be deleted.",
  alternates: { canonical: `${SITE.url}/contact` },
};

export default function ContactPage() {
  const email = SITE.contactEmail;
  return (
    <InfoPage title="Contact us" intro="We read every message, and usually reply within two working days.">
      {email ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">Email</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            <a href={`mailto:${email}`} className="!no-underline">{email}</a>
          </p>
        </div>
      ) : null}
      {SITE.telegramUrl ? (
        <p>
          You can also message us through our Telegram channel: <a href={SITE.telegramUrl} rel="noopener">{SITE.telegramUrl.replace(/^https?:\/\//, "")}</a>.
        </p>
      ) : null}

      <h2>Good reasons to write</h2>
      <ul>
        <li><strong>You found a mistake</strong> in a word, example, lesson or quiz question. Please include the page link; we fix errors quickly.</li>
        <li><strong>A question about the quizzes or emails</strong>, or a word you&apos;d like us to cover.</li>
        <li><strong>Your data</strong>: to see, correct or delete the email address you gave us, or to stop all emails. Every email we send also has a one-click unsubscribe link.</li>
        <li><strong>Payments</strong>: for anything about a Vault Pass purchase, include your payment ID.</li>
        <li><strong>Partnerships</strong>: coaching institutes, teachers and publishers are welcome to get in touch.</li>
      </ul>

      <h2>What we can&apos;t help with</h2>
      <p>
        We are not part of ETS, GMAC, the College Board, the British Council, IDP or Pearson, so we can&apos;t help with exam
        bookings, scores or test-day issues. Please contact your exam&apos;s official provider for those.
      </p>

      <p>
        Read more <Link href="/about">about VerbalVaultPrep</Link> or our <Link href="/privacy">privacy policy</Link>.
      </p>
    </InfoPage>
  );
}
