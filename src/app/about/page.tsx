import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "About VerbalVaultPrep",
  description: "Who runs VerbalVaultPrep, what it offers students preparing for GRE, GMAT, IELTS, TOEFL, SAT and PTE, and how its content is made and checked.",
  alternates: { canonical: `${SITE.url}/about` },
};

export default function AboutPage() {
  return (
    <InfoPage title="About VerbalVaultPrep" intro="Free vocabulary practice for students preparing for the GRE, GMAT, IELTS, TOEFL, SAT and PTE.">
      <p>
        Most exam vocabulary lists teach a word once and move on. VerbalVaultPrep is built around the opposite idea:
        you meet a word, see it used the way your exam uses it, and then meet it again until it sticks.
      </p>

      <h2>What you get here</h2>
      <ul>
        <li><strong>5 words of the day</strong>, each with a plain meaning, real example sentences, a memory trick and a one-question check.</li>
        <li><strong>A short exam lesson</strong> from Monday to Saturday (GRE on Monday, GMAT on Tuesday, IELTS on Wednesday, TOEFL on Thursday, SAT on Friday, PTE on Saturday) that puts the week&apos;s words inside that exam&apos;s own question types.</li>
        <li><strong>A free Sunday quiz</strong> for each exam, in that exam&apos;s real format, mixing this week&apos;s words with words from three to four weeks ago so you revise them before you forget.</li>
        <li><strong>The Vault</strong>: a growing A–Z library of exam words, free to read without signing up.</li>
      </ul>

      <h2>Who runs it</h2>
      {SITE.authorName ? (
        <p>
          VerbalVaultPrep was started in 2026 by <strong>{SITE.authorName}</strong>{SITE.authorCredential ? `, ${SITE.authorCredential}` : ""} from
          India, to make exam vocabulary practice free for every student in India and beyond. The site and its checking process
          were built so that students preparing for these exams get practice they can trust.
        </p>
      ) : (
        <p>
          VerbalVaultPrep is an independent project run from India. The aim is simple: make good exam vocabulary practice
          free for every student, wherever they are.
        </p>
      )}

      <h2>How the content is made and checked</h2>
      <p>
        We use AI tools to help draft word entries, lessons and practice questions, because that lets a small team publish
        every day. Nothing is published straight from a draft. Before anything goes live:
      </p>
      <ul>
        <li>each word is checked against a dictionary for its meaning and part of speech;</li>
        <li>a separate review pass looks for wrong meanings, misused examples, wrong synonyms and invented word origins;</li>
        <li>every practice question is answered independently, and any question where that answer disagrees with ours is thrown out;</li>
        <li>lessons are checked against the official facts about each exam&apos;s format, so we don&apos;t state rules the exam doesn&apos;t have.</li>
      </ul>
      <p>
        Anything that fails a check is held back for a person to review, and never published as it is. If you still spot a
        mistake, please <Link href="/contact">tell us</Link> and we will fix it.
      </p>

      <h2>Independent, not official</h2>
      <p>
        VerbalVaultPrep is not affiliated with or endorsed by ETS, GMAC, the College Board, the British Council, IDP or Pearson.
        GRE and TOEFL are trademarks of ETS, GMAT of GMAC, SAT of the College Board, IELTS is jointly owned by the British Council,
        IDP and Cambridge, and PTE Academic is a trademark of Pearson. Always check your exam&apos;s official website for its
        current format and rules.
      </p>

      <h2>How the site is paid for</h2>
      <p>
        Reading the site and taking the weekly quizzes is free. In future the site may show ads and offer an optional paid
        Vault Pass with downloadable word packs. Neither will ever be needed to use the free lessons and quizzes.
      </p>

      <p>
        Questions or ideas? <Link href="/contact">Get in touch</Link>. You can also read our <Link href="/privacy">privacy policy</Link>.
      </p>
    </InfoPage>
  );
}
