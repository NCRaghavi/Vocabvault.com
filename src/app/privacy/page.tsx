import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy | VerbalVaultPrep",
  description: "What information VerbalVaultPrep collects, how it is used, cookies and advertising, and how to ask for your data to be deleted.",
  alternates: { canonical: `${SITE.url}/privacy` },
};

export default function PrivacyPage() {
  const contact = SITE.contactEmail ? <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a> : <Link href="/contact">our contact page</Link>;
  return (
    <InfoPage title="Privacy Policy" updated="31 December 2026" intro="This policy explains what information VerbalVaultPrep collects when you use verbalvaultprep.com, why, and the choices you have.">
      <p>
        In short: you can read the whole site without giving us any personal information. We only have your email address if
        you choose to give it to us, we never sell it, and you can ask us to delete it at any time.
      </p>

      <h2>1. Information you give us</h2>
      <ul>
        <li>
          <strong>Your email address and exam</strong>, when you sign up for the weekly digest or enter your email to see quiz
          explanations. We use it to send you the weekly words and quiz for your exam. Every email has an unsubscribe link.
        </li>
        <li>
          <strong>Purchase details</strong>, if you buy a Vault Pass: your name, email and payment ID, so we can send what you bought.
          Payments are handled by Razorpay; we never see or store your card or bank details. Razorpay&apos;s own privacy policy applies to the payment.
        </li>
        <li><strong>Messages you send us</strong>, which we use only to reply.</li>
      </ul>
      <p>We store sign-ups in a private Google Sheet in our Google account, and send emails through Google&apos;s email service.</p>

      <h2>2. Information collected automatically</h2>
      <ul>
        <li>
          <strong>Visit statistics.</strong> We use Vercel Web Analytics to count visits. It records which pages are viewed, the
          site you came from, your country, and your device and browser type. It does not use cookies and does not identify you personally.
        </li>
        <li>
          <strong>Server logs.</strong> Our hosting provider (Vercel) keeps short-lived technical logs, including IP addresses,
          to run the site securely.
        </li>
        <li>
          <strong>On your own device.</strong> Your saved words (&quot;My words&quot;) and whether you have unlocked quiz explanations
          are kept in your browser&apos;s local storage. They never leave your device, and clearing your browser data removes them.
        </li>
      </ul>

      <h2>3. Cookies and advertising</h2>
      <p>
        VerbalVaultPrep may show ads served by Google AdSense. When it does:
      </p>
      <ul>
        <li>Third-party vendors, including Google, use cookies to serve ads based on your previous visits to this and other websites.</li>
        <li>Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and/or other sites on the internet.</li>
        <li>
          You can opt out of personalised advertising in <a href="https://adssettings.google.com" rel="noopener">Google&apos;s Ads Settings</a>,
          or opt out of some third-party vendors&apos; cookies at <a href="https://www.aboutads.info/choices/" rel="noopener">www.aboutads.info</a>.
        </li>
        <li>
          To learn more, see <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">how Google uses information from sites that use its services</a>.
        </li>
      </ul>
      <p>
        Visitors from the European Economic Area, the UK and Switzerland will be asked for consent before personalised ads or
        advertising cookies are used. Apart from advertising, the site sets no tracking cookies of its own.
      </p>

      <h2>4. How we use information</h2>
      <ul>
        <li>to send the emails you asked for, and deliver anything you bought;</li>
        <li>to understand which pages are useful, so we can improve the site;</li>
        <li>to keep the site secure and working;</li>
        <li>to show ads, as described above.</li>
      </ul>
      <p>We do not sell, rent or trade your personal information.</p>

      <h2>5. Who we share it with</h2>
      <p>
        Only the services that run the site for us: Vercel (hosting and visit statistics), Google (sign-up storage, email and,
        when ads run, advertising) and Razorpay (payments). They process data on our behalf or under their own privacy policies.
        We may also disclose information if the law requires it.
      </p>

      <h2>6. How long we keep it</h2>
      <p>
        We keep your email address until you unsubscribe or ask us to delete it. Purchase records are kept as long as the law
        requires for accounting. Visit statistics are kept in aggregate only.
      </p>

      <h2>7. Your choices and rights</h2>
      <p>
        You can unsubscribe from any email with one click. You can also ask us to show you, correct or delete the information we
        hold about you by writing to {contact}. We will reply within 30 days. These rights apply under India&apos;s Digital Personal
        Data Protection Act, 2023, and similar laws where you live.
      </p>

      <h2>8. Children</h2>
      <p>
        The site is meant for students preparing for university and professional entrance exams. It is not directed at children
        under 13, and we do not knowingly collect their personal information. If you believe a child has given us their email,
        contact us and we will delete it.
      </p>

      <h2>9. Changes to this policy</h2>
      <p>If we change this policy, we will update it on this page and change the date at the top.</p>

      <h2>10. Contact</h2>
      <p>For any privacy question, write to {contact}.</p>
    </InfoPage>
  );
}
