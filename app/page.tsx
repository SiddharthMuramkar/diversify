import type { Metadata } from "next";
import Link from "next/link";
import { BRAND_NAME, BRAND_TAGLINE, BRAND_TAGLINE_SENTENCES } from "@/lib/brand";
import { landingCalls } from "@/lib/landing";
import { lessonGuideParts, lessonGuideSteps } from "@/lib/lesson-guide";
import { ABOUT_HREF } from "@/lib/site-nav";
import ClassList from "./_classes/class-list";
import LandingWidgets from "./_landing/landing-widgets";

// No title here: this page shares the root segment with the layout, so it
// takes the layout's default title, the product name alone.
export const metadata: Metadata = {
  description: `${BRAND_TAGLINE} Five Classes take you from percentages to a spread of investments, and you learn by moving the numbers yourself.`,
};

// The landing page. The copy is written here, apart from how a Lesson works,
// which the About page tells in the same words (`lib/lesson-guide.ts`). Which Class comes first, which
// Lesson can be taken now, the five Classes and their counts all come from
// the Class catalogue.
export default function LandingPage() {
  const { firstClass, availableLesson, total } = landingCalls();

  return (
    <div className="page-shell landing">
      <header className="landing-hero">
        <h1 className="landing-title">
          <span className="landing-name">{BRAND_NAME}</span>{" "}
          <span className="landing-tagline">
            {/* Each sentence starts its own line. */}
            {BRAND_TAGLINE_SENTENCES.map((sentence) => <span key={sentence}>{sentence} </span>)}
          </span>
        </h1>
        <div className="landing-hero-side">
          <p className="prose landing-lede">
            You learn by moving the numbers yourself. Change a rate, a number of years or a mix of investments, and
            the answer changes in front of you.
          </p>
          <p className="landing-actions">
            <Link className="button primary" href={firstClass.href}>Start with Class {firstClass.number}</Link>
            {availableLesson ? <Link className="button" href={availableLesson.href}>Take a Lesson now</Link> : null}
          </p>
          {/* Next.js links, not plain anchors: a plain anchor adds a history
              entry Next.js does not know, and the back button then changes the
              address without bringing this page back. */}
          <nav className="landing-jump" aria-label="On this page">
            <ul>
              <li><Link href="#widgets">Try the Widgets</Link></li>
              <li><Link href="#classes">See the Classes</Link></li>
              <li><Link href="#how-a-lesson-works">How a Lesson works</Link></li>
            </ul>
          </nav>
        </div>
      </header>

      <section className="landing-section" aria-labelledby="widgets">
        <div className="landing-section-head">
          <h2 id="widgets">Move a number and see what changes</h2>
          <p className="prose">
            A Widget is a small working model of one idea. Here are four of them, from four Classes, each with one
            number to watch.
          </p>
        </div>
        <LandingWidgets />
      </section>

      <section className="landing-section split" aria-labelledby="classes">
        <div className="landing-section-head">
          <h2 id="classes">One path, from a percentage to a portfolio</h2>
          <div className="landing-section-lede">
            <p className="prose">
              The Classes come in order. The first ones cover the numbers that finance runs on. The later ones use
              them to explain what things are worth, and how spreading your money lowers risk.
            </p>
            <p className="landing-total">{total}</p>
          </div>
        </div>
        <ClassList headingLevel={3} />
      </section>

      <section className="landing-section" aria-labelledby="how-a-lesson-works">
        <div className="landing-section-head">
          <h2 id="how-a-lesson-works">How a Lesson works</h2>
          <p className="prose">
            A Lesson teaches one idea. It has two parts that sit side by side: the Tutor, which explains, and the
            Widgets, which you move yourself.
          </p>
        </div>
        <div className="landing-lesson">
          <ul className="landing-pair">
            {lessonGuideParts.map((part) => (
              <li key={part.title}>
                <h3>{part.title}</h3>
                <p>{part.text}</p>
              </li>
            ))}
          </ul>
          <ol className="landing-steps">
            {lessonGuideSteps.map((step, index) => (
              <li key={step.id}>
                <span className="landing-step-number">Step {index + 1}</span>
                <h3>{step.name}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          {availableLesson ? (
            <p>
              <Link className="button" href={availableLesson.href}>
                Open {availableLesson.position}: {availableLesson.title}
              </Link>
            </p>
          ) : null}
        </div>
      </section>

      <section className="landing-closing" aria-labelledby="start">
        <h2 id="start">Start with what a percentage means</h2>
        <p className="prose">
          Class {firstClass.number}, {firstClass.title}, assumes nothing. Each Class after it uses what the one
          before it taught, until the last idea, diversification, is one you can work out yourself.
        </p>
        <p className="landing-actions">
          <Link className="button primary" href={firstClass.href}>Start with Class {firstClass.number}</Link>
          <Link className="button" href={ABOUT_HREF}>Read about {BRAND_NAME}</Link>
        </p>
      </section>
    </div>
  );
}
