import { useEffect, useRef } from "react";

/* Shared accessibility helpers for every LoveLarice app. */

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Scroll a container to the top of the screen; no smooth scroll for people who turned motion off. */
export function scrollToTop(ref) {
  ref.current?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
}

/** When the screen changes, move keyboard/screen-reader focus to its first heading.
    Skips the first render so page load is unchanged. */
export function useViewFocus(ref, ...keys) {
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const h = ref.current?.querySelector("h1, h2");
    if (!h) return;
    h.setAttribute("tabindex", "-1");
    h.focus({ preventScroll: true });
  }, keys);
}

/** Modal dialog behaviour: focus moves in, Tab stays inside, focus returns to the opener. */
export function useDialog(open) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement;
    const box = ref.current;
    if (box && !box.contains(document.activeElement)) box.focus();
    const onKey = (e) => {
      if (e.key !== "Tab" || !ref.current) return;
      const items = [...ref.current.querySelectorAll('a[href], button:not(:disabled), input:not(:disabled), textarea')];
      if (!items.length) { e.preventDefault(); return; }
      const [a, z] = [items[0], items[items.length - 1]];
      const at = document.activeElement;
      if (e.shiftKey && (at === a || at === ref.current)) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && (at === z || !ref.current.contains(at))) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); opener?.focus?.(); };
  }, [open]);
  return ref;
}
