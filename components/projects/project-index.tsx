"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import styles from "../sections/selected-work.module.css";

type Entry = { id: string; name: string; year: string };

export function ProjectIndex({ entries, children }: { entries: readonly Entry[]; children: ReactNode }) {
  const listRef = useRef<HTMLFieldSetElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  function closeOtherDetails(id: string) {
    previewRef.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((details) => {
      if (details.closest("article")?.id !== id) details.open = false;
    });
  }

  useEffect(() => {
    function selectFragment() {
      const list = listRef.current;
      if (!list) return;

      const target = Array.from(list.querySelectorAll<HTMLInputElement>('input[type="radio"]'))
        .find((input) => `#${input.value}` === window.location.hash);
      if (target) {
        target.checked = true;
        closeOtherDetails(target.value);
      }
    }

    selectFragment();
    const list = listRef.current;
    if (list && !list.querySelector("input:checked")) {
      const first = list.querySelector<HTMLInputElement>("input");
      if (first) first.checked = true;
    }
    window.addEventListener("hashchange", selectFragment);
    return () => window.removeEventListener("hashchange", selectFragment);
  }, []);

  function commit(id: string) {
    closeOtherDetails(id);
    if (window.location.hash === `#${id}`) return;
    window.history.replaceState(window.history.state, "", `#${id}`);
  }

  return (
    <div className={styles.index}>
      <fieldset ref={listRef} className={styles.choices}>
        <legend className="sr-only">Choose a project</legend>
        {entries.map((entry, index) => (
          <label
            key={entry.id}
            className={styles.row}
            data-project={entry.id}
            onPointerEnter={(event) => {
              if (
                event.pointerType !== "mouse" ||
                !window.matchMedia("(any-hover: hover) and (any-pointer: fine)").matches ||
                previewRef.current?.contains(document.activeElement) ||
                listRef.current?.querySelector(":focus-visible")
              ) return;

              const control = event.currentTarget.control as HTMLInputElement | null;
              if (control && !control.checked) {
                control.checked = true;
                closeOtherDetails(entry.id);
              }
            }}
          >
            <input
              type="radio"
              name="selected-project"
              value={entry.id}
              className="sr-only"
              aria-controls={entry.id}
              onChange={() => commit(entry.id)}
              onClick={() => commit(entry.id)}
            />
            <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <span className={styles.projectName}>{entry.name}</span>
            <span className={styles.year}>{entry.year}</span>
            <ArrowUpRight className={styles.arrow} size={18} aria-hidden="true" />
          </label>
        ))}
      </fieldset>
      <div ref={previewRef} className={styles.previews}>{children}</div>
    </div>
  );
}
