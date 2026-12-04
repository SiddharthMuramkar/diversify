"use client";

import { useRef, useState, type FormEvent } from "react";
import { z } from "zod";
import { availableLessonCount, listClasses } from "../lib/catalogue";
import {
  BASELINE_RATE_BPS,
  CHECKPOINT_FUTURE_CASH_FLOW_PAISE,
  FUTURE_CASH_FLOW_PAISE,
  LESSON_VERSION,
  checkpointDirections,
  checkpointReasons,
  checkpointResultRates,
  formatRate,
  formatRupees,
  lessonDefinition,
  lessonSources,
  lessonSteps,
  presentValuePaise,
  type CheckpointDirection,
  type CheckpointReason,
  type LessonStep,
} from "../lib/lesson";
import { signOutAction } from "./actions";
import SplitWorkspace from "./split-workspace";
import { useLessonProgress } from "./use-lesson-progress";
import LessonWidgets, { comparisonSchema, type Comparison } from "./widgets";

const phaseLabels: Record<LessonStep, string> = {
  objective: "Goal",
  "worked-example": "Example",
  experiment: "Experiment",
  checkpoint: "Checkpoint",
  review: "Review",
};

type SourceId = (typeof lessonSources)[number]["id"];
const tutorEvent = z.discriminatedUnion("type", [
  z.object({ questionId: z.string(), type: z.literal("text"), text: z.string() }),
  comparisonSchema.extend({ questionId: z.string(), type: z.literal("comparison") }),
  z.object({ questionId: z.string(), type: z.literal("sources"), sourceIds: z.array(z.enum(["discounting", "simple-cash-flows"])) }),
  z.object({ questionId: z.string(), type: z.literal("done"), fallback: z.boolean() }),
]);

type TutorTurn = {
  id: string;
  question: string;
  text: string;
  sources: SourceId[];
  comparison?: Comparison;
  finished?: boolean;
  error?: string;
  fallback?: boolean;
};

const THEME_KEY = "value-it-theme";
const tutorError = z.object({ error: z.string().min(1).max(250) });

function measureAfterPaint(name: string, start: number) {
  if (document.visibilityState !== "visible") return;
  requestAnimationFrame(() => requestAnimationFrame(() => performance.measure(name, { start })));
}

