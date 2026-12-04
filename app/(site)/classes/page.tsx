import type { Metadata } from "next";
import { listClasses } from "@/lib/catalogue";
import { catalogueAvailability } from "@/lib/class-menu";
import ClassList from "../../_classes/class-list";

export const metadata: Metadata = {
  title: "Classes",
  description: "The five Diversify Classes in order, from everyday numbers to building a diversified mix.",
};

export default function ClassesIndex() {
  const classes = listClasses();
  return (
    <div className="page-shell page-content classes-index">
      <header className="page-intro">
        <h1>Classes</h1>
        <p className="prose">
          Diversify is one path through {classes.length} Classes. It starts with the numbers finance runs on and ends with how to spread money across investments. Take the Classes in order: each one uses what the one before it taught.
        </p>
        <p className="page-intro-meta">{catalogueAvailability()}</p>
      </header>
      <ClassList />
    </div>
  );
}
