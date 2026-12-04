import type { LessonEntry } from "@/lib/catalogue";
import { lessonPosition } from "@/lib/class-pages";
import LessonStatusTag from "./lesson-status-tag";

// The line above a Lesson's title: "Class 2 · Lesson 1" and its Lesson status.
export default function LessonPosition({ lesson }: { lesson: Pick<LessonEntry, "classNumber" | "number" | "status"> }) {
  return (
    <p className="lesson-position">
      <span>{lessonPosition(lesson)}</span>
      <LessonStatusTag status={lesson.status} />
    </p>
  );
}
