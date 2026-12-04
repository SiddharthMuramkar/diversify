import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { findLesson, nearestAvailableLesson, nextAvailableLesson, type LessonEntry } from "@/lib/catalogue";
import { lessonPosition, lessonTrail } from "@/lib/class-pages";
import { hasLessonWorkspace, type LessonWorkspaceId, type LessonWorkspaceProps } from "@/lib/lesson-workspaces";
import { signInHref } from "@/lib/return-path";
import { getViewer, isLocalLesson } from "@/lib/server/auth";
import { lessonClassLink, lessonHref } from "@/lib/site-nav";
import PresentValueWorkspace from "../../../present-value-workspace";
import Breadcrumbs from "../../../_classes/breadcrumbs";
import LessonPosition from "../../../_classes/lesson-position";
import PreviousNext from "../../../_classes/previous-next";
import SitePage from "../../../_frame/site-page";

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
  return lesson.status === "Available" ? <AvailableLesson lesson={lesson} /> : <LessonPreview lesson={lesson} />;
}

// An Available Lesson opens its workspace: the Tutor pane, the split bar and
// the Widgets, across the full width of the window. The workspace is picked
// by Lesson id. Each workspace is wired to its own Lesson's progress and
// Tutor, so a Lesson never opens another Lesson's workspace.
const lessonWorkspaces: Record<LessonWorkspaceId, ComponentType<LessonWorkspaceProps>> = {
  "present-value": PresentValueWorkspace,
};

async function AvailableLesson({ lesson }: { lesson: LessonEntry }) {
  // A test keeps the catalogue from marking a Lesson Available before its
  // workspace exists. If one slips through, show what the Lesson will teach.
  if (!hasLessonWorkspace(lesson.id)) return <LessonPreview lesson={lesson} />;

  const Workspace = lessonWorkspaces[lesson.id];
  const viewer = await getViewer();
  const next = nextAvailableLesson(lesson);
  return (
    <SitePage showFooter={false}>
      <div className="page-shell full-width lesson-workspace-page">
        <Breadcrumbs trail={lessonTrail(lesson)} />
        <Workspace
          authenticated={Boolean(viewer)}
          authEnabled={!isLocalLesson()}
          signInPath={signInHref(lessonHref(lesson))}
          nextLessonHref={next ? lessonHref(next) : undefined}
          classLink={lessonClassLink(lesson)}
          heading={(
            <>
              <LessonPosition lesson={lesson} />
              <h1 id="lesson-title">{lesson.title}</h1>
            </>
          )}
        />
      </div>
    </SitePage>
  );
}

// The preview of a Lesson that is not open yet: what it will teach, and where
// to learn something now.
function LessonPreview({ lesson }: { lesson: LessonEntry }) {
  // An Available Lesson is its own nearest, and a page never points at itself.
  const available = nearestAvailableLesson(lesson);
  const nearest = available?.id === lesson.id ? undefined : available;
  return (
    <SitePage>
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
    </SitePage>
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
