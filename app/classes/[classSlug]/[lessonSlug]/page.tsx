import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findLesson, nearestAvailableLesson, type LessonEntry } from "@/lib/catalogue";
import { lessonPosition, lessonTrail } from "@/lib/class-pages";
import { HOME_HREF, lessonHref } from "@/lib/site-nav";
import Breadcrumbs from "../../../_classes/breadcrumbs";
import LessonPosition from "../../../_classes/lesson-position";
import PreviousNext from "../../../_classes/previous-next";

type Props = PageProps<"/classes/[classSlug]/[lessonSlug]">;

// An address that names no Lesson, or a Lesson of another Class, gets the
// not-found page, with its own title.
async function lessonFor(params: Props["params"]) {
  const { classSlug, lessonSlug } = await params;
  return findLesson(classSlug, lessonSlug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lesson = await lessonFor(params);
  return { title: lesson.title, description: `${lessonPosition(lesson)} of ${lesson.classTitle}. ${lesson.keyIdeas[0]}` };
}

// One page for every Lesson. What it shows depends only on the Lesson status.
export default async function LessonPage({ params }: Props) {
  const lesson = await lessonFor(params);
  return lesson.status === "Available" ? <AvailableLesson lesson={lesson} /> : <InProgressLesson lesson={lesson} />;
}

// Ticket #8 replaces this with the Lesson workspace (Tutor and Widgets). Until
// then the Lesson itself is on the home page, and this page links to it. It
// is a link, not a redirect, so it cannot loop with a redirect from there.
function AvailableLesson({ lesson }: { lesson: LessonEntry }) {
  return (
    <div className="page-shell page-content lesson-page">
      <Breadcrumbs trail={lessonTrail(lesson)} />
      <header className="page-intro">
        <LessonPosition lesson={lesson} />
        <h1>{lesson.title}</h1>
        <p className="prose">This Lesson is ready. The Tutor explains the idea step by step, and you move the numbers yourself in a Widget.</p>
        <p><Link className="button primary" href={HOME_HREF}>Open the Lesson</Link></p>
      </header>
      <div className="lesson-page-body">
        <LessonGoals lesson={lesson} />
        <LessonKeyIdeas lesson={lesson} />
      </div>
      <PreviousNext lesson={lesson} />
    </div>
  );
}

// The preview of a Lesson that is not open yet: what it will teach, and where
// to learn something now.
function InProgressLesson({ lesson }: { lesson: LessonEntry }) {
  const nearest = nearestAvailableLesson(lesson);
  return (
    <div className="page-shell page-content lesson-page">
      <Breadcrumbs trail={lessonTrail(lesson)} />
      <header className="page-intro">
        <LessonPosition lesson={lesson} />
        <h1>{lesson.title}</h1>
        <p className="prose">We are still building this Lesson, so its Tutor and Widgets are not open yet. Here is what it will teach.</p>
      </header>
      <div className="lesson-page-body">
        <LessonGoals lesson={lesson} />
        <LessonKeyIdeas lesson={lesson} />
        {nearest && (
          <aside className="nearest-lesson" aria-labelledby="nearest-lesson-title">
            <h2 id="nearest-lesson-title">A Lesson you can take now</h2>
            <p className="nearest-lesson-position">{lessonPosition(nearest)} · {nearest.classTitle}</p>
            <p className="nearest-lesson-title">{nearest.title}</p>
            <Link className="button primary" href={lessonHref(nearest)}>Go to {lessonPosition(nearest)}</Link>
          </aside>
        )}
      </div>
      <PreviousNext lesson={lesson} />
    </div>
  );
}

function LessonGoals({ lesson }: { lesson: LessonEntry }) {
  return (
    <section className="outcomes" aria-labelledby="lesson-goals-title">
      <h2 id="lesson-goals-title">You’ll be able to</h2>
      <ul className="check-list">
        {lesson.goals.map((goal) => <li key={goal}>{goal}</li>)}
      </ul>
    </section>
  );
}

function LessonKeyIdeas({ lesson }: { lesson: LessonEntry }) {
  return (
    <section className="key-ideas" aria-labelledby="lesson-ideas-title">
      <h2 id="lesson-ideas-title">Key ideas</h2>
      <ul>
        {lesson.keyIdeas.map((idea) => <li key={idea} className="prose">{idea}</li>)}
      </ul>
    </section>
  );
}
