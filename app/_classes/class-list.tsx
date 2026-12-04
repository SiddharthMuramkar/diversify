import Link from "next/link";
import { listClasses } from "@/lib/catalogue";
import { lessonAvailability } from "@/lib/class-menu";
import { classHref } from "@/lib/site-nav";

// The five Classes in order: number, title, description and how many Lessons
// are Available. The whole card leads to the Class. `headingLevel` is the
// heading each Class title gets, so the list fits under an h1 (the Classes
// index) or under an h2 (a section of a longer page). Reads the Class
// catalogue, so render it on the server.
export default function ClassList({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const Heading = `h${headingLevel}` as const;
  return (
    <ol className="class-list">
      {listClasses().map((classEntry) => (
        <li key={classEntry.slug}>
          <article className="class-card">
            <p className="eyebrow">Class {classEntry.number}</p>
            <Heading className="class-card-title">
              <Link className="class-card-link" href={classHref(classEntry)}>{classEntry.title}</Link>
            </Heading>
            <p className="class-card-description">{classEntry.description}</p>
            <p className="class-card-meta">{lessonAvailability(classEntry)}</p>
          </article>
        </li>
      ))}
    </ol>
  );
}
