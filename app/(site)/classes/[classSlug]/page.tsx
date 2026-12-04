import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findClass } from "@/lib/catalogue";
import { lessonAvailability } from "@/lib/class-menu";
import { classTrail } from "@/lib/class-pages";
import { lessonHref } from "@/lib/site-nav";
import Breadcrumbs from "../../../_classes/breadcrumbs";
import LessonStatusTag from "../../../_classes/lesson-status-tag";

type Props = PageProps<"/classes/[classSlug]">;

// An address that names no Class gets the not-found page, with its own title.
async function classFor(params: Props["params"]) {
  const { classSlug } = await params;
  return findClass(classSlug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const classEntry = await classFor(params);
  return { title: classEntry.title, description: classEntry.description };
}

export default async function ClassPage({ params }: Props) {
  const classEntry = await classFor(params);
  return (
    <div className="page-shell page-content class-page">
      <Breadcrumbs trail={classTrail(classEntry)} />
      <header className="page-intro">
        <p className="eyebrow">Class {classEntry.number}</p>
        <h1>{classEntry.title}</h1>
        <p className="prose">{classEntry.description}</p>
      </header>
      <div className="class-page-body">
        <section className="outcomes" aria-labelledby="class-outcomes-title">
          <h2 id="class-outcomes-title">What you’ll be able to do</h2>
          <ul className="check-list">
            {classEntry.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
          </ul>
        </section>
        <section aria-labelledby="class-lessons-title">
          <div className="section-heading">
            <h2 id="class-lessons-title">Lessons</h2>
            <p className="page-intro-meta">{lessonAvailability(classEntry)}</p>
          </div>
          <ol className="lesson-list">
            {classEntry.lessons.map((lesson) => (
              <li key={lesson.id} className="lesson-row">
                <span className="lesson-row-number">Lesson {lesson.number}</span>
                <h3 className="lesson-row-title"><Link className="lesson-row-link" href={lessonHref(lesson)}>{lesson.title}</Link></h3>
                <LessonStatusTag status={lesson.status} />
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
