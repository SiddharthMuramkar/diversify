"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const MIN_TUTOR = 320;
const MIN_WORKSPACE = 440;
const WIDE_WORKSPACE = 600;
const HANDLE_SIZE = 44;
const DEFAULT_RATIO = 0.4;
const WIDTH_STEP = 36;
const SPLIT_KEY = "diversify-tutor-width";

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

export default function SplitWorkspace({
  children,
  tutor,
  wideToken,
}: {
  children: ReactNode;
  tutor: ReactNode;
  wideToken: string | null;
}) {
  const layout = useRef<HTMLDivElement>(null);
  const pointerOffset = useRef<number | null>(null);
  const [layoutWidth, setLayoutWidth] = useState(0);
  const [preference, setPreference] = useState(DEFAULT_RATIO);
  const [manualToken, setManualToken] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const element = layout.current;
    if (!element) return;

    const observer = new ResizeObserver(([entry]) => setLayoutWidth(entry.contentRect.width));
    observer.observe(element);
    const frame = window.requestAnimationFrame(() => {
      try {
        const saved = Number(localStorage.getItem(SPLIT_KEY));
        if (saved > 0 && saved < 1) setPreference(saved);
      } catch {
        // Continue with the default width where storage is unavailable.
      }
    });

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  const maxTutor = Math.max(MIN_TUTOR, layoutWidth - HANDLE_SIZE - MIN_WORKSPACE);
  const autoWide = wideToken !== null && wideToken !== manualToken;
  const preferredTutor = layoutWidth * preference;
  const wideLimit = layoutWidth - HANDLE_SIZE - WIDE_WORKSPACE;
  const tutorWidth = clamp(autoWide ? Math.min(preferredTutor, wideLimit) : preferredTutor, MIN_TUTOR, maxTutor);
  const sizeStyle = layoutWidth ? { "--tutor-width": `${tutorWidth}px` } as CSSProperties : undefined;

  function saveSplit(ratio: number) {
    try {
      localStorage.setItem(SPLIT_KEY, String(ratio));
    } catch {
      // The split can still be changed for this visit.
    }
  }

  function moveSplit(width: number, persist: boolean) {
    if (!layoutWidth) return;
    const next = clamp(width, MIN_TUTOR, maxTutor) / layoutWidth;
    setManualToken(wideToken);
    setPreference(next);
    if (persist) saveSplit(next);
  }

  function resetSplit() {
    setManualToken(null);
    setPreference(DEFAULT_RATIO);
    saveSplit(DEFAULT_RATIO);
  }

  // The outer element is the size container that decides when the panes
  // stack. A container cannot restyle itself, so the grid is one level in.
  return (
    <div className="lesson-frame">
    <div ref={layout} className="lesson-layout" style={sizeStyle}>
      {tutor}
      <div
        className="splitter"
        data-dragging={dragging || undefined}
        role="separator"
        tabIndex={0}
        aria-label="Tutor pane width"
        aria-controls="tutor-pane"
        aria-orientation="vertical"
        aria-valuemin={MIN_TUTOR}
        aria-valuemax={Math.round(maxTutor)}
        aria-valuenow={Math.round(tutorWidth)}
        aria-valuetext={`${Math.round(tutorWidth)} pixels`}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          pointerOffset.current = event.clientX - event.currentTarget.getBoundingClientRect().left;
          event.currentTarget.setPointerCapture(event.pointerId);
          setDragging(true);
        }}
        onPointerMove={(event) => {
          const left = layout.current?.getBoundingClientRect().left;
          if (left === undefined || pointerOffset.current === null) return;
          moveSplit(event.clientX - left - pointerOffset.current, false);
        }}
        onPointerUp={(event) => {
          const left = layout.current?.getBoundingClientRect().left;
          if (left !== undefined && pointerOffset.current !== null) {
            const releasedAt = event.clientX - left - pointerOffset.current;
            if (Math.abs(releasedAt - tutorWidth) > 1 || manualToken === wideToken) moveSplit(releasedAt, true);
          }
          pointerOffset.current = null;
        }}
        onLostPointerCapture={() => {
          pointerOffset.current = null;
          setDragging(false);
        }}
        onKeyDown={(event) => {
          const targets: Record<string, number> = {
            ArrowLeft: tutorWidth - WIDTH_STEP,
            ArrowRight: tutorWidth + WIDTH_STEP,
            Home: MIN_TUTOR,
            End: maxTutor,
          };
          const target = targets[event.key];
          if (target === undefined) return;
          event.preventDefault();
          moveSplit(target, true);
        }}
      >
        <span className="splitter-grip" aria-hidden="true" />
      </div>
      <section className="workspace" aria-labelledby="workspace-title">
        <header className="workspace-header">
          <h2 id="workspace-title">Workspace</h2>
          <div className="split-controls" role="group" aria-label="Pane layout">
            <button type="button" onClick={() => moveSplit(tutorWidth - WIDTH_STEP, true)} disabled={tutorWidth <= MIN_TUTOR}>Widen workspace</button>
            <button type="button" onClick={() => moveSplit(tutorWidth + WIDTH_STEP, true)} disabled={tutorWidth >= maxTutor}>Widen Tutor</button>
            <button type="button" onClick={resetSplit}>Reset split</button>
          </div>
        </header>
        {children}
      </section>
    </div>
    </div>
  );
}