export default function LessonWorkspace({
  authenticated,
  authEnabled,
  userLabel,
  signInPath,
}: {
  authenticated: boolean;
  authEnabled: boolean;
  userLabel?: string;
  signInPath: string;
}) {
  const lesson = useLessonProgress(authenticated);
  const { progress, status } = lesson;
  const [selectedComparison, setSelectedComparison] = useState<string | null>(null);
  const [turns, setTurns] = useState<TutorTurn[]>([]);
  const [question, setQuestion] = useState("");
  const [streaming, setStreaming] = useState(false);
  const questionInFlight = useRef(false);
  const canAsk = authenticated || !authEnabled;
  const comparison = turns.find((turn) => turn.id === selectedComparison)?.comparison;

  function toggleTheme() {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // The theme still applies during this visit.
    }
  }

  function updateTurn(id: string, update: (turn: TutorTurn) => TutorTurn) {
    setTurns((previous) => previous.map((turn) => turn.id === id ? update(turn) : turn));
  }

  async function ask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = question.trim();
    if (!canAsk || questionInFlight.current || status === "loading" || !text) return;

    const start = performance.now();
    const id = crypto.randomUUID();
    const { step, rateBps } = lesson.getProgress();
    questionInFlight.current = true;
    setQuestion("");
    setStreaming(true);
    setTurns((previous) => [...previous, { id, question: text, text: "", sources: [] }]);

    let finished = false;
    let firstText = true;
    let firstComparison = true;

    function accept(line: string) {
      if (!line.trim()) return;
      const result = tutorEvent.safeParse(JSON.parse(line));
      if (!result.success || result.data.questionId !== id || finished) return;
      const part = result.data;

      switch (part.type) {
        case "text":
          updateTurn(id, (turn) => ({ ...turn, text: turn.text + part.text }));
          if (firstText && /\p{L}/u.test(part.text)) {
            firstText = false;
            measureAfterPaint("value-it:tutor-first-text", start);
          }
          break;
        case "comparison":
          if (part.rateBps !== rateBps) return;
          updateTurn(id, (turn) => ({ ...turn, comparison: part }));
          if (lesson.getProgress().step === step) {
            setSelectedComparison(id);
            if (firstComparison) {
              firstComparison = false;
              measureAfterPaint("value-it:tutor-comparison", start);
            }
          }
          break;
        case "sources":
          updateTurn(id, (turn) => ({ ...turn, sources: [...new Set(part.sourceIds)] }));
          break;
        case "done":
          finished = true;
          updateTurn(id, (turn) => ({ ...turn, finished: true, fallback: part.fallback }));
          break;
      }
    }

    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId: id, lessonVersion: LESSON_VERSION, step, rateBps, question: text }),
      });
      if (!response.ok) {
        const result = tutorError.safeParse(await response.json().catch(() => null));
        if (result.success) {
          updateTurn(id, (turn) => ({ ...turn, error: result.data.error }));
          if (response.status === 503) setQuestion((current) => current || text);
          return;
        }
        throw new Error("Tutor unavailable.");
      }
      if (!response.body) throw new Error("Tutor response was empty.");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let pending = "";

      try {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          pending += decoder.decode(value, { stream: true });
          const lines = pending.split("\n");
          pending = lines.pop() ?? "";
          for (const line of lines) accept(line);
        }
        accept(pending + decoder.decode());
      } finally {
        await reader.cancel();
      }

      if (!finished) throw new Error("Tutor stream interrupted.");
    } catch {
      updateTurn(id, (turn) => ({ ...turn, error: "The tutor was interrupted. Send your question again to retry." }));
      setQuestion((current) => current || text);
    } finally {
      questionInFlight.current = false;
      setStreaming(false);
    }
  }

  function advance(next: LessonStep) {
    setSelectedComparison(null);
    lesson.advance(next);
  }

  function closeComparison() {
    setSelectedComparison(null);
    document.getElementById(`comparison-toggle-${selectedComparison}`)?.focus();
  }

  return (
    <>
      <header className="app-header">
        <div className="page-shell header-shell">
          <a className="brand" href="/">Value It</a>
          <div className="header-actions">
            <button className="button quiet" type="button" onClick={toggleTheme}>
              <span className="theme-to-light">Light theme</span>
              <span className="theme-to-dark">Dark theme</span>
            </button>
            {authenticated ? (
              <>
                {userLabel && <span className="account-name">{userLabel}</span>}
                <form action={signOutAction}><button className="button" type="submit" disabled={status === "saving"}>Sign out</button></form>
              </>
            ) : authEnabled && (
              <>
                <a className="button quiet" href={signInPath}>Sign in</a>
                <a className="button" href={`${signInPath}?mode=signup`}>Sign up</a>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="page-shell">
        <SplitWorkspace
          wideToken={selectedComparison}
          tutor={(
            <section className="lesson-pane" id="tutor-pane" aria-labelledby="lesson-title">
              <header className="lesson-panel-header">
                <p className="eyebrow">Finance basics</p>
                <h1 id="lesson-title">{lessonDefinition.title}</h1>
                <ol className="phase-list" aria-label="Lesson steps">
                  {lessonSteps.filter((step) => step !== "review").map((step) => {
                    const index = lessonSteps.indexOf(step);
                    const isCurrent = progress.step === step || (progress.completed && step === "checkpoint");
                    return (
                      <li key={step}>
                        <span className="phase-item" data-complete={index < lessonSteps.indexOf(progress.step)} data-current={isCurrent} aria-current={isCurrent ? "step" : undefined}>
                          {phaseLabels[step]}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </header>

              <div className="lesson-content" aria-busy={status === "loading"}>
                <AuthoredStep key={progress.step} lesson={lesson} advance={advance} />
                <p className="save-status" aria-live={status === "error" || status === "conflict" ? "polite" : "off"}>
                  {status === "loading" && "Loading your progress…"}
                  {status === "local" && "Progress stays on this device"}
                  {status === "saved" && "Progress saved"}
                  {status === "saving" && "Saving progress…"}
                  {status === "conflict" && "A newer saved version is available from another tab or device."}
                  {status === "error" && "Progress could not be saved or loaded."}
                </p>
                {authenticated && (status === "conflict" || status === "error") && (
                  <button className="button" type="button" onClick={lesson.retry}>{status === "conflict" ? "Load saved progress" : "Retry sync"}</button>
                )}
              </div>

              <div className="chat-log" aria-label="Tutor conversation">
                {turns.map((turn) => (
                  <div className="chat-turn" key={turn.id}>
                    <p className="chat-user">{turn.question}</p>
                    <div className="chat-tutor">
                      <p className="eyebrow">{turn.fallback ? "From the lesson" : "Tutor"}</p>
                      {turn.text && <p className="tutor-copy">{turn.text}</p>}
                      {!turn.finished && !turn.text && !turn.error && <p className="tutor-copy">Thinking…</p>}
                      {turn.error && <p className="tutor-notice" role="status">{turn.error}</p>}
                      {turn.sources.length > 0 && (
                        <ul className="source-list" aria-label="Lesson references">
                          {lessonSources.filter(({ id }) => turn.sources.includes(id)).map((source) => (
                            <li key={source.id}><a className="source-link" href={source.url} target="_blank" rel="noreferrer">{source.title} ↗</a></li>
                          ))}
                        </ul>
                      )}
                      {turn.comparison && (
                        <button
                          className="button"
                          id={`comparison-toggle-${turn.id}`}
                          type="button"
                          aria-expanded={selectedComparison === turn.id}
                          onClick={() => setSelectedComparison(selectedComparison === turn.id ? null : turn.id)}
                        >
                          {selectedComparison === turn.id ? "Hide comparison" : "Show comparison"}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {canAsk ? (
                <form className="composer" onSubmit={ask}>
                  <label className="field-label" htmlFor="question">Ask about this lesson</label>
                  <div className="form-row">
                    <input id="question" className="text-input" name="question" value={question} maxLength={600} onChange={(event) => setQuestion(event.currentTarget.value)} placeholder="Where did the money go?" />
                    <button className="button primary" type="submit" disabled={!question.trim() || streaming || status === "loading"}>Send</button>
                  </div>
                  <p className="visually-hidden" role="status">{streaming ? "Tutor replying" : turns.at(-1)?.finished ? "Tutor reply ready" : ""}</p>
                </form>
              ) : (
                <div className="composer">
                  <a className="button" href={signInPath}>Sign in to ask the tutor</a>
                </div>
              )}
            </section>
          )}
        >
          <LessonWidgets
            rateBps={progress.rateBps}
            changeRate={(rateBps) => {
              if (rateBps === lesson.getProgress().rateBps) return;
              const start = performance.now();
              lesson.changeRate(rateBps);
              if (rateBps === lesson.getProgress().rateBps) measureAfterPaint("value-it:rate-to-paint", start);
            }}
            comparison={comparison}
            closeComparison={closeComparison}
          />
        </SplitWorkspace>
        <details className="class-outline">
          <summary>Classes and Lessons</summary>
          <ol>
            {listClasses().map((classEntry) => (
              <li key={classEntry.slug}>
                <strong>{classEntry.title}</strong>
                <p>{classEntry.description}</p>
                <p>{availableLessonCount(classEntry)} of {classEntry.lessons.length} Lessons available</p>
                <ol>
                  {classEntry.lessons.map((lesson) => (
                    <li key={lesson.id}>
                      <div className="class-outline-lesson">
                        {lesson.id === lessonDefinition.id ? <a href="#lesson-title">{lesson.title}</a> : <span>{lesson.title}</span>}
                        <span data-status={lesson.status}>{lesson.status}</span>
                      </div>
                    </li>
                  ))}
                </ol>
              </li>
            ))}
          </ol>
        </details>
      </main>
    </>
  );
}

function AuthoredStep({ lesson, advance }: { lesson: ReturnType<typeof useLessonProgress>; advance: (next: LessonStep) => void }) {
  const { progress, status, stepPending } = lesson;
  const unavailable = stepPending || status === "loading";
  const baseline = formatRate(BASELINE_RATE_BPS);
  const future = formatRupees(FUTURE_CASH_FLOW_PAISE);
  const value = formatRupees(presentValuePaise(FUTURE_CASH_FLOW_PAISE, BASELINE_RATE_BPS));

  switch (progress.step) {
    case "objective":
      return (
        <>
          <h2>What you’ll learn</h2>
          <p className="lesson-copy">{lessonDefinition.objective}</p>
          <button className="button" type="button" disabled={unavailable} onClick={() => advance("worked-example")}>See the worked example</button>
        </>
      );
    case "worked-example":
      return (
        <>
          <h2>Start with {value} today</h2>
          <p className="lesson-copy">At {baseline}, {value} grows to {future} over one year. Work backward by dividing {future} by 1.10. The answer is its present value.</p>
          <button className="button" type="button" disabled={unavailable} onClick={() => advance("experiment")}>Try the experiment</button>
        </>
      );
    case "experiment":
      return (
        <>
          <h2>Change the rate</h2>
          <p className="lesson-copy">Move the discount rate from {baseline} to 20%. Which amount changes, the value today or the payment next year? Ask the tutor if the difference feels strange.</p>
          <button className="button" type="button" disabled={unavailable} onClick={() => advance("checkpoint")}>Try a fresh example</button>
        </>
      );
    case "checkpoint":
      return <Checkpoint lesson={lesson} />;
    case "review": {
      const [start, end] = checkpointResultRates;
      const payment = CHECKPOINT_FUTURE_CASH_FLOW_PAISE;
      return (
        <>
          <h2>Lesson complete</h2>
          <p className="lesson-copy">At {formatRate(start)}, {formatRupees(payment)} next year is worth {formatRupees(presentValuePaise(payment, start))} today. At {formatRate(end)}, it’s worth {formatRupees(presentValuePaise(payment, end))}. At the higher rate, less money today grows to the same payment.</p>
        </>
      );
    }
  }
}

function Checkpoint({ lesson }: { lesson: ReturnType<typeof useLessonProgress> }) {
  const [direction, setDirection] = useState<CheckpointDirection | null>(null);
  const [reason, setReason] = useState<CheckpointReason | null>(null);
  const [start, end] = checkpointResultRates;

  return (
    <>
      <h2>Make a prediction</h2>
      <p className="lesson-copy">You’ll receive {formatRupees(CHECKPOINT_FUTURE_CASH_FLOW_PAISE)} in one year. The discount rate rises from {formatRate(start)} to {formatRate(end)}. What happens to its value today, and why?</p>
      <form className="checkpoint" onSubmit={(event) => {
        event.preventDefault();
        if (direction && reason) void lesson.submitCheckpoint(direction, reason);
      }}>
        <fieldset disabled={lesson.grading}>
          <legend>What changes?</legend>
          {checkpointDirections.map(({ id, label }) => (
            <label className="answer-option" key={id}>
              <input type="radio" name="direction" value={id} checked={direction === id} onChange={() => setDirection(id)} required />{label}
            </label>
          ))}
        </fieldset>
        <fieldset disabled={lesson.grading}>
          <legend>Why?</legend>
          {checkpointReasons.map(({ id, label }) => (
            <label className="answer-option" key={id}>
              <input type="radio" name="reason" value={id} checked={reason === id} onChange={() => setReason(id)} required />{label}
            </label>
          ))}
        </fieldset>
        {lesson.progress.hint && <p className="checkpoint-feedback" role="status">{lesson.progress.hint}</p>}
        <button className="button" type="submit" disabled={!direction || !reason || lesson.grading || lesson.status === "loading" || lesson.status === "conflict"}>
          {lesson.grading ? "Checking…" : "Check my answer"}
        </button>
      </form>
    </>
  );
}
